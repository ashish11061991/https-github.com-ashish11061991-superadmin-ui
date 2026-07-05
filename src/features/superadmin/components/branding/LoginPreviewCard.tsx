import React from 'react';
import { SchoolTheme } from '../../types/superAdmin.types';

interface LoginPreviewCardProps {
  theme: SchoolTheme;
  schoolName: string;
  brandName?: string;
  logoUrl?: string;
}

export function LoginPreviewCard({ theme, schoolName, brandName, logoUrl }: LoginPreviewCardProps) {
  const displayName = brandName || schoolName;
  
  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-200 shadow-sm aspect-[4/3] flex items-center justify-center transition-colors duration-500" style={{ backgroundColor: theme.background }}>
      {/* Decorative gradient background (optional based on theme style) */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{ 
          background: `linear-gradient(135deg, ${theme.gradientFrom} 0%, ${theme.gradientTo} 100%)` 
        }}
      />
      
      <div 
        className="relative z-10 w-full max-w-sm rounded-2xl shadow-xl border border-white/20 p-8 flex flex-col items-center text-center transition-colors duration-500"
        style={{ backgroundColor: theme.surface }}
      >
        {logoUrl ? (
          <img src={logoUrl} alt={displayName} className="h-16 w-16 object-contain mb-4 rounded-full bg-white p-1 shadow-sm" />
        ) : (
          <div 
            className="h-16 w-16 rounded-2xl flex items-center justify-center mb-4 text-2xl font-bold shadow-sm text-white"
            style={{ backgroundColor: theme.primary }}
          >
            {displayName.charAt(0)}
          </div>
        )}
        
        <h2 
          className="text-xl font-semibold tracking-tight mb-2"
          style={{ color: theme.text }}
        >
          {displayName}
        </h2>
        
        <p className="text-sm text-slate-500 mb-6">Enter your school code to continue</p>
        
        <div className="w-full space-y-4">
          <div className="w-full h-10 rounded-lg border border-slate-200 bg-slate-50 opacity-70"></div>
          <button 
            className="w-full h-10 rounded-lg font-medium text-white transition-opacity hover:opacity-90 flex items-center justify-center shadow-md shadow-black/5"
            style={{ 
              background: `linear-gradient(to right, ${theme.primary}, ${theme.secondary || theme.primary})` 
            }}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
