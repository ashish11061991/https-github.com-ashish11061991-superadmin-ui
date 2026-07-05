import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { superAdminService } from '../services/superAdminService';
import { SchoolTenant, SchoolTheme } from '../types/superAdmin.types';
import { ThemeSwatch } from '../components/branding/ThemeSwatch';
import { LoginPreviewCard } from '../components/branding/LoginPreviewCard';
import { Check, Upload } from 'lucide-react';

export function BrandingThemeCenterPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [tenant, setTenant] = useState<SchoolTenant | null>(null);
  const [themes, setThemes] = useState<SchoolTheme[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Local state for edits
  const [selectedThemeId, setSelectedThemeId] = useState<string>('');
  const [brandName, setBrandName] = useState<string>('');
  const [logoUrl, setLogoUrl] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      try {
        const [tenantData, themesData] = await Promise.all([
          superAdminService.getTenantById(id),
          superAdminService.getThemes()
        ]);
        setTenant(tenantData);
        setThemes(themesData);
        
        if (tenantData) {
          setSelectedThemeId(tenantData.selectedThemeId || themesData[0].id);
          setBrandName(tenantData.brandName || '');
          setLogoUrl(tenantData.logoUrl || '');
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const categories = useMemo(() => {
    const cats = new Set(themes.map(t => t.category));
    return ['All', ...Array.from(cats)];
  }, [themes]);

  const filteredThemes = useMemo(() => {
    if (activeCategory === 'All') return themes;
    return themes.filter(t => t.category === activeCategory);
  }, [themes, activeCategory]);

  const selectedTheme = themes.find(t => t.id === selectedThemeId) || themes[0];

  const handleSave = async () => {
    if (!id) return;
    setIsSaving(true);
    try {
      await superAdminService.updateTenantBranding(id, {
        selectedThemeId,
        brandName,
        logoUrl,
        brandingStatus: 'COMPLETE'
      });
      navigate(`/tenants/${id}`);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  if (loading || !tenant) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Branding & Theme Center"
        description={`Customize the login experience and platform theme for ${tenant.schoolName}.`}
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
              {isSaving ? 'Saving...' : 'Save Branding'}
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl p-6">
            <h3 className="text-base font-semibold text-slate-900 mb-4">Identity & Logo</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Display Brand Name</label>
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder={tenant.schoolName}
                  className="block w-full rounded-md border-0 py-2 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                />
                <p className="mt-1 text-xs text-slate-500">Overrides the school name on the login screen.</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">School Logo URL</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={logoUrl}
                    onChange={(e) => setLogoUrl(e.target.value)}
                    placeholder="https://..."
                    className="block w-full rounded-md border-0 py-2 px-3 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                  />
                  <button className="px-3 py-2 bg-slate-100 text-slate-700 rounded-md border border-slate-300 hover:bg-slate-200 flex-shrink-0">
                    <Upload className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white shadow-sm ring-1 ring-slate-200 rounded-xl overflow-hidden flex flex-col h-[500px]">
            <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-900">Theme Presets</h3>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap ${
                      activeCategory === cat ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {filteredThemes.map(theme => (
                  <ThemeSwatch
                    key={theme.id}
                    theme={theme}
                    selected={selectedThemeId === theme.id}
                    onClick={() => setSelectedThemeId(theme.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="sticky top-8 space-y-4">
            <h3 className="text-base font-semibold text-slate-900">Live Login Preview</h3>
            {selectedTheme && (
              <LoginPreviewCard
                theme={selectedTheme}
                schoolName={tenant.schoolName}
                brandName={brandName}
                logoUrl={logoUrl}
              />
            )}
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
              <h4 className="text-sm font-medium text-blue-800 mb-1">Preview Note</h4>
              <p className="text-xs text-blue-700">
                This shows exactly how the school's login screen will appear to parents and staff on their devices.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
