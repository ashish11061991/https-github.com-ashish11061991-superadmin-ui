import React from 'react';
import { SchoolTheme } from '../../types/superAdmin.types';

interface ThemeSwatchProps {
  key?: string;
  theme: SchoolTheme;
  selected: boolean;
  onClick: () => void;
}

export function ThemeSwatch({ theme, selected, onClick }: ThemeSwatchProps) {
  return (
    <button
      onClick={onClick}
      className={`group relative flex flex-col items-center gap-2 rounded-xl border p-3 text-left transition-all hover:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 ${
        selected ? 'border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-600' : 'border-slate-200 bg-white'
      }`}
    >
      <div 
        className="h-16 w-full rounded-md shadow-sm border border-slate-100 flex overflow-hidden"
        style={{ background: theme.background }}
      >
        <div className="w-1/3 h-full" style={{ background: theme.primary }}></div>
        <div className="w-1/3 h-full" style={{ background: theme.secondary }}></div>
        <div className="w-1/3 h-full" style={{ background: theme.accent }}></div>
      </div>
      <div className="w-full">
        <p className="text-xs font-medium text-slate-900 truncate">{theme.name}</p>
        <p className="text-[10px] text-slate-500">{theme.category}</p>
      </div>
    </button>
  );
}
