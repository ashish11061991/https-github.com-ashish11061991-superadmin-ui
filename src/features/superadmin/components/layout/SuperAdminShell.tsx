import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SuperAdminSidebar } from './SuperAdminSidebar';
import { SuperAdminHeader } from './SuperAdminHeader';
import { DashboardPage } from '../../pages/DashboardPage';
import { SchoolTenantsPage } from '../../pages/SchoolTenantsPage';
import { TenantOnboardingWizard } from '../../workflows/TenantOnboardingWizard';
import { TenantDetailsPage } from '../../workflows/TenantDetailsPage';
import { EditTenantWorkflow } from '../../workflows/EditTenantWorkflow';
import { BrandingThemeCenterPage } from '../../workflows/BrandingThemeCenterPage';
import { LoginSetupPage } from '../../workflows/LoginSetupPage';
import { BillingPage } from '../../pages/BillingPage';
import { ExpenseIncomePage } from '../../pages/ExpenseIncomePage';
import { PlatformTasksPage } from '../../pages/PlatformTasksPage';
import { UsagePage } from '../../pages/UsagePage';
import { IncidentsPage } from '../../pages/IncidentsPage';
import { MyProfilePage } from '../../workflows/MyProfilePage';
import { TeamAccessPage } from '../../pages/TeamAccessPage';
import { ActivityLogPage } from '../../pages/ActivityLogPage';

interface SuperAdminShellProps {
  onLogout?: () => void;
}

export function SuperAdminShell({ onLogout }: SuperAdminShellProps = {}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
        <SuperAdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex flex-col flex-1 min-w-0">
          <SuperAdminHeader onMenuClick={() => setSidebarOpen(true)} onLogout={onLogout} />
          <main className="flex-1 overflow-auto">
            <div className="w-full px-4 sm:px-6 py-6 sm:py-8 max-w-[1440px]">
              <Routes>
                <Route path="/" element={<DashboardPage />} />
                <Route path="/tenants" element={<SchoolTenantsPage />} />
                <Route path="/onboarding" element={<TenantOnboardingWizard />} />
                <Route path="/tenants/:id" element={<TenantDetailsPage />} />
                <Route path="/tenants/:id/edit" element={<EditTenantWorkflow />} />
                <Route path="/tenants/:id/branding" element={<BrandingThemeCenterPage />} />
                <Route path="/tenants/:id/login-setup" element={<LoginSetupPage />} />
                <Route path="/billing" element={<BillingPage />} />
                <Route path="/costing-revenue" element={<ExpenseIncomePage />} />
                <Route path="/incidents" element={<IncidentsPage />} />
                <Route path="/tasks" element={<PlatformTasksPage />} />
                <Route path="/usage" element={<UsagePage />} />
                <Route path="/profile" element={<MyProfilePage />} />
                <Route path="/team" element={<TeamAccessPage />} />
                <Route path="/activity" element={<ActivityLogPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
