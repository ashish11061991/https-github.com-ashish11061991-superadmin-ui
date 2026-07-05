import React, { useState, useEffect, useRef } from 'react';
import { LogOut, Bell, Menu, User, Users, List, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { superAdminService } from '../../services/superAdminService';
import { PlatformUser } from '../../types/superAdmin.types';

interface SuperAdminHeaderProps {
  onMenuClick: () => void;
  onLogout?: () => void;
}

export function SuperAdminHeader({ onMenuClick, onLogout }: SuperAdminHeaderProps) {
  const [user, setUser] = useState<PlatformUser | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    superAdminService.getCurrentPlatformUser().then(setUser).catch(console.error);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavigation = (path: string) => {
    setDropdownOpen(false);
    navigate(path);
  };

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="md:hidden -m-2.5 p-2.5 text-slate-700"
          onClick={onMenuClick}
        >
          <span className="sr-only">Open sidebar</span>
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
        <h1 className="text-lg font-medium text-slate-900 hidden sm:block">Super Admin Console</h1>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-400 hover:text-slate-500 rounded-full hover:bg-slate-50">
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-indigo-500 ring-2 ring-white"></span>
          <Bell className="h-5 w-5" />
        </button>
        <div className="h-8 w-px bg-slate-200 mx-1"></div>
        
        {user ? (
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-3 p-1 rounded-md hover:bg-slate-50 transition-colors text-left"
            >
              <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-sm font-medium text-slate-900">{user.fullName}</span>
                <span className="text-xs text-slate-500">{user.role.replace('_', ' ')}</span>
              </div>
              <div className="h-9 w-9 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold ring-1 ring-inset ring-indigo-600/10">
                {user.initials}
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none z-50">
                <div className="py-1">
                  <div className="px-4 py-3 border-b border-slate-100 sm:hidden">
                    <p className="text-sm font-medium text-slate-900 truncate">{user.fullName}</p>
                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                  </div>
                  <button
                    onClick={() => handleNavigation('/profile')}
                    className="flex w-full items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <User className="h-4 w-4 text-slate-400" />
                    My Profile
                  </button>
                  <button
                    onClick={() => handleNavigation('/team')}
                    className="flex w-full items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <Users className="h-4 w-4 text-slate-400" />
                    Team & Access
                  </button>
                  <button
                    onClick={() => handleNavigation('/activity')}
                    className="flex w-full items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                  >
                    <List className="h-4 w-4 text-slate-400" />
                    Activity Log
                  </button>
                  <div className="border-t border-slate-100 my-1"></div>
                  <button
                    onClick={() => {
                      if (onLogout) {
                        onLogout();
                      }
                    }}
                    disabled={!onLogout}
                    className="flex w-full items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <LogOut className="h-4 w-4 text-red-500" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="h-9 w-24 bg-slate-100 animate-pulse rounded-md"></div>
        )}
      </div>
    </header>
  );
}
