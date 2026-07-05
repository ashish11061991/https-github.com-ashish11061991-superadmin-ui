import React, { useEffect, useState } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { superAdminService } from '../services/superAdminService';
import { PlatformUser } from '../types/superAdmin.types';
import { User, Mail, Phone, Shield, Clock, Calendar } from 'lucide-react';
import { formatDate } from '../utils/superAdminFormatters';

export function MyProfilePage() {
  const [user, setUser] = useState<PlatformUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await superAdminService.getCurrentPlatformUser();
      setUser(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-slate-500 text-sm">Loading profile...</div>;
  }

  if (!user) {
    return <div className="p-8 text-center text-red-500 text-sm">Failed to load profile.</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHeader 
        title="My Profile"
        description="View your platform admin account details."
      />
      
      <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
        <div className="p-6 flex items-center gap-6 border-b border-slate-200">
          <div className="h-20 w-20 rounded-full bg-indigo-100 flex items-center justify-center text-2xl font-bold text-indigo-700 ring-4 ring-white shadow-sm">
            {user.initials}
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">{user.fullName}</h3>
            <p className="text-slate-500 font-medium text-sm mt-1">{user.role.replace('_', ' ')}</p>
          </div>
        </div>
        
        <div className="p-6">
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-slate-500 flex items-center gap-2">
                <Mail className="h-4 w-4" /> Email Address
              </dt>
              <dd className="mt-1 text-sm text-slate-900">{user.email}</dd>
            </div>
            
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-slate-500 flex items-center gap-2">
                <Phone className="h-4 w-4" /> Phone Number
              </dt>
              <dd className="mt-1 text-sm text-slate-900">{user.phone || 'Not provided'}</dd>
            </div>
            
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-slate-500 flex items-center gap-2">
                <Shield className="h-4 w-4" /> Account Status
              </dt>
              <dd className="mt-1 text-sm text-slate-900">
                <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                  {user.status}
                </span>
              </dd>
            </div>
            
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-slate-500 flex items-center gap-2">
                <Calendar className="h-4 w-4" /> Member Since
              </dt>
              <dd className="mt-1 text-sm text-slate-900">{formatDate(user.createdAt)}</dd>
            </div>
            
            <div className="sm:col-span-1">
              <dt className="text-sm font-medium text-slate-500 flex items-center gap-2">
                <Clock className="h-4 w-4" /> Last Login
              </dt>
              <dd className="mt-1 text-sm text-slate-900">{user.lastLoginAt ? formatDate(user.lastLoginAt) : 'Never'}</dd>
            </div>
          </dl>
        </div>
        
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            Security note: Passwords and multi-factor authentication are managed via the central identity provider.
          </p>
        </div>
      </div>
    </div>
  );
}
