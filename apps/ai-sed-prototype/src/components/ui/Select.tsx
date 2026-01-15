import React from 'react';
import KeyboardArrowDownOutlined from '@mui/icons-material/KeyboardArrowDownOutlined';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}

export const Select: React.FC<SelectProps> = ({
  label,
  error,
  hint,
  className = '',
  children,
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="text-xs text-slate-500 mb-1.5 block">{label}</label>
      )}
      <div className="relative">
        <select
          className={`
            w-full px-4 py-3 pr-10 border rounded-xl text-sm bg-white
            appearance-none cursor-pointer
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
            disabled:bg-slate-50 disabled:text-slate-500 disabled:cursor-not-allowed
            ${error ? 'border-red-500' : 'border-slate-200'}
            ${className}
          `}
          {...props}
        >
          {children}
        </select>
        <KeyboardArrowDownOutlined
          sx={{ fontSize: 20 }}
          className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400"
        />
      </div>
      {error && (
        <p className="mt-1 text-xs text-red-500">{error}</p>
      )}
      {hint && !error && (
        <p className="mt-1 text-xs text-slate-500">{hint}</p>
      )}
    </div>
  );
};
