import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronRight } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { superAdminService } from '../services/superAdminService';
import { CreateTenantRequest, SchoolTheme } from '../types/superAdmin.types';
import { themePresets } from '../utils/themePresets';
import { ThemeSwatch } from '../components/branding/ThemeSwatch';
import { LoginPreviewCard } from '../components/branding/LoginPreviewCard';
import { clsx } from 'clsx';

const steps = [
  { id: 'setup', name: 'School Setup' },
  { id: 'branding', name: 'Branding & Theme' },
  { id: 'plan', name: 'Plan & Review' },
];

export function TenantOnboardingWizard() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [themeCategory, setThemeCategory] = useState<SchoolTheme['category']>('Classic');

  const [formData, setFormData] = useState<Partial<CreateTenantRequest>>({
    schoolName: '',
    tenantCode: '',
    slug: '',
    city: '',
    state: '',
    pincode: '',
    board: 'CBSE',
    medium: 'English',
    udiseOrRegistrationNumber: '',
    primaryAdminName: '', // Mapped from directorName
    primaryAdminEmail: '', // Mapped from directorEmail
    primaryAdminMobile: '', // Mapped from directorMobile
    loginMode: 'SCHOOL_CODE',
    loginCodeEnabled: true,
    brandingStatus: 'NOT_STARTED',
    planName: 'Premium',
    billingCycle: 'YEARLY',
    monthlyFee: 5000,
    studentLimit: 1000,
    staffLimit: 100,
    status: 'ACTIVE',
    selectedThemeId: themePresets[0].id,
  });

  const [useDirectorAsAdmin, setUseDirectorAsAdmin] = useState(true);

  const updateForm = (updates: Partial<CreateTenantRequest>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  useEffect(() => {
    if (formData.schoolName || formData.tenantCode) {
       const source = formData.tenantCode ? formData.tenantCode : formData.schoolName;
       if (source && !formData.slug) {
         setFormData(prev => ({
           ...prev,
           slug: source.toLowerCase().replace(/[^a-z0-9-]/g, '').substring(0, 30)
         }));
       }
    }
  }, [formData.schoolName, formData.tenantCode]);

  const validateStep1 = () => {
    const required = [
      formData.schoolName,
      formData.tenantCode,
      formData.city,
      formData.state,
      formData.board,
      formData.primaryAdminName,
      formData.primaryAdminEmail,
      formData.primaryAdminMobile,
    ];
    return required.every(field => field && String(field).trim() !== '');
  };

  const nextStep = () => {
    setError('');
    if (currentStep === 0 && !validateStep1()) {
      setError('Please fill all required fields before proceeding.');
      return;
    }
    if (currentStep < steps.length - 1) {
      setCurrentStep((c) => c + 1);
    }
  };

  const prevStep = () => {
    setError('');
    if (currentStep > 0) {
      setCurrentStep((c) => c - 1);
    }
  };

  const handleCreate = async () => {
    setIsSubmitting(true);
    setError('');
    try {
      const finalData = { ...formData };
      if (!finalData.brandName) {
        finalData.brandName = finalData.schoolName;
      }
      if (!finalData.selectedThemeId) {
        throw new Error('Please select a theme before creating.');
      }
      await superAdminService.createTenant(finalData as CreateTenantRequest);
      navigate('/tenants');
    } catch (err: any) {
      setError(err.message || 'Failed to create tenant');
      setIsSubmitting(false);
    }
  };

  const inputClass = "mt-1 block h-10 w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm px-3 py-2 border";

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="space-y-6 lg:col-span-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="text-base font-semibold text-slate-900 mb-4">School & Director Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-slate-700">School Name *</label>
                      <input type="text" value={formData.schoolName} onChange={(e) => updateForm({ schoolName: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Tenant Code *</label>
                      <input type="text" value={formData.tenantCode} onChange={(e) => updateForm({ tenantCode: e.target.value })} className={inputClass} placeholder="e.g. GPS001" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">UDISE Code (Optional)</label>
                      <input type="text" value={formData.udiseOrRegistrationNumber} onChange={(e) => updateForm({ udiseOrRegistrationNumber: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Registration Number (Optional)</label>
                      <input type="text" value={(formData as any).registrationNumber || ''} onChange={(e) => updateForm({ registrationNumber: e.target.value } as any)} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Pincode (Optional)</label>
                      <input type="text" value={formData.pincode} onChange={(e) => updateForm({ pincode: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">City *</label>
                      <input type="text" value={formData.city} onChange={(e) => updateForm({ city: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">State *</label>
                      <input type="text" value={formData.state} onChange={(e) => updateForm({ state: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">School Board *</label>
                      <select value={formData.board} onChange={(e) => updateForm({ board: e.target.value })} className={inputClass}>
                        <option value="CBSE">CBSE</option>
                        <option value="ICSE">ICSE</option>
                        <option value="State Board">State Board</option>
                        <option value="Cambridge">Cambridge</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Medium (Optional)</label>
                      <select value={formData.medium} onChange={(e) => updateForm({ medium: e.target.value })} className={inputClass}>
                        <option value="English">English</option>
                        <option value="Hindi">Hindi</option>
                        <option value="Marathi">Marathi</option>
                        <option value="Mixed">Mixed</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2 pt-4 mt-2 border-t border-slate-100">
                      <h4 className="text-sm font-medium text-slate-900 mb-3">Director / Primary Contact</h4>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-slate-700">Director Name *</label>
                      <input type="text" value={formData.primaryAdminName} onChange={(e) => updateForm({ primaryAdminName: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Director Email *</label>
                      <input type="email" value={formData.primaryAdminEmail} onChange={(e) => updateForm({ primaryAdminEmail: e.target.value })} className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Director Mobile *</label>
                      <input type="text" value={formData.primaryAdminMobile} onChange={(e) => updateForm({ primaryAdminMobile: e.target.value })} className={inputClass} />
                    </div>
                    <div className="sm:col-span-2 flex items-center mt-2">
                      <input type="checkbox" id="useDirector" checked={useDirectorAsAdmin} onChange={(e) => setUseDirectorAsAdmin(e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600" />
                      <label htmlFor="useDirector" className="ml-2 block text-sm text-slate-700">
                        Use Director as first school admin login
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6 lg:col-span-1">
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="text-base font-semibold text-slate-900 mb-4">Login Access</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Quick Login Slug (Optional)</label>
                      <input
                        type="text"
                        value={formData.slug}
                        onChange={(e) => updateForm({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') })}
                        className={inputClass}
                        placeholder="e.g. gps"
                      />
                      <p className="mt-1 text-xs text-slate-500">Optional shortcut on AviralVidhya domain. If empty, it will be generated from school name or tenant code.</p>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
                      <p className="text-xs font-medium text-slate-900 mb-1">Official Login URL</p>
                      <code className="text-xs text-indigo-600 block bg-white border border-slate-200 p-2 rounded">https://app.aviralvidhya.com/login</code>
                      <p className="text-xs text-slate-500 mt-1">Tenant code required at login.</p>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
                      <p className="text-xs font-medium text-slate-900 mb-1">Quick Login URL</p>
                      <code className="text-xs text-indigo-600 block bg-white border border-slate-200 p-2 rounded">https://app.aviralvidhya.com/s/{formData.slug || '{slug}'}</code>
                      <p className="text-xs text-slate-500 mt-1">Direct link skips code entry. This quick link always opens on the official AviralVidhya domain.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {error && (
              <div className="rounded-md bg-red-50 p-4 border border-red-200 text-sm text-red-600">
                {error}
              </div>
            )}
          </div>
        );
      case 1:
        const currentTheme = themePresets.find(t => t.id === formData.selectedThemeId) || themePresets[0];
        const filteredThemes = themePresets.filter(t => t.category === themeCategory);
        const categories: SchoolTheme['category'][] = ['Classic', 'Modern', 'Premium', 'Indian', 'Minimal', 'Vibrant', 'Soft', 'Professional'];

        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-base font-semibold text-slate-900 mb-4">Brand Identity</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Brand Display Name</label>
                    <input
                      type="text"
                      value={formData.brandName || ''}
                      onChange={(e) => updateForm({ brandName: e.target.value })}
                      className={inputClass}
                      placeholder={formData.schoolName || 'School Name'}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Logo Upload</label>
                    <div className="mt-1 flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                        {formData.brandName?.charAt(0) || formData.schoolName?.charAt(0) || '?'}
                      </div>
                      <button type="button" className="px-3 py-1.5 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-50 bg-white">
                        Choose File
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-base font-semibold text-slate-900 mb-4">Theme Selection</h3>
                <div className="mb-4">
                  <select
                    value={themeCategory}
                    onChange={(e) => setThemeCategory(e.target.value as SchoolTheme['category'])}
                    className="block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-slate-900 ring-1 ring-inset ring-slate-300 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat} Themes</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-4 md:grid-cols-6 gap-2 max-h-48 overflow-y-auto p-1">
                  {filteredThemes.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => updateForm({ selectedThemeId: theme.id, brandingStatus: 'PARTIAL' })}
                      className={clsx(
                        "relative flex flex-col items-center justify-center p-2 rounded-lg border text-xs",
                        formData.selectedThemeId === theme.id ? "border-indigo-600 ring-1 ring-indigo-600 bg-indigo-50" : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                      )}
                    >
                      <span className="w-6 h-6 rounded-full shadow-sm mb-1" style={{ backgroundColor: theme.primary }}></span>
                      <span className="text-slate-600 truncate w-full text-center">{theme.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-4">Login Preview</h3>
              <LoginPreviewCard
                theme={currentTheme}
                schoolName={formData.schoolName || 'Your School'}
                brandName={formData.brandName}
                logoUrl={formData.logoUrl}
              />
            </div>
          </div>
        );
      case 2:
        const finalTheme = themePresets.find(t => t.id === formData.selectedThemeId) || themePresets[0];
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
                <h3 className="text-base font-semibold text-slate-900 border-b border-slate-200 pb-2">Plan & Limits</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Plan Name</label>
                    <input type="text" value={formData.planName} onChange={(e) => updateForm({ planName: e.target.value })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Billing Cycle</label>
                    <select value={formData.billingCycle} onChange={(e) => updateForm({ billingCycle: e.target.value as any })} className={inputClass}>
                      <option value="MONTHLY">Monthly</option>
                      <option value="YEARLY">Yearly</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Fee (INR)</label>
                    <input type="number" value={formData.monthlyFee} onChange={(e) => updateForm({ monthlyFee: Number(e.target.value) })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Student Limit</label>
                    <input type="number" value={formData.studentLimit} onChange={(e) => updateForm({ studentLimit: Number(e.target.value) })} className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Staff Limit</label>
                    <input type="number" value={formData.staffLimit} onChange={(e) => updateForm({ staffLimit: Number(e.target.value) })} className={inputClass} />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-4 text-sm">
                <h3 className="text-base font-semibold text-slate-900 border-b border-slate-200 pb-2">Review Summary</h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-4">
                  <div><dt className="text-slate-500">School Name</dt><dd className="font-medium text-slate-900">{formData.schoolName}</dd></div>
                  <div><dt className="text-slate-500">Tenant Code</dt><dd className="font-medium text-slate-900">{formData.tenantCode}</dd></div>
                  <div><dt className="text-slate-500">Director Email</dt><dd className="font-medium text-slate-900">{formData.primaryAdminEmail}</dd></div>
                  <div><dt className="text-slate-500">First Admin</dt><dd className="font-medium text-slate-900">{useDirectorAsAdmin ? 'Director' : 'To be created later'}</dd></div>
                  <div className="sm:col-span-2"><dt className="text-slate-500">Quick Login URL</dt><dd className="font-medium text-slate-900">https://app.aviralvidhya.com/s/{formData.slug}</dd></div>
                  <div className="sm:col-span-2 flex items-center gap-2"><dt className="text-slate-500">Theme:</dt><dd className="font-medium text-slate-900 flex items-center gap-2"><span className="w-4 h-4 rounded-full border border-slate-300" style={{ backgroundColor: finalTheme.primary }}></span>{finalTheme.name}</dd></div>
                </dl>
              </div>
            </div>
            {error && (
              <div className="rounded-md bg-red-50 p-4 border border-red-200 text-sm text-red-600">
                {error}
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 w-full max-w-[1280px]">
      <PageHeader 
        title="Onboard New School" 
        description="Create a new tenant workspace for a school."
      />

      <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden">
        <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 sm:px-6">
          <nav aria-label="Progress">
            <ol role="list" className="flex items-center space-x-2 sm:space-x-4 overflow-x-auto">
              {steps.map((step, index) => (
                <li key={step.id} className="flex items-center">
                  <span className={clsx("text-sm font-medium", index <= currentStep ? 'text-indigo-600' : 'text-slate-500')}>
                    {step.name}
                  </span>
                  {index !== steps.length - 1 && (
                    <ChevronRight className="ml-2 sm:ml-4 h-4 w-4 text-slate-300" aria-hidden="true" />
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <div className="p-4 sm:p-6 bg-slate-50/50">
          {renderStep()}
        </div>

        <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 sm:px-6 flex items-center justify-end gap-3 sticky bottom-0 z-10">
          <button
            type="button"
            onClick={() => navigate('/tenants')}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50"
          >
            Cancel
          </button>
          {currentStep > 0 && (
            <button
              type="button"
              onClick={prevStep}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50"
            >
              Previous
            </button>
          )}
          {currentStep < steps.length - 1 ? (
            <button
              type="button"
              onClick={nextStep}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-500"
            >
              Next
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCreate}
              disabled={isSubmitting}
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-500 disabled:opacity-50"
            >
              {isSubmitting ? 'Creating...' : 'Create Tenant'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
