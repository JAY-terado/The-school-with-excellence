import React from 'react';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ className = '', label, error, ...props }, ref) => {
    return (
      <div className="relative w-full mb-5">
        <textarea
          ref={ref}
          className={`peer w-full px-4 py-3 bg-white/40 dark:bg-school-navy-950/40 border border-slate-300 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-slate-100 placeholder-transparent focus:outline-none focus:border-school-gold-500 dark:focus:border-school-gold-500 focus:ring-1 focus:ring-school-gold-500/50 focus:shadow-sm focus:shadow-school-gold-500/5 transition-all duration-200 min-h-[120px] ${
            error ? 'border-red-500 dark:border-red-500 focus:border-red-500 focus:ring-red-500/50' : ''
          } ${className}`}
          placeholder={label}
          {...props}
        />
        <label
          className={`absolute left-4 -top-2.5 px-1.5 text-xs text-slate-500 bg-slate-50 dark:bg-school-navy-950 peer-placeholder-shown:text-sm peer-placeholder-shown:top-3.5 peer-placeholder-shown:left-4 peer-placeholder-shown:bg-transparent peer-focus:-top-2.5 peer-focus:left-4 peer-focus:text-xs peer-focus:text-school-gold-500 dark:peer-focus:text-school-gold-400 peer-focus:bg-slate-50 dark:peer-focus:bg-school-navy-950 transition-all duration-200 pointer-events-none ${
            error ? 'text-red-500 dark:text-red-500 peer-focus:text-red-500' : ''
          }`}
        >
          {label}
        </label>
        {error && (
          <p className="mt-1 text-xs text-red-500 dark:text-red-400 pl-1">{error}</p>
        )}
      </div>
    );
  }
);

TextArea.displayName = 'TextArea';
