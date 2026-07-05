import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { superAdminService } from '../services/superAdminService';
import { SchoolTenant } from '../types/superAdmin.types';
import { StatusBadge } from '../components/ui/StatusBadge';
import { formatCurrency, formatDate } from '../utils/superAdminFormatters';
import { clsx } from 'clsx';

const tabs = [
  { id: 'overview', name: 'Overview' },
  { id: 'director', name: 'Director / Primary Contact' },
  { id: 'login', name: 'Login Setup' },
  { id: 'branding', name: 'Branding' },
  { id: 'subscription', name: 'Subscription' },
  { id: 'usage', name: 'Usage' },
  { id: 'activity', name: 'Activity' },
  { id: 'settings', name: 'Settings' },
];

export function TenantDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [tenant, setTenant] = useState<SchoolTenant | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const fetchTenant = async () => {
      if (!id) return;
      try {
        const data = await superAdminService.getTenantById(id);
        setTenant(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchTenant();
  }, [id]);

  if (loading || !tenant) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <PageHeader 
        title={tenant.schoolName}
        description={`Tenant Code: ${tenant.tenantCode} · Created ${formatDate(tenant.createdAt)}`}
        action={
          <Link
            to={`/tenants/${tenant.id}/edit`}
            className="inline-flex items-center justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50"
          >
            Edit Tenant
          </Link>
        }
      />

      <div className="border-b border-slate-200">
        <nav className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Tabs">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(tab.id)}
              className={clsx(
                activeTab === tab.id
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700',
                'whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium'
              )}
            >
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-6">
        {activeTab === 'overview' && (
          <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
            <div className="border-b border-slate-200 px-6 py-4">
              <h3 className="text-base font-semibold text-slate-900">Overview</h3>
            </div>
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <dt className="text-sm font-medium text-slate-500">Status</dt>
                <dd className="mt-1"><StatusBadge status={tenant.status} /></dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Location</dt>
                <dd className="mt-1 text-sm text-slate-900">{tenant.city}, {tenant.state}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Board / Medium</dt>
                <dd className="mt-1 text-sm text-slate-900">{tenant.board} / {tenant.medium}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Registration</dt>
                <dd className="mt-1 text-sm text-slate-900">{tenant.udiseOrRegistrationNumber}</dd>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'director' && (
          <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
            <div className="border-b border-slate-200 px-6 py-4">
              <h3 className="text-base font-semibold text-slate-900">School Director / Primary Contact</h3>
            </div>
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <dt className="text-sm font-medium text-slate-500">Name</dt>
                <dd className="mt-1 text-sm text-slate-900">{tenant.primaryAdminName}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Email</dt>
                <dd className="mt-1 text-sm text-slate-900">{tenant.primaryAdminEmail}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Mobile</dt>
                <dd className="mt-1 text-sm text-slate-900">{tenant.primaryAdminMobile}</dd>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'login' && (
          <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
            <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-900">Login Setup</h3>
              <Link to={`/tenants/${tenant.id}/login-setup`} className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                Manage Login Setup
              </Link>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <dt className="text-sm font-medium text-slate-500">Quick Login URL</dt>
                <dd className="mt-1 text-sm text-indigo-600 font-mono bg-slate-50 p-2 rounded border border-slate-200">
                  https://app.aviralvidhya.com/s/{tenant.slug}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Login Mode</dt>
                <dd className="mt-1 text-sm text-slate-900">{tenant.loginMode}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Code Access</dt>
                <dd className="mt-1 text-sm text-slate-900">{tenant.loginCodeEnabled ? 'Enabled' : 'Disabled'}</dd>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'branding' && (
          <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
            <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-900">Branding</h3>
              <Link to={`/tenants/${tenant.id}/branding`} className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
                Manage Branding
              </Link>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <dt className="text-sm font-medium text-slate-500">Brand Name</dt>
                <dd className="mt-1 text-sm text-slate-900">{tenant.brandName || tenant.schoolName}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Theme ID</dt>
                <dd className="mt-1 text-sm text-slate-900">{tenant.selectedThemeId || 'Default'}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Logo</dt>
                <dd className="mt-1 text-sm text-slate-900">
                  {tenant.logoUrl ? (
                    <img src={tenant.logoUrl} alt="Logo" className="h-10 w-10 object-contain rounded-md border border-slate-200 p-1" />
                  ) : (
                    <span className="text-slate-400 italic">No logo uploaded</span>
                  )}
                </dd>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'subscription' && (
          <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
            <div className="border-b border-slate-200 px-6 py-4">
              <h3 className="text-base font-semibold text-slate-900">Subscription</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <dt className="text-sm font-medium text-slate-500">Plan</dt>
                <dd className="mt-1 text-sm text-slate-900">{tenant.planName}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Billing Cycle</dt>
                <dd className="mt-1 text-sm text-slate-900">{tenant.billingCycle}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Monthly Fee</dt>
                <dd className="mt-1 text-sm text-slate-900">{formatCurrency(tenant.monthlyFee)}</dd>
              </div>
              <div className="pt-4 border-t border-slate-200">
                <dt className="text-sm font-medium text-slate-500">Students</dt>
                <dd className="mt-1 text-sm text-slate-900">{tenant.studentCount} / {tenant.studentLimit}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">Staff</dt>
                <dd className="mt-1 text-sm text-slate-900">{tenant.staffCount} / {tenant.staffLimit}</dd>
              </div>
            </div>
          </div>
        )}

        {(activeTab === 'usage' || activeTab === 'activity' || activeTab === 'settings') && (
          <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden p-12 text-center">
            <h3 className="text-lg font-medium text-slate-900 mb-2">Coming Soon</h3>
            <p className="text-sm text-slate-500">This section is under development and will be available shortly.</p>
          </div>
        )}
      </div>
    </div>
  );
}
