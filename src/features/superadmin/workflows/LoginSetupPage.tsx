import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { superAdminService } from '../services/superAdminService';
import { SchoolTenant } from '../types/superAdmin.types';
import { Check, Copy, ExternalLink, ShieldAlert } from 'lucide-react';

export function LoginSetupPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [tenant, setTenant] = useState<SchoolTenant | null>(null);
  const [loading, setLoading] = useState(true);
  
  const [loginMode, setLoginMode] = useState<'SCHOOL_CODE' | 'SCHOOL_QUICK_LINK'>('SCHOOL_CODE');
  const [loginCodeEnabled, setLoginCodeEnabled] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      try {
        const data = await superAdminService.getTenantById(id);
        setTenant(data);
        if (data) {
          setLoginMode(data.loginMode);
          setLoginCodeEnabled(data.loginCodeEnabled);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleSave = async () => {
    if (!id) return;
    setIsSaving(true);
    try {
      await superAdminService.updateTenantLoginSetup(id, {
        loginMode,
        loginCodeEnabled,
      });
      navigate(`/tenants/${id}`);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // would show a toast here in a real app
  };

  if (loading || !tenant) return <div>Loading...</div>;

  const officialUrl = `https://app.aviralvidhya.com/login?schoolCode=${tenant.tenantCode}`;
  const quickUrl = `https://app.aviralvidhya.com/s/${tenant.slug}`;

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Login Setup & Access"
        description={`Manage how users access the platform for ${tenant.schoolName}.`}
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
              disabled={isSaving}
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-500 disabled:opacity-50"
            >
              <Check className="-ml-0.5 mr-1.5 h-4 w-4" />
              {isSaving ? 'Saving...' : 'Save Configuration'}
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl p-6">
            <h3 className="text-base font-semibold text-slate-900 mb-6">Login Mode Strategy</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex items-center h-6">
                  <input
                    id="mode-code"
                    name="loginMode"
                    type="radio"
                    checked={loginMode === 'SCHOOL_CODE'}
                    onChange={() => setLoginMode('SCHOOL_CODE')}
                    className="h-4 w-4 border-slate-300 text-indigo-600 focus:ring-indigo-600"
                  />
                </div>
                <div>
                  <label htmlFor="mode-code" className="font-medium text-slate-900 block">Require School Code</label>
                  <p className="text-sm text-slate-500 mt-1">Users visit the generic login page and must manually enter their school code.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex items-center h-6">
                  <input
                    id="mode-quick"
                    name="loginMode"
                    type="radio"
                    checked={loginMode === 'SCHOOL_QUICK_LINK'}
                    onChange={() => setLoginMode('SCHOOL_QUICK_LINK')}
                    className="h-4 w-4 border-slate-300 text-indigo-600 focus:ring-indigo-600"
                  />
                </div>
                <div>
                  <label htmlFor="mode-quick" className="font-medium text-slate-900 block">Quick Link / Direct URL</label>
                  <p className="text-sm text-slate-500 mt-1">Users use a dedicated URL that pre-fills the school context and branding.</p>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="font-medium text-slate-900 block">Enable Login Code</label>
                    <p className="text-sm text-slate-500">Allow users to log in using a 6-digit PIN instead of full password.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLoginCodeEnabled(!loginCodeEnabled)}
                    className={`${
                      loginCodeEnabled ? 'bg-indigo-600' : 'bg-slate-200'
                    } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2`}
                  >
                    <span
                      className={`${
                        loginCodeEnabled ? 'translate-x-5' : 'translate-x-0'
                      } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
            <div className="border-b border-slate-200 px-6 py-4">
              <h3 className="text-base font-semibold text-slate-900">Access URLs</h3>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Official Login URL</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={officialUrl}
                    className="block w-full rounded-md border-0 py-2 px-3 text-slate-600 bg-slate-50 ring-1 ring-inset ring-slate-300 sm:text-sm sm:leading-6"
                  />
                  <button
                    onClick={() => copyToClipboard(officialUrl)}
                    className="p-2 text-slate-400 hover:text-indigo-600"
                    title="Copy to clipboard"
                  >
                    <Copy className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Quick Login URL</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={quickUrl}
                    className="block w-full rounded-md border-0 py-2 px-3 text-slate-600 bg-slate-50 ring-1 ring-inset ring-slate-300 sm:text-sm sm:leading-6"
                  />
                  <button
                    onClick={() => copyToClipboard(quickUrl)}
                    className="p-2 text-slate-400 hover:text-indigo-600"
                    title="Copy to clipboard"
                  >
                    <Copy className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200">
                <label className="block text-sm font-medium text-slate-700 mb-2">Website Button Link (HTML)</label>
                <div className="relative">
                  <textarea
                    readOnly
                    rows={3}
                    className="block w-full rounded-md border-0 py-2 px-3 text-slate-600 bg-slate-50 ring-1 ring-inset ring-slate-300 font-mono text-xs sm:leading-6"
                    value={`<a href="${loginMode === 'SCHOOL_QUICK_LINK' ? quickUrl : officialUrl}" target="_blank" rel="noopener">Login to ERP</a>`}
                  />
                  <button
                    onClick={() => copyToClipboard(`<a href="${loginMode === 'SCHOOL_QUICK_LINK' ? quickUrl : officialUrl}" target="_blank" rel="noopener">Login to ERP</a>`)}
                    className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-indigo-600 bg-white rounded shadow-sm border border-slate-200"
                    title="Copy HTML"
                  >
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
