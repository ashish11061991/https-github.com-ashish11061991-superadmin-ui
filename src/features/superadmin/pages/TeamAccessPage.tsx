import React, { useEffect, useState } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { Users, UserPlus, ShieldAlert, CheckCircle, MoreVertical, X } from 'lucide-react';
import { superAdminService } from '../services/superAdminService';
import { PlatformUser, PaginatedResult } from '../types/superAdmin.types';
import { formatDate } from '../utils/superAdminFormatters';
import { clsx } from 'clsx';

export function TeamAccessPage() {
  const [users, setUsers] = useState<PaginatedResult<PlatformUser> | null>(null);
  const [loading, setLoading] = useState(true);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteForm, setInviteForm] = useState({ fullName: '', email: '', role: 'PLATFORM_ADMIN' });
  const [isInviting, setIsInviting] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const result = await superAdminService.getPlatformUsers({}, 1, 20);
      setUsers(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInvite = async () => {
    if (!inviteForm.fullName || !inviteForm.email) return;
    setIsInviting(true);
    try {
      await superAdminService.invitePlatformUser({
        fullName: inviteForm.fullName,
        email: inviteForm.email,
        role: inviteForm.role as any,
      });
      setShowInviteModal(false);
      setInviteForm({ fullName: '', email: '', role: 'PLATFORM_ADMIN' });
      await loadUsers();
    } catch (error) {
      console.error('Failed to invite user', error);
    } finally {
      setIsInviting(false);
    }
  };

  const statusColors = {
    ACTIVE: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    INVITED: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    SUSPENDED: 'bg-red-50 text-red-700 ring-red-600/20',
  };

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Team & Access"
        description="Manage internal AviralVidhya platform team members and their roles."
        action={
          <button 
            onClick={() => setShowInviteModal(true)}
            className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <UserPlus className="h-4 w-4" />
            Invite Team Member
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Members" value={3} icon={Users} />
        <StatCard title="Active Admins" value={2} icon={CheckCircle} />
        <StatCard title="Pending Invites" value={1} icon={UserPlus} />
        <StatCard title="Suspended Users" value={0} icon={ShieldAlert} />
      </div>

      <div className="rounded-lg bg-blue-50 p-4 border border-blue-100">
        <h3 className="text-sm font-semibold text-blue-800">MVP Access Policy</h3>
        <p className="mt-1 text-sm text-blue-700">
          All active platform team members currently have full Super Admin access. Fine-grained roles such as Support, Billing, Implementation, and Read-only will be added when the internal team grows.
        </p>
      </div>

      <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-xs font-semibold text-slate-900 sm:pl-6">Name</th>
                <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-slate-900 hidden sm:table-cell">Role</th>
                <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-slate-900">Status</th>
                <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-slate-900 hidden lg:table-cell">Last Login</th>
                <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-sm text-slate-500">Loading team members...</td>
                </tr>
              ) : users?.data.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-sm text-slate-500">No team members found.</td>
                </tr>
              ) : (
                users?.data.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap py-4 pl-4 pr-3 sm:pl-6">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-medium text-indigo-700">
                          {user.initials}
                        </div>
                        <div>
                          <div className="font-medium text-slate-900 text-sm">{user.fullName}</div>
                          <div className="text-xs text-slate-500">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500 hidden sm:table-cell">
                      {user.role.replace('_', ' ')}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm">
                      <span className={clsx("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset", statusColors[user.status])}>
                        {user.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500 hidden lg:table-cell">
                      {user.lastLoginAt ? formatDate(user.lastLoginAt) : 'Never'}
                    </td>
                    <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                      <button 
                        className={clsx("text-slate-400 hover:text-slate-500", user.role === 'OWNER' && "opacity-50 cursor-not-allowed")}
                        title={user.role === 'OWNER' ? 'At least one OWNER account must remain active.' : 'More actions'}
                        disabled={user.role === 'OWNER'}
                      >
                        <MoreVertical className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showInviteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h3 className="text-base font-semibold text-slate-900">Invite Team Member</h3>
              <button onClick={() => setShowInviteModal(false)} className="text-slate-400 hover:text-slate-500">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Full Name</label>
                <input 
                  type="text" 
                  value={inviteForm.fullName}
                  onChange={(e) => setInviteForm({ ...inviteForm, fullName: e.target.value })}
                  className="mt-1 block h-10 w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border" 
                  placeholder="e.g. Jane Doe" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Email Address</label>
                <input 
                  type="email" 
                  value={inviteForm.email}
                  onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
                  className="mt-1 block h-10 w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border" 
                  placeholder="jane@aviralvidhya.com" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Role</label>
                <select 
                  value={inviteForm.role}
                  onChange={(e) => setInviteForm({ ...inviteForm, role: e.target.value })}
                  className="mt-1 block h-10 w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border"
                >
                  <option value="PLATFORM_ADMIN">PLATFORM_ADMIN</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Notes (Optional)</label>
                <input type="text" className="mt-1 block h-10 w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border" />
              </div>
            </div>
            <div className="border-t border-slate-200 px-6 py-4 flex justify-end gap-3 bg-slate-50 rounded-b-xl">
              <button onClick={() => setShowInviteModal(false)} className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50">
                Cancel
              </button>
              <button 
                onClick={handleInvite} 
                disabled={isInviting || !inviteForm.fullName || !inviteForm.email}
                className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isInviting ? 'Sending...' : 'Send Invite'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
