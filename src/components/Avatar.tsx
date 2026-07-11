// ============================================
// AVATAR COMPONENT - Elegant Placeholder
// ============================================

import React from 'react';

interface AvatarProps {
  name: string;
  size?: number;
  className?: string;
}

const AVATAR_COLORS = [
  'bg-[#c19a6b]',
  'bg-[#9d7e54]',
  'bg-[#e8927c]',
  'bg-[#7cafc4]',
  'bg-[#8fc9a3]',
  'bg-[#d4a5d4]',
  'bg-[#f0c975]',
];

const getInitials = (name: string): string => {
  const parts = name.split(' ').filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

const getColorIndex = (name: string): number => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % AVATAR_COLORS.length;
};

export const Avatar: React.FC<AvatarProps> = ({ name, size = 40, className = '' }) => {
  const initials = getInitials(name);
  const colorClass = AVATAR_COLORS[getColorIndex(name)];

  return (
    <div
      className={`${colorClass} rounded-full flex items-center justify-center text-white font-semibold shadow-sm ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
      title={name}
    >
      {initials}
    </div>
  );
};

export default Avatar;
