import React, { useEffect, useState } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { superAdminService } from '../services/superAdminService';
import { UsageSummary } from '../types/superAdmin.types';
import { formatNumber } from '../utils/superAdminFormatters';

export function UsagePage() {
  const [usage, setUsage] = useState<UsageSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    superAdminService.getUsageSummary().then((data) => {
      setUsage(data);
      setLoading(false);
    });
  }, []);

  if (loading || !usage) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Platform Usage"
        description="Overall system metrics and resource consumption."
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
          <div className="border-b border-slate-200 px-6 py-4">
            <h3 className="text-base font-semibold text-slate-900">Database Records</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500">School Tenants</span>
              <span className="font-medium text-slate-900">{formatNumber(usage.tenantCount)}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500">Active Users</span>
              <span className="font-medium text-slate-900">{formatNumber(usage.activeUsers)}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500">Student Records</span>
              <span className="font-medium text-slate-900">{formatNumber(usage.studentRecords)}</span>
            </div>
            <div className="flex justify-between pb-2">
              <span className="text-slate-500">Staff Records</span>
              <span className="font-medium text-slate-900">{formatNumber(usage.staffRecords)}</span>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
          <div className="border-b border-slate-200 px-6 py-4">
            <h3 className="text-base font-semibold text-slate-900">Infrastructure (Estimated)</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500">Total Storage</span>
              <span className="font-medium text-slate-900">{usage.storageEstimate}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500">API Traffic</span>
              <span className="font-medium text-slate-900">{usage.apiUsage}</span>
            </div>
            <div className="flex justify-between pb-2">
              <span className="text-slate-500">Backup Status</span>
              <span className="font-medium text-green-600">{usage.backupStatus}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
