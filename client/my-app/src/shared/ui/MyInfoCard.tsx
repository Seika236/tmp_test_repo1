'use client';

import { motion } from 'framer-motion';

interface InfoCardProps {}

export function MyInfoCard({}: InfoCardProps) {
  return (
    <div className="flex items-center justify-center p-8 w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="p-4 rounded-xl w-full "
      >
        <p className="text-zinc-400 font-mono text-lg leading-relaxed mb-8">
          Create sustained impact. Support verified projects. Get regular
          updates. Save tax. Use web3.
        </p>

        <motion.button
          whileHover={{ scale: 1.02, backgroundColor: '#404040' }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-4 px-6 bg-white/10 text-white font-mono rounded-2xl
                     transition-colors duration-200 text-center flex items-center justify-center"
        >
          Read More
        </motion.button>
      </motion.div>
    </div>
  );
}
