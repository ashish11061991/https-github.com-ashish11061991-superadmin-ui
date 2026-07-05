import React, { Fragment } from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  School, 
  UserPlus, 
  Palette, 
  KeyRound, 
  CreditCard, 
  Receipt, 
  CheckSquare, 
  Activity,
  X,
  AlertTriangle,
  Users,
  List
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const navigationGroups = [
  {
    title: 'PRIMARY PLATFORM',
    items: [
      { name: 'Dashboard', href: '/', icon: LayoutDashboard },
      { name: 'School Tenants', href: '/tenants', icon: School },
      { name: 'Incidents', href: '/incidents', icon: AlertTriangle },
      { name: 'Platform Tasks', href: '/tasks', icon: CheckSquare },
      { name: 'Billing', href: '/billing', icon: CreditCard },
      { name: 'Costing & Revenue', href: '/costing-revenue', icon: Receipt },
      { name: 'Usage', href: '/usage', icon: Activity },
      { name: 'Team & Access', href: '/team', icon: Users },
      { name: 'Activity Log', href: '/activity', icon: List },
    ]
  }
];

interface SuperAdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SuperAdminSidebar({ isOpen, onClose }: SuperAdminSidebarProps) {
  const sidebarContent = (
    <>
      <div className="flex h-16 shrink-0 items-center justify-between px-6 border-b border-slate-200">
        <span className="text-xl font-semibold text-indigo-600 tracking-tight">AviralVidhya</span>
        <button type="button" className="md:hidden text-slate-500 hover:text-slate-700" onClick={onClose}>
          <span className="sr-only">Close sidebar</span>
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
      <div className="flex flex-1 flex-col overflow-y-auto bg-white pb-4">
        <nav className="flex-1 space-y-6 px-3 py-6">
          {navigationGroups.map((group) => (
            <div key={group.title}>
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-3">
                {group.title}
              </div>
              <div className="space-y-1">
                {group.items.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    onClick={() => {
                      if (window.innerWidth < 768) {
                        onClose();
                      }
                    }}
                    className={({ isActive }) =>
                      twMerge(
                        clsx(
                          isActive
                            ? 'bg-indigo-50 text-indigo-600'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-indigo-600',
                          'group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors'
                        )
                      )
                    }
                  >
                    <item.icon
                      className={clsx(
                        "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
                        "text-slate-400 group-hover:text-indigo-600"
                      )}
                      aria-hidden="true"
                    />
                    {item.name}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/80 backdrop-blur-sm md:hidden transition-opacity" 
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Mobile sidebar */}
      <div
        className={clsx(
          'fixed inset-y-0 left-0 z-50 w-64 transform bg-white transition-transform duration-300 ease-in-out md:hidden flex flex-col border-r border-slate-200',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {sidebarContent}
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col md:border-r md:border-slate-200 md:bg-white z-0">
        {sidebarContent}
      </div>
    </>
  );
}
