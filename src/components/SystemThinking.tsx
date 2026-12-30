"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionWrapper, {
  SectionLabel,
  SectionTitle,
  SectionDescription,
} from "./SectionWrapper";

const thinkingTopics = [
  {
    id: "api-design",
    title: "API Design Thinking",
    icon: "🔌",
    content: {
      principle:
        "APIs should be predictable, self-documenting, and impossible to misuse.",
      decisions: [
        {
          question: "Why REST over GraphQL for this system?",
          answer:
            "The Distribution System has well-defined, stable resources (orders, payments, users). REST's simplicity, cacheability, and team familiarity made it the right choice. GraphQL solves for flexible querying — which wasn't our bottleneck.",
        },
        {
          question: "How do I structure error responses?",
          answer:
            "Consistent envelope: { success, data, error: { code, message, details } }. Machine-readable error codes (ORDER_DUPLICATE, PAYMENT_MISMATCH) for frontend handling. Never expose stack traces in production.",
        },
        {
          question: "How do I handle API versioning?",
          answer:
            "URL-based versioning (/api/v1/) for clarity. Breaking changes get a new version. Non-breaking additions extend existing endpoints. Deprecation headers for sunset communication.",
        },
      ],
      codeExample: `// My API design pattern
// Every endpoint follows this structure:

router.post("/api/v1/orders",
  authenticate,           // JWT verification
  authorize("admin", "supervisor"),  // RBAC check
  validate(createOrderSchema),       // Zod validation
  rateLimit({ window: 60, max: 30 }),
  asyncHandler(async (req, res) => {
    const order = await OrderService.create(req.body);
    res.status(201).json({
      success: true,
      data: order,
      meta: { requestId: req.id }
    });
  })
);

// Middleware order matters.
// Auth → Authz → Validate → Limit → Execute
// Fail fast. Fail clearly.`,
    },
  },
  {
    id: "database",
    title: "Database Schema Decisions",
    icon: "🗄️",
    content: {
      principle:
        "Schema design is the most important decision. Get it wrong, and no amount of indexing saves you.",
      decisions: [
        {
          question: "Embedded vs Referenced documents?",
          answer:
            "Orders embed line items (always read together, bounded array). Payments reference orders (independent lifecycle, queried separately for reconciliation). Principle: if data is always accessed together and won't grow unbounded, embed it.",
        },
        {
          question: "How do I handle the payment state machine?",
          answer:
            "Payments have 6 states: pending → verified → reconciled → deposited (happy path), with failed and disputed branches. State transitions are enforced in application layer with audit timestamps on every transition.",
        },
        {
          question: "Index strategy for analytics queries?",
          answer:
            "Compound indexes aligned with query patterns: { warehouse, status, createdAt } covers 80% of dashboard queries. Partial indexes for active orders only. TTL indexes for session cleanup. Always check explain() before adding.",
        },
      ],
      codeExample: `// Schema design: Payment document
{
  _id: ObjectId,
  orderId: ObjectId,        // Reference (independent lifecycle)
  amount: Decimal128,       // Never use float for money
  mode: "cash" | "online" | "credit" | "cheque" | "combo",

  // State machine
  status: "pending" | "verified" | "reconciled" | "deposited",
  stateHistory: [           // Full audit trail
    { from: "pending", to: "verified",
      by: ObjectId, at: ISODate, reason: "UTR matched" }
  ],

  // Verification data
  utrNumber: String,        // Sparse index
  chequeNumber: String,
  bankStatement: { matched: Boolean, matchedAt: ISODate },

  // Indexes:
  // { orderId: 1, status: 1 }     — reconciliation queries
  // { mode: 1, createdAt: -1 }    — analytics
  // { utrNumber: 1 } (sparse)     — duplicate detection
}`,
    },
  },
  {
    id: "concurrency",
    title: "Handling Concurrency",
    icon: "🔄",
    content: {
      principle:
        "In distributed systems, things will fail. Design for the failure case first.",
      decisions: [
        {
          question: "How to prevent double-payment recording?",
          answer:
            "Idempotency keys on payment creation. Unique compound index on { orderId, utrNumber }. Optimistic concurrency with version fields. The nightly duplicate detection batch job catches anything that slips through.",
        },
        {
          question: "How to handle concurrent order allocation?",
          answer:
            "MongoDB findOneAndUpdate with atomic operations. Delivery executive can only be allocated one active order at a time (enforced by unique partial index on { deliveryExecId, status: 'active' }).",
        },
        {
          question: "What about long-running reconciliation?",
          answer:
            "Batch jobs run in isolated process with progress tracking. Each payment reconciliation is an independent unit of work — if one fails, others continue. Failed items queued for retry with exponential backoff.",
        },
      ],
      codeExample: `// Idempotent payment creation
async function createPayment(data, idempotencyKey) {
  // Check if already processed
  const existing = await Payment.findOne({ idempotencyKey });
  if (existing) return existing; // Safe to return

  // Atomic creation with race condition handling
  try {
    const payment = await Payment.create({
      ...data,
      idempotencyKey,
      version: 1,
      status: "pending"
    });
    await NotificationService.emit("payment.created", payment);
    return payment;
  } catch (err) {
    if (err.code === 11000) {
      // Duplicate key — concurrent request won
      return Payment.findOne({ idempotencyKey });
    }
    throw err;
  }
}

// Optimistic update with version check
async function updatePaymentStatus(id, newStatus, version) {
  const result = await Payment.findOneAndUpdate(
    { _id: id, version },  // Only if version matches
    { $set: { status: newStatus }, $inc: { version: 1 },
      $push: { stateHistory: { /* ... */ } }},
    { new: true }
  );
  if (!result) throw new ConflictError("Stale data");
  return result;
}`,
    },
  },
];

export default function SystemThinking() {
  const [activeTopic, setActiveTopic] = useState(0);
  const topic = thinkingTopics[activeTopic];

  return (
    <SectionWrapper id='system-thinking'>
      <SectionLabel text='How I Think' />
      <SectionTitle>
        System Design <span className='gradient-text'>Thinking</span>
      </SectionTitle>
      <SectionDescription>
        FAANG looks for engineers who think in systems, not endpoints.
        Here&apos;s how I approach real architecture decisions — the reasoning
        behind the code.
      </SectionDescription>

      {/* Topic selector */}
      <div className='flex flex-wrap gap-3 mb-10'>
        {thinkingTopics.map((t, i) => (
          <button
            key={t.id}
            onClick={() => setActiveTopic(i)}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
              activeTopic === i
                ? "bg-blue-500/15 border border-blue-500/40 text-blue-300"
                : "bg-white/[0.03] border border-white/5 text-gray-400 hover:border-white/15"
            }`}>
            <span>{t.icon}</span>
            {t.title}
          </button>
        ))}
      </div>

      <motion.div
        key={activeTopic}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}>
        {/* Principle */}
        <div className='glass-card p-6 mb-8 border-l-4 border-l-purple-500'>
          <span className='text-xs font-mono text-purple-400 uppercase mb-2 block'>
            Core Principle
          </span>
          <p className='text-white text-lg font-medium'>
            {topic.content.principle}
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
          {/* Decision Q&A */}
          <div className='space-y-4'>
            <h4 className='text-sm font-mono text-blue-400 uppercase mb-4'>
              Decision Rationale
            </h4>
            {topic.content.decisions.map((d, i) => (
              <div key={i} className='glass-card p-5'>
                <p className='text-white font-medium mb-2 text-sm'>
                  {d.question}
                </p>
                <p className='text-gray-400 text-sm leading-relaxed'>
                  {d.answer}
                </p>
              </div>
            ))}
          </div>

          {/* Code example */}
          <div>
            <h4 className='text-sm font-mono text-emerald-400 uppercase mb-4'>
              Implementation Pattern
            </h4>
            <div className='code-block p-5 sticky top-24'>
              <div className='flex items-center gap-2 mb-4'>
                <div className='w-3 h-3 rounded-full bg-red-500/60' />
                <div className='w-3 h-3 rounded-full bg-yellow-500/60' />
                <div className='w-3 h-3 rounded-full bg-emerald-500/60' />
              </div>
              <pre className='text-sm text-gray-300 overflow-x-auto leading-relaxed'>
                <code>{topic.content.codeExample}</code>
              </pre>
            </div>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
