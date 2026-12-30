"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import SectionWrapper, {
  SectionLabel,
  SectionTitle,
  SectionDescription,
} from "./SectionWrapper";

const aiUseCases = [
  {
    id: "codegen",
    title: "Code Generation",
    icon: "⚡",
    description:
      "Using GitHub Copilot to scaffold APIs, middleware, and database models 3x faster",
    before: `// Manual approach: 45 min per endpoint
router.get("/orders", async (req, res) => {
  try {
    const { page, limit, status, brand } = req.query;
    // ... 80 lines of manual filtering,
    // pagination, error handling
    // Repetitive. Error-prone.
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});`,
    after: `// AI-assisted: 12 min per endpoint
// Copilot generates the pattern, I refine the logic
router.get("/orders", authMiddleware, rbac("admin", "supervisor"),
  validate(orderQuerySchema), asyncHandler(async (req, res) => {
    const result = await OrderService.list(req.validatedQuery);
    res.json(ApiResponse.paginated(result));
  })
);
// Clean, consistent, production-ready`,
    impact: "70% faster endpoint scaffolding",
  },
  {
    id: "debugging",
    title: "Intelligent Debugging",
    icon: "🔍",
    description:
      "Using ChatGPT to diagnose complex aggregation pipeline failures and race conditions",
    before: `// Bug: Payment totals not matching
// Spent 3 hours checking logic manually
db.payments.aggregate([
  { $match: { status: "completed" } },
  { $group: {
    _id: "$orderId",
    total: { $sum: "$amount" }  // Wrong!
  }}
]);
// Floating point precision errors
// Missing currency conversion
// No handling for partial payments`,
    after: `// AI-diagnosed in 15 min:
// "Check for Decimal128 precision + partial payments"
db.payments.aggregate([
  { $match: { status: { $in: ["completed", "partial"] }}},
  { $addFields: {
    normalizedAmt: { $toDecimal: "$amount" }
  }},
  { $group: {
    _id: "$orderId",
    total: { $sum: "$normalizedAmt" },
    payments: { $push: "$$ROOT" }
  }},
  { $addFields: { isReconciled: {
    $eq: ["$total", "$expectedTotal"]
  }}}
]);`,
    impact: "80% faster bug resolution",
  },
  {
    id: "testing",
    title: "AI Test Generation",
    icon: "🧪",
    description:
      "Generating comprehensive Playwright E2E test suites from user stories using prompt engineering",
    before: `// Manual test writing: 2 hours per flow
// Often missed edge cases
test("order creation", async ({ page }) => {
  await page.goto("/orders/new");
  await page.fill("#brand", "Brand A");
  await page.click("button[type=submit]");
  // Only happy path
  // No error states
  // No concurrent order testing
});`,
    after: `// AI-generated test suite: 30 min for full flow
// Prompt: "Generate E2E tests for order allocation
//          including edge cases and error states"

test.describe("Order Allocation Flow", () => {
  test("creates order with valid data", ...);
  test("rejects duplicate order IDs", ...);
  test("handles concurrent allocation", ...);
  test("validates required fields", ...);
  test("respects warehouse capacity", ...);
  test("rollback on payment failure", ...);
});
// 6 tests vs 1. Full coverage. Less time.`,
    impact: "40% more test coverage, 50% less QA time",
  },
  {
    id: "optimization",
    title: "Query Optimization",
    icon: "🚀",
    description:
      "Using AI to analyze explain plans and suggest index strategies for MongoDB",
    before: `// Slow query: 1200ms avg
// No index strategy
db.orders.find({
  status: "pending",
  warehouse: "WH-01",
  createdAt: { $gte: lastWeek }
}).sort({ priority: -1 })
  .limit(50);

// Full collection scan
// executionStats: totalDocsExamined: 48,000`,
    after: `// AI-optimized: 45ms avg (96% faster)
// Suggested compound index + projection

// Index: { warehouse: 1, status: 1,
//          createdAt: -1, priority: -1 }
db.orders.find(
  { status: "pending", warehouse: "WH-01",
    createdAt: { $gte: lastWeek }},
  { orderId: 1, brand: 1, priority: 1, amount: 1 }
).sort({ priority: -1 }).limit(50).hint("idx_order_lookup");

// totalDocsExamined: 50 (exact match)`,
    impact: "96% query time reduction",
  },
];

export default function AIWorkflow() {
  const [activeCase, setActiveCase] = useState(0);

  return (
    <SectionWrapper id='ai-workflow'>
      <SectionLabel text='AI in My Workflow' />
      <SectionTitle>
        AI Doesn&apos;t Replace Engineers.{" "}
        <span className='gradient-text'>It Amplifies Them.</span>
      </SectionTitle>
      <SectionDescription>
        I use AI as a force multiplier — not a crutch. Here&apos;s exactly how
        AI tools fit into my daily engineering workflow, with real before/after
        examples.
      </SectionDescription>

      {/* Use case tabs */}
      <div className='flex flex-wrap gap-2 mb-8'>
        {aiUseCases.map((uc, i) => (
          <button
            key={uc.id}
            onClick={() => setActiveCase(i)}
            className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
              activeCase === i
                ? "bg-blue-500/15 border border-blue-500/40 text-blue-300 shadow-lg shadow-blue-500/10"
                : "bg-white/[0.03] border border-white/5 text-gray-400 hover:border-white/15 hover:text-gray-300"
            }`}>
            <span>{uc.icon}</span>
            {uc.title}
          </button>
        ))}
      </div>

      {/* Active case detail */}
      <motion.div
        key={activeCase}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}>
        <p className='text-gray-300 mb-8 text-lg'>
          {aiUseCases[activeCase].description}
        </p>

        {/* Before / After code comparison */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8'>
          {/* Before */}
          <div>
            <div className='flex items-center gap-2 mb-3'>
              <span className='w-3 h-3 rounded-full bg-red-500/60' />
              <span className='text-sm font-mono text-red-400'>Before AI</span>
            </div>
            <div className='code-block p-5 h-full'>
              <pre className='text-sm text-gray-300 overflow-x-auto leading-relaxed'>
                <code>{aiUseCases[activeCase].before}</code>
              </pre>
            </div>
          </div>

          {/* After */}
          <div>
            <div className='flex items-center gap-2 mb-3'>
              <span className='w-3 h-3 rounded-full bg-emerald-500/60' />
              <span className='text-sm font-mono text-emerald-400'>
                After AI
              </span>
            </div>
            <div className='code-block p-5 h-full border-emerald-500/20'>
              <pre className='text-sm text-gray-300 overflow-x-auto leading-relaxed'>
                <code>{aiUseCases[activeCase].after}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Impact badge */}
        <div className='inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-xl'>
          <span className='text-xl'>📈</span>
          <div>
            <span className='text-xs font-mono text-blue-400 uppercase'>
              Measured Impact
            </span>
            <p className='text-white font-bold text-lg'>
              {aiUseCases[activeCase].impact}
            </p>
          </div>
        </div>
      </motion.div>

      {/* AI Philosophy */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className='mt-16 glass-card p-8 border-l-4 border-l-blue-500'>
        <h4 className='text-lg font-semibold text-white mb-3'>
          My AI Engineering Philosophy
        </h4>
        <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm'>
          <div>
            <span className='text-blue-400 font-semibold'>AI for Speed</span>
            <p className='text-gray-400 mt-1'>
              Boilerplate, scaffolding, repetitive patterns — let AI handle the
              80% so I focus on the 20% that matters.
            </p>
          </div>
          <div>
            <span className='text-purple-400 font-semibold'>
              Human for Judgment
            </span>
            <p className='text-gray-400 mt-1'>
              Architecture decisions, security review, business logic — AI
              suggests, I decide. Always.
            </p>
          </div>
          <div>
            <span className='text-emerald-400 font-semibold'>
              AI for Quality
            </span>
            <p className='text-gray-400 mt-1'>
              Test generation, code review, documentation — AI catches what
              humans miss in the 100th review.
            </p>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
