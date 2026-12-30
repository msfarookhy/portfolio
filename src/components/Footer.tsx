"use client";

export default function Footer() {
  return (
    <footer className='border-t border-white/5 py-10'>
      <div className='max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4'>
        <div className='flex items-center gap-3'>
          <div className='w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white text-xs'>
            MF
          </div>
          <span className='text-gray-400 text-sm'>
            Designed & built by{" "}
            <span className='text-white font-medium'>Misbah Farooqui</span>
          </span>
        </div>

        <div className='flex items-center gap-6 text-sm text-gray-500'>
          <span>Next.js + Tailwind CSS + Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
