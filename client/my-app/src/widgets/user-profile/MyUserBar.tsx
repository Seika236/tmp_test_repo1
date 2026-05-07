'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MyAvatar, MyPointsInfo } from '@/shared';

interface UserStatsProps {
  username?: string;
  rank?: number;
  points?: number;
  avatarUrl?: string;
}

export function MyUserBar({
  username = 'Username',
  rank = 2932,
  points = 26031,
  avatarUrl = '/avatar-placeholder.png'
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex items-center px-5 py-4 w-full duration-200"
    >
      <MyAvatar avatarUrl={avatarUrl} username={username} />
      <div className="flex items-center gap-5 mr-auto ml-4">
        <div className="flex flex-col">
          <span className="text-white text-[16px] font-medium leading-tight">
            {username}
          </span>
          <span className="text-gray-600 text-[14px] font-normal">
            Your rank #{rank}
          </span>
        </div>
      </div>

      <MyPointsInfo points={points} />
    </motion.div>
  );
}
