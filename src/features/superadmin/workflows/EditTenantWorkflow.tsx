import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { superAdminService } from '../services/superAdminService';
import { SchoolTenant, UpdateTenantRequest } from '../types/superAdmin.types';

export function EditTenantWorkflow() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [tenant, setTenant] = useState<SchoolTenant | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  
  const [form, setForm] = useState<UpdateTenantRequest>({});

  useEffect(() => {
    const fetchTenant = async () => {
      if (!id) return;
      try {
        const data = await superAdminService.getTenantById(id);
        setTenant(data);
        setForm({
          schoolName: data.schoolName,
          city: data.city,
          state: data.state,
          pincode: data.pincode,
          board: data.board,
          medium: data.medium,
          udiseOrRegistrationNumber: data.udiseOrRegistrationNumber,
          primaryAdminName: data.primaryAdminName,
          primaryAdminEmail: data.primaryAdminEmail,
          primaryAdminMobile: data.primaryAdminMobile,
          status: data.status,
          tenantCode: data.tenantCode,
          slug: data.slug,
          loginCodeEnabled: data.loginCodeEnabled,
          officialLoginUrl: data.officialLoginUrl,
          quickLoginUrl: data.quickLoginUrl,
          brandName: data.brandName,
          selectedThemeId: data.selectedThemeId,
          brandingStatus: data.brandingStatus,
          planName: data.planName,
          billingCycle: data.billingCycle,
          monthlyFee: data.monthlyFee,
          studentLimit: data.studentLimit,
          staffLimit: data.staffLimit,
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchTenant();
  }, [id]);

  const handleSave = async () => {
    if (!id) return;
    setSaving(true);
    try {
      await superAdminService.updateTenant(id, form);
      navigate(`/tenants/${id}`);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  if (loading || !tenant) return <div>Loading...</div>;

  const inputClass = "block w-full rounded-md border-0 py-2 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6";

  return (
    <div className="space-y-6 max-w-4xl">
      <PageHeader 
        title={`Edit ${tenant.schoolName}`}
        description="Update tenant details and configuration."
        action={
          <div className="flex gap-3">
            <button 
              onClick={() => navigate(`/tenants/${id}`)}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50"
            >
              Cancel
            </button>
            <button 
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        }
      />

      <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-4">
          <h3 className="text-base font-semibold text-slate-900">School Details</h3>
        </div>
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700">School Name</label>
            <input type="text" value={form.schoolName || ''} onChange={e => setForm({...form, schoolName: e.target.value})} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">City</label>
            <input type="text" value={form.city || ''} onChange={e => setForm({...form, city: e.target.value})} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">State</label>
            <input type="text" value={form.state || ''} onChange={e => setForm({...form, state: e.target.value})} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">School Board</label>
            <select value={form.board || ''} onChange={e => setForm({...form, board: e.target.value})} className={inputClass}>
              <option value="CBSE">CBSE</option>
              <option value="ICSE">ICSE</option>
              <option value="State Board">State Board</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Medium</label>
            <select value={form.medium || ''} onChange={e => setForm({...form, medium: e.target.value})} className={inputClass}>
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Registration / UDISE</label>
            <input type="text" value={form.udiseOrRegistrationNumber || ''} onChange={e => setForm({...form, udiseOrRegistrationNumber: e.target.value})} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Status</label>
            <select value={form.status || ''} onChange={e => setForm({...form, status: e.target.value as any})} className={inputClass}>
              <option value="ACTIVE">Active</option>
              <option value="TRIAL">Trial</option>
              <option value="PENDING">Pending</option>
              <option value="SUSPENDED">Suspended</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-4">
          <h3 className="text-base font-semibold text-slate-900">Director / Primary Contact</h3>
        </div>
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700">Name</label>
            <input type="text" value={form.primaryAdminName || ''} onChange={e => setForm({...form, primaryAdminName: e.target.value})} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Email</label>
            <input type="email" value={form.primaryAdminEmail || ''} onChange={e => setForm({...form, primaryAdminEmail: e.target.value})} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Mobile</label>
            <input type="tel" value={form.primaryAdminMobile || ''} onChange={e => setForm({...form, primaryAdminMobile: e.target.value})} className={inputClass} />
          </div>
        </div>
      </div>

      <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-4">
          <h3 className="text-base font-semibold text-slate-900">Login Setup</h3>
        </div>
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="flex items-center space-x-3">
              <input type="checkbox" checked={form.loginCodeEnabled || false} onChange={e => setForm({...form, loginCodeEnabled: e.target.checked})} className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600" />
              <span className="text-sm font-medium text-slate-900">Enable Code-based Login (Login Mode)</span>
            </label>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700">Quick Login Slug (Optional)</label>
            <input type="text" value={form.slug || ''} onChange={e => setForm({...form, slug: e.target.value})} className={inputClass} placeholder="e.g. gps-mumbai" />
            <p className="mt-1 text-xs text-slate-500">This quick link always opens on the official AviralVidhya domain.</p>
          </div>
        </div>
      </div>

      <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-4 flex justify-between items-center">
          <h3 className="text-base font-semibold text-slate-900">Branding</h3>
          {id && (
            <button 
              type="button"
              onClick={() => navigate(`/tenants/${id}/branding`)}
              className="text-sm font-medium text-indigo-600 hover:text-indigo-900"
            >
              Manage Branding Theme
            </button>
          )}
        </div>
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Brand Name</label>
            <input type="text" value={form.brandName || ''} onChange={e => setForm({...form, brandName: e.target.value})} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Branding Status</label>
            <select value={form.brandingStatus || ''} onChange={e => setForm({...form, brandingStatus: e.target.value as any})} className={inputClass}>
              <option value="NOT_STARTED">Not Started</option>
              <option value="PARTIAL">Partial</option>
              <option value="COMPLETE">Complete</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-4">
          <h3 className="text-base font-semibold text-slate-900">Plan & Subscription</h3>
        </div>
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">Plan Name</label>
            <select value={form.planName || ''} onChange={e => setForm({...form, planName: e.target.value})} className={inputClass}>
              <option value="Basic">Basic</option>
              <option value="Pro">Pro</option>
              <option value="Enterprise">Enterprise</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Billing Cycle</label>
            <select value={form.billingCycle || ''} onChange={e => setForm({...form, billingCycle: e.target.value as any})} className={inputClass}>
              <option value="MONTHLY">Monthly</option>
              <option value="QUARTERLY">Quarterly</option>
              <option value="YEARLY">Yearly</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Monthly Fee</label>
            <input type="number" value={form.monthlyFee || 0} onChange={e => setForm({...form, monthlyFee: Number(e.target.value)})} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Student Limit</label>
            <input type="number" value={form.studentLimit || 0} onChange={e => setForm({...form, studentLimit: Number(e.target.value)})} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">Staff Limit</label>
            <input type="number" value={form.staffLimit || 0} onChange={e => setForm({...form, staffLimit: Number(e.target.value)})} className={inputClass} />
          </div>
        </div>
      </div>
    </div>
  );
}
