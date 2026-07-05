import React, { useEffect, useState } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { superAdminService } from '../services/superAdminService';
import { DashboardSummary } from '../types/superAdmin.types';
import { formatCurrency, formatNumber, formatDate } from '../utils/superAdminFormatters';
import { School, Users, IndianRupee, CheckCircle, Clock, AlertTriangle, ShieldAlert, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export function DashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const data = await superAdminService.getDashboardSummary();
        setSummary(data);
      } catch (error) {
        console.error('Failed to fetch dashboard summary', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  if (loading || !summary) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Dashboard Overview" 
        description="Monitor platform health, school tenants, and revenue."
        action={
          <div className="flex gap-3">
            <button className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50">
              Export Report
            </button>
            <Link
              to="/onboarding"
              className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors"
            >
              <Plus className="-ml-0.5 mr-1.5 h-4 w-4" aria-hidden="true" />
              Add School Tenant
            </Link>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Schools"
          value={formatNumber(summary.totalSchools)}
          icon={School}
          description={`${summary.activeSchools} active, ${summary.trialSchools} on trial`}
        />
        <StatCard
          title="Monthly Revenue"
          value={formatCurrency(summary.monthlyRevenue)}
          icon={IndianRupee}
          description="Projected MRR"
        />
        <StatCard
          title="Open Incidents"
          value={12}
          icon={AlertTriangle}
          description="1 Critical Ticket"
        />
        <StatCard
          title="Platform Tasks"
          value={summary.openPlatformTasks}
          icon={CheckCircle}
          description="Tasks requiring attention"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm lg:col-span-2">
          <div className="border-b border-slate-200 px-5 py-4 flex items-center justify-between">
            <h3 className="text-base font-semibold text-slate-900">Recent Tenants</h3>
            <Link to="/tenants" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
              View all
            </Link>
          </div>
          <div className="divide-y divide-slate-200">
            {summary.recentTenants.slice(0, 4).map((tenant) => (
              <div key={tenant.id} className="flex items-center justify-between px-5 py-3">
                <div>
                  <p className="text-sm font-medium text-slate-900">{tenant.schoolName}</p>
                  <p className="text-xs text-slate-500">Code: {tenant.tenantCode} · {formatDate(tenant.createdAt)}</p>
                </div>
                <StatusBadge status={tenant.status} />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-5 py-4">
              <h3 className="text-base font-semibold text-slate-900">Quick Actions</h3>
            </div>
            <div className="p-2 flex flex-col gap-1">
              <Link to="/onboarding" className="flex items-center px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-md">
                <Plus className="mr-3 h-4 w-4 text-slate-400" /> Add School Tenant
              </Link>
              <Link to="/costing-revenue" className="flex items-center px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-md">
                <Plus className="mr-3 h-4 w-4 text-emerald-500" /> Go to Revenue
              </Link>
              <Link to="/costing-revenue" className="flex items-center px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-md">
                <Plus className="mr-3 h-4 w-4 text-red-500" /> Go to Costing
              </Link>
              <Link to="/incidents" className="flex items-center px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-md">
                <AlertTriangle className="mr-3 h-4 w-4 text-amber-500" /> View Incidents
              </Link>
              <Link to="/incidents" className="flex items-center px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-md">
                <Plus className="mr-3 h-4 w-4 text-indigo-500" /> Add Incident
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-5 py-4">
              <h3 className="text-base font-semibold text-slate-900">Needs Attention</h3>
            </div>
            <div className="divide-y divide-slate-100">
              <div className="px-5 py-3 flex gap-3 items-center">
                <ShieldAlert className="h-4 w-4 text-red-500" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">Critical Incidents</p>
                  <p className="text-xs text-slate-500">1 awaiting response</p>
                </div>
              </div>
              <div className="px-5 py-3 flex gap-3 items-center">
                <Clock className="h-4 w-4 text-amber-500" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">Pending Onboarding</p>
                  <p className="text-xs text-slate-500">{summary.pendingOnboarding} schools incomplete</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
