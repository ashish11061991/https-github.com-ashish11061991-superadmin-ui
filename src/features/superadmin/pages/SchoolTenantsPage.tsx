import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Filter } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { DataTable } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { superAdminService } from '../services/superAdminService';
import { SchoolTenant, TenantSearchFilters } from '../types/superAdmin.types';
import { formatCurrency, formatDate } from '../utils/superAdminFormatters';

export function SchoolTenantsPage() {
  const [data, setData] = useState<SchoolTenant[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState<TenantSearchFilters>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const result = await superAdminService.getTenants(filters, page, pageSize);
        setData(result.data);
        setTotal(result.total);
        setTotalPages(result.totalPages);
      } catch (error) {
        console.error('Failed to fetch tenants', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [filters, page, pageSize]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, search: e.target.value });
    setPage(1);
  };

  const columns = [
    {
      header: 'School',
      accessor: (tenant: SchoolTenant) => (
        <div>
          <div className="font-medium text-slate-900">{tenant.schoolName}</div>
          <div className="text-slate-500 text-xs mt-0.5">{tenant.tenantCode} · {tenant.slug}</div>
        </div>
      )
    },
    {
      header: 'Location',
      accessor: (tenant: SchoolTenant) => `${tenant.city}, ${tenant.state}`
    },
    {
      header: 'Status',
      accessor: (tenant: SchoolTenant) => <StatusBadge status={tenant.status} />
    },
    {
      header: 'Plan',
      accessor: (tenant: SchoolTenant) => (
        <span className="inline-flex items-center rounded-md bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-600/20">
          {tenant.planName}
        </span>
      )
    },
    {
      header: 'Students / Staff',
      accessor: (tenant: SchoolTenant) => <span className="text-sm text-slate-500">{tenant.studentCount} / {tenant.staffCount}</span>
    },
    {
      header: 'Monthly Fee',
      accessor: (tenant: SchoolTenant) => <span className="text-sm font-medium text-slate-900">{formatCurrency(tenant.monthlyFee)}</span>
    },
    {
      header: 'Actions',
      accessor: (tenant: SchoolTenant) => (
        <div className="flex items-center gap-2">
          <Link to={`/tenants/${tenant.id}`} className="text-indigo-600 hover:text-indigo-900 text-sm font-medium">
            View
          </Link>
          <span className="text-slate-300">|</span>
          <Link to={`/tenants/${tenant.id}/edit`} className="text-slate-600 hover:text-slate-900 text-sm font-medium">
            Edit
          </Link>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="School Tenants" 
        description="Manage all school accounts, subscriptions, and platform access."
        action={
          <Link
            to="/onboarding"
            className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            <Plus className="-ml-0.5 mr-1.5 h-5 w-5" aria-hidden="true" />
            Add School Tenant
          </Link>
        }
      />

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-5 w-5 text-slate-400" aria-hidden="true" />
          </div>
          <input
            type="text"
            className="block w-full rounded-md border-0 py-2 pl-10 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            placeholder="Search by school name or code..."
            onChange={handleSearch}
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <select 
            className="block rounded-md border-0 py-2 pl-3 pr-8 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            onChange={(e) => { setFilters({ ...filters, status: e.target.value as any }); setPage(1); }}
            value={filters.status || ''}
          >
            <option value="">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="TRIAL">Trial</option>
            <option value="PENDING">Pending</option>
            <option value="SUSPENDED">Suspended</option>
          </select>
          <select 
            className="block rounded-md border-0 py-2 pl-3 pr-8 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            onChange={(e) => { setFilters({ ...filters, board: e.target.value }); setPage(1); }}
            value={filters.board || ''}
          >
            <option value="">All Boards</option>
            <option value="CBSE">CBSE</option>
            <option value="ICSE">ICSE</option>
            <option value="State Board">State Board</option>
          </select>
          <select 
            className="block rounded-md border-0 py-2 pl-3 pr-8 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            onChange={(e) => { setFilters({ ...filters, brandingStatus: e.target.value as any }); setPage(1); }}
            value={filters.brandingStatus || ''}
          >
            <option value="">All Branding</option>
            <option value="NOT_STARTED">Not Started</option>
            <option value="PARTIAL">Partial</option>
            <option value="COMPLETE">Complete</option>
          </select>
        </div>
      </div>

      <DataTable
        data={data}
        columns={columns}
        keyExtractor={(item) => item.id}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
        totalItems={total}
      />
    </div>
  );
}
