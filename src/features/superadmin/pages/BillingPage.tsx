import React, { useEffect, useState } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { IndianRupee, CreditCard, Clock, CheckCircle } from 'lucide-react';
import { superAdminService } from '../services/superAdminService';
import { BillingSummary } from '../types/superAdmin.types';
import { formatCurrency } from '../utils/superAdminFormatters';

export function BillingPage() {
  const [summary, setSummary] = useState<BillingSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    superAdminService.getBillingSummary().then((data) => {
      setSummary(data);
      setLoading(false);
    });
  }, []);

  if (loading || !summary) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Billing & Subscriptions"
        description="Manage SaaS subscriptions, track revenue, and process renewals."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Monthly Revenue"
          value={formatCurrency(summary.monthlyRevenue)}
          icon={IndianRupee}
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Active Subscriptions"
          value={summary.activeSubscriptions}
          icon={CheckCircle}
        />
        <StatCard
          title="Pending Payments"
          value={summary.pendingPayments}
          icon={Clock}
        />
        <StatCard
          title="Upcoming Renewals"
          value={summary.upcomingRenewals}
          icon={CreditCard}
        />
      </div>

      <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <h3 className="text-base font-semibold text-slate-900">Recent Transactions</h3>
          <button className="text-sm font-medium text-indigo-600 hover:text-indigo-500">View all</button>
        </div>
        <div className="p-6 text-center text-slate-500 py-12 text-sm">
          No recent transactions in this billing cycle.
        </div>
      </div>
    </div>
  );
}
