import React, { useEffect, useState } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { StatCard } from '../components/ui/StatCard';
import { TrendingUp, TrendingDown, DollarSign, Plus } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/superAdminFormatters';
import { superAdminService } from '../services/superAdminService';
import { FinanceRecord, PaginatedResult } from '../types/superAdmin.types';
import { DataTable } from '../components/ui/DataTable';

export function ExpenseIncomePage() {
  const [records, setRecords] = useState<PaginatedResult<FinanceRecord> | null>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<{ type: string; category: string; month?: string; search?: string }>({ type: '', category: '' });
  
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState<'REVENUE' | 'COST'>('REVENUE');
  const [form, setForm] = useState<{ title: string; category: string; amount: number; date: string; tenantName?: string; notes?: string }>({ title: '', category: 'SUBSCRIPTION', amount: 0, date: new Date().toISOString().split('T')[0] });

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await superAdminService.getFinanceRecords(filters, page, 10);
      setRecords(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [filters, page]);

  const handleSave = async () => {
    if (!form.title || !form.amount) return;
    try {
      await superAdminService.createFinanceRecord({
        type: modalType,
        title: form.title,
        category: form.category as any, tenantName: form.tenantName, notes: form.notes,
        amount: Number(form.amount),
        date: form.date,
      });
      setShowModal(false);
      setForm({ title: '', category: 'SUBSCRIPTION', amount: 0, date: new Date().toISOString().split('T')[0], tenantName: '', notes: '' });
      await loadData();
    } catch (e) {
      console.error(e);
    }
  };

  const columns = [
    { header: 'Date', accessor: (r: FinanceRecord) => formatDate(r.date) },
    { header: 'Type', accessor: (r: FinanceRecord) => (
      <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${
        r.type === 'REVENUE' ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20' : 'bg-red-50 text-red-700 ring-red-600/20'
      }`}>
        {r.type}
      </span>
    )},
    { header: 'Title', accessor: (r: FinanceRecord) => <span className="font-medium text-slate-900">{r.title}</span> },
    { header: 'Category', accessor: (r: FinanceRecord) => <span className="text-sm text-slate-500">{r.category.replace(/_/g, ' ')}</span> },
    { header: 'Tenant', accessor: (r: FinanceRecord) => <span className="text-sm text-slate-500">{r.tenantName || '-'}</span> },
    { header: 'Amount', accessor: (r: FinanceRecord) => <span className="font-semibold text-slate-900">{formatCurrency(r.amount)}</span> },
    { header: 'Actions', accessor: (r: FinanceRecord) => (
      <button 
        className="text-red-600 hover:text-red-900 text-sm font-medium"
        onClick={async () => {
          if (window.confirm('Are you sure you want to delete this record?')) {
            await superAdminService.deleteFinanceRecord(r.id);
            await loadData();
          }
        }}
      >
        Delete
      </button>
    )}
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Costing & Revenue"
        description="Track SaaS revenue, platform costs, and operating margin."
        action={
          <div className="flex gap-2">
            <button 
              onClick={() => { setModalType('COST'); setShowModal(true); setForm({ ...form, category: 'CLOUD_INFRA' }); }}
              className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50"
            >
              <Plus className="h-4 w-4" /> Add Cost
            </button>
            <button 
              onClick={() => { setModalType('REVENUE'); setShowModal(true); setForm({ ...form, category: 'SUBSCRIPTION' }); }}
              className="inline-flex items-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
            >
              <Plus className="h-4 w-4" /> Add Revenue
            </button>
          </div>
        }
      />
      
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Note: Summary is currently mock static. Backend will compute true totals based on filters. */}
        <StatCard
          title="Total Revenue"
          value={formatCurrency(450000)}
          icon={TrendingUp}
          description="SaaS Subscription Revenue"
        />
        <StatCard
          title="Total Costs"
          value={formatCurrency(85000)}
          icon={TrendingDown}
          description="Infrastructure & Operations"
        />
        <StatCard
          title="Net Balance"
          value={formatCurrency(365000)}
          icon={DollarSign}
          description="Profit before tax"
        />
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <input 
          type="month"
          className="block rounded-md border-0 py-2 pl-3 pr-3 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
          onChange={(e) => { setFilters({ ...filters, month: e.target.value }); setPage(1); }}
          value={filters.month || ''}
        />
        <select 
          className="block rounded-md border-0 py-2 pl-3 pr-8 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
          onChange={(e) => { setFilters({ ...filters, type: e.target.value }); setPage(1); }}
          value={filters.type}
        >
          <option value="">All Types</option>
          <option value="REVENUE">Revenue</option>
          <option value="COST">Cost</option>
        </select>
        <select 
          className="block rounded-md border-0 py-2 pl-3 pr-8 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
          onChange={(e) => { setFilters({ ...filters, category: e.target.value }); setPage(1); }}
          value={filters.category}
        >
          <option value="">All Categories</option>
          <option value="SUBSCRIPTION">Subscription</option>
                  <option value="SETUP_FEE">Setup Fee</option>
                  <option value="RENEWAL">Renewal</option>
                  <option value="HOSTING">Hosting</option>
                  <option value="CLOUD_INFRA">Cloud Infra</option>
                  <option value="SMS_WHATSAPP">SMS/WhatsApp</option>
                  <option value="PAYMENT_GATEWAY">Payment Gateway</option>
                  <option value="SUPPORT">Support</option>
                  <option value="DEVELOPMENT">Development</option>
                  <option value="TOOLS">Tools</option>
                  <option value="OTHER">Other</option>
        </select>
      </div>

      <DataTable
        data={records?.data || []}
        columns={columns}
        keyExtractor={(item) => item.id}
        page={page}
        totalPages={records?.totalPages || 1}
        onPageChange={setPage}
        pageSize={10}
        onPageSizeChange={() => {}}
        totalItems={records?.total || 0}
      />

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-xl bg-white shadow-xl p-6 space-y-4">
            <h3 className="text-lg font-semibold text-slate-900">
              Add {modalType === 'REVENUE' ? 'Revenue' : 'Cost'}
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
                <input 
                  type="text" 
                  value={form.title} 
                  onChange={e => setForm({...form, title: e.target.value})}
                  className="block w-full rounded-md border-0 py-2 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Amount</label>
                <input 
                  type="number" 
                  value={form.amount} 
                  onChange={e => setForm({...form, amount: Number(e.target.value)})}
                  className="block w-full rounded-md border-0 py-2 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                <select 
                  value={form.category} 
                  onChange={e => setForm({...form, category: e.target.value})}
                  className="block w-full rounded-md border-0 py-2 pl-3 pr-10 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
                >
                  <option value="SUBSCRIPTION">Subscription</option>
                  <option value="SETUP_FEE">Setup Fee</option>
                  <option value="RENEWAL">Renewal</option>
                  <option value="HOSTING">Hosting</option>
                  <option value="CLOUD_INFRA">Cloud Infra</option>
                  <option value="SMS_WHATSAPP">SMS/WhatsApp</option>
                  <option value="PAYMENT_GATEWAY">Payment Gateway</option>
                  <option value="SUPPORT">Support</option>
                  <option value="DEVELOPMENT">Development</option>
                  <option value="TOOLS">Tools</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                <input 
                  type="date" 
                  value={form.date} 
                  onChange={e => setForm({...form, date: e.target.value})}
                  className="block w-full rounded-md border-0 py-2 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6" 
                />
              </div>
            
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tenant (Optional)</label>
                <input 
                  type="text" 
                  value={form.tenantName || ''} 
                  onChange={e => setForm({...form, tenantName: e.target.value})}
                  placeholder="e.g. Global Public School"
                  className="block w-full rounded-md border-0 py-2 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Notes (Optional)</label>
                <input 
                  type="text" 
                  value={form.notes || ''} 
                  onChange={e => setForm({...form, notes: e.target.value})}
                  className="block w-full rounded-md border-0 py-2 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6" 
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4">
              <button 
                onClick={() => setShowModal(false)}
                className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                disabled={!form.title || !form.amount}
                className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 disabled:opacity-50"
              >
                Save {modalType === 'REVENUE' ? 'Revenue' : 'Cost'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
