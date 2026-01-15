import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  padding?: boolean;
  shadow?: boolean;
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = true,
  shadow = true,
  hoverable = false,
  ...rest
}) => {
  return (
    <div
      className={`
        bg-white rounded-xl border border-slate-200
        ${shadow ? 'shadow-sm' : ''}
        ${padding ? 'p-6' : ''}
        ${hoverable ? 'hover:border-blue-300 hover:shadow-md transition-all cursor-pointer' : ''}
        ${className}
      `}
      {...rest}
    >
      {children}
    </div>
  );
};
