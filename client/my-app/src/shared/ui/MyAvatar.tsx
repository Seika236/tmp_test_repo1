import React from 'react';
import Image from 'next/image';

type AvatarProps = {
  avatarUrl: string;
  username: string;
};

export function MyAvatar({ avatarUrl, username }: AvatarProps) {
  return (
    <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/10">
      <Image
        src={avatarUrl}
        alt={username}
        className="w-full h-full object-cover"
        width={45}
        height={45}
      />
    </div>
  );
}
