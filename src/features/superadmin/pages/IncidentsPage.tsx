import React, { useEffect, useState } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { AlertTriangle, Clock, CheckCircle, Search, Filter, AlertCircle, Plus } from 'lucide-react';
import { IncidentStatusBadge, IncidentPriorityBadge } from '../components/incidents/IncidentBadges';
import { superAdminService } from '../services/superAdminService';
import { PlatformIncident, PaginatedResult } from '../types/superAdmin.types';
import { formatDate } from '../utils/superAdminFormatters';
import { clsx } from 'clsx';
import { CreateIncidentModal } from '../components/incidents/CreateIncidentModal';
import { IncidentDetailModal } from '../components/incidents/IncidentDetailModal';
import { AssignIncidentModal } from '../components/incidents/AssignIncidentModal';


export function IncidentsPage() {
  const [incidents, setIncidents] = useState<PaginatedResult<PlatformIncident> | null>(null);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [viewIncident, setViewIncident] = useState<any>(null);
  const [assignIncident, setAssignIncident] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{ status?: string; priority?: string; category?: string }>({});

  useEffect(() => {
    loadIncidents();
  }, [searchTerm, filters]);

  const loadIncidents = async () => {
    setLoading(true);
    try {
      const result = await superAdminService.getIncidents({ search: searchTerm, ...filters }, 1, 20);
      setIncidents(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (id: string, status: any) => {
    try {
      await superAdminService.updateIncidentStatus(id, status);
      await loadIncidents();
    } catch (error) {
      console.error('Failed to update status', error);
    }
  };

  const statusColors = {
    OPEN: 'bg-red-50 text-red-700 ring-red-600/10',
    IN_PROGRESS: 'bg-amber-50 text-amber-700 ring-amber-600/10',
    WAITING_ON_SCHOOL: 'bg-blue-50 text-blue-700 ring-blue-600/10',
    RESOLVED: 'bg-emerald-50 text-emerald-700 ring-emerald-600/10',
    CLOSED: 'bg-slate-50 text-slate-700 ring-slate-600/10',
  };

  const priorityColors = {
    LOW: 'text-slate-500',
    MEDIUM: 'text-amber-500',
    HIGH: 'text-orange-500',
    CRITICAL: 'text-red-600',
  };

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Incidents"
        description="Track school-reported issues, access problems, and operational support tickets."
        action={
          <button 
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
          >
            <Plus className="-ml-0.5 mr-1.5 h-5 w-5" aria-hidden="true" />
            Add Incident
          </button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Open Incidents" value={12} icon={AlertCircle} trend={{ value: 2, isPositive: false }} />
        <StatCard title="Critical Incidents" value={1} icon={AlertTriangle} />
        <StatCard title="Waiting on School" value={5} icon={Clock} />
        <StatCard title="Resolved This Month" value={48} icon={CheckCircle} trend={{ value: 12, isPositive: true }} />
      </div>

      <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
        <div className="border-b border-slate-200 px-4 py-3 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full rounded-md border-0 py-1.5 pl-10 pr-3 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
              placeholder="Search tickets, schools..."
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <select 
              className="block rounded-md border-0 py-1.5 pl-3 pr-8 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              value={filters.status || ''}
            >
              <option value="">All Statuses</option>
              <option value="OPEN">Open</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="WAITING_ON_SCHOOL">Waiting on School</option>
              <option value="RESOLVED">Resolved</option>
              <option value="CLOSED">Closed</option>
            </select>
            <select 
              className="block rounded-md border-0 py-1.5 pl-3 pr-8 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
              onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
              value={filters.priority || ''}
            >
              <option value="">All Priorities</option>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="CRITICAL">Critical</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-xs font-semibold text-slate-900 sm:pl-6">Issue</th>
                <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-slate-900">Priority</th>
                <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-slate-900">Category</th>
                <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-slate-900">Status</th>
                <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-slate-900 hidden sm:table-cell">Assigned To</th>
                <th scope="col" className="px-3 py-3.5 text-left text-xs font-semibold text-slate-900 hidden lg:table-cell">Last Response</th>
                <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-sm text-slate-500">Loading incidents...</td>
                </tr>
              ) : incidents?.data.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-sm text-slate-500">No incidents found.</td>
                </tr>
              ) : (
                incidents?.data.map((incident) => (
                  <tr key={incident.id} className="hover:bg-slate-50">
                    <td className="whitespace-nowrap py-4 pl-4 pr-3 sm:pl-6">
                      <div className="font-medium text-slate-900">{incident.title}</div>
                      <div className="text-sm text-slate-500">{incident.schoolName} ({incident.tenantCode})</div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm">
                      <IncidentPriorityBadge priority={incident.priority} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500">
                      {incident.category.replace(/_/g, ' ')}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm">
                      <IncidentStatusBadge status={incident.status} />
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500 hidden sm:table-cell">
                      {incident.assignedToName || 'Unassigned'}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-slate-500 hidden lg:table-cell">
                      {formatDate(incident.lastResponseAt)}
                    </td>
                    <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                      <div className="flex justify-end gap-2">
                        <button className="text-indigo-600 hover:text-indigo-900" onClick={() => setViewIncident(incident)}>View</button>
                        <button className="text-slate-600 hover:text-slate-900" onClick={() => setAssignIncident(incident)}>Assign</button>
                        {incident.status === 'OPEN' && (
                          <button 
                            className="text-amber-600 hover:text-amber-900"
                            onClick={() => handleUpdateStatus(incident.id, 'IN_PROGRESS')}
                          >
                            Start
                          </button>
                        )}
                        {incident.status === 'IN_PROGRESS' && (
                          <button 
                            className="text-emerald-600 hover:text-emerald-900"
                            onClick={() => handleUpdateStatus(incident.id, 'RESOLVED')}
                          >
                            Resolve
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
                    </table>
        </div>
      </div>
      <CreateIncidentModal 
        isOpen={showCreateModal} 
        onClose={() => setShowCreateModal(false)} 
        onSuccess={loadIncidents} 
      />
      <IncidentDetailModal 
        incident={viewIncident} 
        onClose={() => setViewIncident(null)} 
      />
      <AssignIncidentModal 
        incident={assignIncident} 
        onClose={() => setAssignIncident(null)} 
        onSuccess={loadIncidents} 
      />
    </div>
  );
}
