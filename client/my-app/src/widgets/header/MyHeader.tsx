'use client';

import { motion } from 'framer-motion';
import { MoreHorizontal } from 'lucide-react';

export const MyHeader = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 flex items-center justify-between px-4 h-[60px] bg-[#2F2F33] select-none"
    >
      <motion.button
        whileTap={{ opacity: 0.6, scale: 0.95 }}
        className="text-blue-600 text-[18px] transition-colors active:text-blue"
        onClick={() => {}}
      >
        Cancel
      </motion.button>

      <div className="flex flex-col items-center justify-center text-center">
        <h1 className="text-white text-[17px] font-semibold leading-tight tracking-tight">
          Open Foundation
        </h1>
        <span className="text-zinc-500 text-[13px] font-medium leading-tight">
          mini-app
        </span>
      </div>

      <motion.button
        whileTap={{ scale: 0.9, backgroundColor: 'rgba(255,255,255,0.1)' }}
        className="p-2 rounded-full flex items-center justify-center transition-colors text-blue"
      >
        <div className="w-8 h-8 rounded-full border-[1.5px] text-blue-600 border-current flex items-center justify-center">
          <MoreHorizontal size={20} strokeWidth={2.5} />
        </div>
      </motion.button>
    </motion.header>
  );
};
