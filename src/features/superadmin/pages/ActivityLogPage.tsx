import React, { useEffect, useState } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { Search, Filter } from 'lucide-react';
import { superAdminService } from '../services/superAdminService';
import { ActivityLog, PaginatedResult } from '../types/superAdmin.types';
import { formatDate } from '../utils/superAdminFormatters';

export function ActivityLogPage() {
  const [logs, setLogs] = useState<PaginatedResult<ActivityLog> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    setLoading(true);
    try {
      const result = await superAdminService.getActivityLogs({}, 1, 50);
      setLogs(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Activity Log"
        description="Audit trail of internal platform actions."
      />

      <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
        <div className="border-b border-slate-200 px-4 py-3 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              className="block h-10 w-full rounded-md border-0 py-1.5 pl-10 pr-3 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              placeholder="Search logs..."
            />
          </div>
          <button className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50">
            <Filter className="h-4 w-4 text-slate-400" />
            Filters
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-xs font-semibold text-slate-900 sm:pl-6">Date</th>
                <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-slate-900">Actor</th>
                <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-slate-900">Action</th>
                <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-slate-900">Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {loading ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-sm text-slate-500">Loading activity logs...</td>
                </tr>
              ) : logs?.data.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-sm text-slate-500">No activity found.</td>
                </tr>
              ) : (
                logs?.data.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap py-3 pl-4 pr-3 sm:pl-6 text-sm text-slate-500">
                      {formatDate(log.createdAt)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-sm font-medium text-slate-900">
                      {log.actorName}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-sm text-slate-600">
                      {log.action}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-sm text-slate-500">
                      <span className="font-medium text-slate-700">{log.targetType}:</span> {log.targetLabel}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
