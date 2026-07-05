import {
  BillingSummary,
  BrandingStatus,
  CreateTenantRequest,
  DashboardSummary,
  PaginatedResult,
  PlatformTask,
  SchoolTenant,
  TenantLoginBrandingResponse,
  TenantSearchFilters,
  UpdateTenantRequest,
  UsageSummary,
  PlatformIncident,
  IncidentStatus,
  PlatformUser,
  PlatformAdminRole,
  PlatformUserStatus,
  ActivityLog,
  FinanceRecord,
  FinanceRecordType,
  FinanceRecordCategory,
  CreateFinanceRecordRequest,
  UpdateFinanceRecordRequest,
  CreateIncidentRequest,
  IncidentSource,
} from '../types/superAdmin.types';
import { themePresets } from '../utils/themePresets';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
let tenants: SchoolTenant[] = Array.from({ length: 50 }).map((_, i) => ({
  id: `tenant-${i + 1}`,
  schoolName: `Global Public School ${i + 1}`,
  tenantCode: `GPS${String(i + 1).padStart(3, '0')}`,
  slug: `gps-${i + 1}`,
  status: ['ACTIVE', 'TRIAL', 'PENDING', 'SUSPENDED'][i % 4] as any,
  city: 'Mumbai',
  state: 'Maharashtra',
  pincode: '400001',
  board: i % 2 === 0 ? 'CBSE' : 'ICSE',
  medium: 'English',
  udiseOrRegistrationNumber: `UDISE${1000 + i}`,
  logoUrl: undefined,
  brandName: `GPS ${i + 1}`,
  selectedThemeId: themePresets[i % themePresets.length].id,
  brandingStatus: ['NOT_STARTED', 'PARTIAL', 'COMPLETE'][i % 3] as BrandingStatus,
  loginMode: i % 2 === 0 ? 'SCHOOL_CODE' : 'SCHOOL_QUICK_LINK',
  officialLoginUrl: `https://app.aviralvidhya.com/login?schoolCode=GPS${String(i + 1).padStart(3, '0')}`,
  quickLoginUrl: `https://app.aviralvidhya.com/s/gps-${i + 1}`,
  loginCodeEnabled: true,
  planName: 'Premium',
  billingCycle: 'YEARLY',
  monthlyFee: 5000 + i * 100,
  studentLimit: 1000,
  staffLimit: 100,
  studentCount: 800,
  staffCount: 50,
  primaryAdminName: `Admin ${i + 1}`,
  primaryAdminEmail: `admin${i + 1}@gps.edu`,
  primaryAdminMobile: `9876543210`,
  createdAt: new Date(Date.now() - i * 86400000).toISOString(),
  updatedAt: new Date().toISOString(),
}));

let tasks: PlatformTask[] = [
  { id: 't1', title: 'Update Terms of Service', description: 'Review and publish new TOS', type: 'Legal', status: 'OPEN', priority: 'HIGH', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 't2', title: 'Verify Trial Expired Accounts', description: 'Check accounts passing 30 days', type: 'Operations', status: 'IN_PROGRESS', priority: 'MEDIUM', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];

let incidents: PlatformIncident[] = [
  { id: 'inc-1', tenantId: 'tenant-1', schoolName: 'Global Public School 1', tenantCode: 'GPS001', title: 'Parents unable to login with code', description: 'Many parents are reporting invalid code errors.', category: 'LOGIN_ACCESS', priority: 'HIGH', status: 'OPEN', createdByName: 'Admin 1', createdByRole: 'School Admin', createdAt: new Date(Date.now() - 86400000).toISOString(), updatedAt: new Date(Date.now() - 86400000).toISOString(), lastResponseAt: new Date(Date.now() - 86400000).toISOString() },
  { id: 'inc-2', tenantId: 'tenant-2', schoolName: 'Global Public School 2', tenantCode: 'GPS002', title: 'Fee receipt generation failing', description: 'PDF generation for Q2 fees is returning 500.', category: 'FEES', priority: 'CRITICAL', status: 'IN_PROGRESS', createdByName: 'Admin 2', createdByRole: 'School Admin', assignedToName: 'Support Team', createdAt: new Date(Date.now() - 172800000).toISOString(), updatedAt: new Date(Date.now() - 4000000).toISOString(), lastResponseAt: new Date(Date.now() - 4000000).toISOString() },
  { id: 'inc-3', tenantId: 'tenant-3', schoolName: 'Global Public School 3', tenantCode: 'GPS003', title: 'Need custom branding setup', description: 'We want to use our new logo.', category: 'BRANDING', priority: 'LOW', status: 'WAITING_ON_SCHOOL', createdByName: 'Admin 3', createdByRole: 'School Admin', assignedToName: 'Onboarding Team', createdAt: new Date(Date.now() - 500000000).toISOString(), updatedAt: new Date(Date.now() - 200000000).toISOString(), lastResponseAt: new Date(Date.now() - 200000000).toISOString() },
];

let platformUsers: PlatformUser[] = [
  { id: 'u1', fullName: 'Ashish Pathak', email: 'ashish@aviralvidhya.com', role: 'OWNER', status: 'ACTIVE', initials: 'AP', lastLoginAt: new Date().toISOString(), createdAt: new Date(Date.now() - 31536000000).toISOString(), updatedAt: new Date().toISOString() },
  { id: 'u2', fullName: 'Team Member 1', email: 'team1@aviralvidhya.com', role: 'PLATFORM_ADMIN', status: 'ACTIVE', initials: 'T1', lastLoginAt: new Date(Date.now() - 86400000).toISOString(), createdAt: new Date(Date.now() - 15000000000).toISOString(), updatedAt: new Date().toISOString() },
  { id: 'u3', fullName: 'Team Member 2', email: 'team2@aviralvidhya.com', role: 'PLATFORM_ADMIN', status: 'INVITED', initials: 'T2', createdAt: new Date(Date.now() - 10000000000).toISOString(), updatedAt: new Date().toISOString() },
];

let activityLogs: ActivityLog[] = [
  { id: 'log-1', actorUserId: 'u1', actorName: 'Ashish Pathak', action: 'Created Tenant', module: 'Tenants', targetType: 'SchoolTenant', targetLabel: 'Global Public School 1', createdAt: new Date(Date.now() - 3600000).toISOString() },
  { id: 'log-2', actorUserId: 'u2', actorName: 'Team Member 1', action: 'Resolved Incident', module: 'Incidents', targetType: 'PlatformIncident', targetLabel: 'Login Issue #inc-4', createdAt: new Date(Date.now() - 7200000).toISOString() },
  { id: 'log-3', actorUserId: 'u1', actorName: 'Ashish Pathak', action: 'Updated Plan', module: 'Billing', targetType: 'SchoolTenant', targetLabel: 'Global Public School 2', createdAt: new Date(Date.now() - 86400000).toISOString() },
];

export const mockSuperAdminService: any = {
  getDashboardSummary: async (): Promise<DashboardSummary> => ({
    totalSchools: tenants.length,
    activeSchools: tenants.filter((t) => t.status === 'ACTIVE').length,
    trialSchools: tenants.filter((t) => t.status === 'TRIAL').length,
    suspendedSchools: tenants.filter((t) => t.status === 'SUSPENDED').length,
    totalStudents: tenants.reduce((acc, t) => acc + t.studentCount, 0),
    totalStaff: tenants.reduce((acc, t) => acc + t.staffCount, 0),
    monthlyRevenue: tenants.reduce((acc, t) => acc + (t.billingCycle === 'MONTHLY' ? t.monthlyFee : t.monthlyFee / 12), 0),
    pendingOnboarding: tenants.filter((t) => t.status === 'PENDING').length,
    schoolsNeedingBranding: tenants.filter((t) => t.brandingStatus !== 'COMPLETE').length,
    recentTenants: tenants.slice(0, 5),
    upcomingRenewals: 15,
    openPlatformTasks: tasks.filter((t) => t.status !== 'CLOSED' && t.status !== 'RESOLVED').length,
  }),

  getTenants: async (filters: TenantSearchFilters, page: number, pageSize: number): Promise<PaginatedResult<SchoolTenant>> => {
    let filtered = tenants;
    if (filters.search) {
      const s = filters.search.toLowerCase();
      filtered = filtered.filter((t) => t.schoolName.toLowerCase().includes(s) || t.tenantCode.toLowerCase().includes(s));
    }
    if (filters.status) {
      filtered = filtered.filter((t) => t.status === filters.status);
    }
    if (filters.plan) {
      filtered = filtered.filter((t) => t.planName === filters.plan);
    }
    if (filters.board) {
      filtered = filtered.filter((t) => t.board === filters.board);
    }
    if (filters.brandingStatus) {
      filtered = filtered.filter((t) => t.brandingStatus === filters.brandingStatus);
    }

    const total = filtered.length;
    const data = filtered.slice((page - 1) * pageSize, page * pageSize);

    return {
      data,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  },

  getTenantById: async (id: string): Promise<SchoolTenant | null> => {
    return tenants.find((t) => t.id === id) || null;
  },

  createTenant: async (payload: CreateTenantRequest): Promise<SchoolTenant> => {
    const newTenant: SchoolTenant = {
      ...payload,
      id: `tenant-${Date.now()}`,
      studentCount: 0,
      staffCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    tenants = [newTenant, ...tenants];
    return newTenant;
  },

  updateTenant: async (id: string, payload: UpdateTenantRequest): Promise<SchoolTenant> => {
    const idx = tenants.findIndex((t) => t.id === id);
    if (idx === -1) throw new Error('Tenant not found');
    tenants[idx] = { ...tenants[idx], ...payload, updatedAt: new Date().toISOString() };
    return tenants[idx];
  },

  updateTenantStatus: async (id: string, status: SchoolTenant['status']): Promise<SchoolTenant> => {
    return mockSuperAdminService.updateTenant(id, { status });
  },

  getThemes: async () => themePresets,

  getTenantLoginBrandingByCode: async (code: string): Promise<TenantLoginBrandingResponse | null> => {
    const t = tenants.find((t) => t.tenantCode === code);
    if (!t) return null;
    return {
      schoolName: t.schoolName,
      logoUrl: t.logoUrl,
      theme: themePresets.find((theme) => theme.id === t.selectedThemeId),
      loginCodeEnabled: t.loginCodeEnabled,
    };
  },

  getTenantLoginBrandingBySlug: async (slug: string): Promise<TenantLoginBrandingResponse | null> => {
    const t = tenants.find((t) => t.slug === slug);
    if (!t) return null;
    return {
      schoolName: t.schoolName,
      logoUrl: t.logoUrl,
      theme: themePresets.find((theme) => theme.id === t.selectedThemeId),
      loginCodeEnabled: t.loginCodeEnabled,
    };
  },

  updateTenantBranding: async (id: string, payload: { logoUrl?: string; selectedThemeId?: string; brandName?: string; brandingStatus: BrandingStatus }): Promise<SchoolTenant> => {
    return mockSuperAdminService.updateTenant(id, payload);
  },

  updateTenantLoginSetup: async (id: string, payload: { loginMode: 'SCHOOL_CODE' | 'SCHOOL_QUICK_LINK'; loginCodeEnabled: boolean; officialLoginUrl?: string; quickLoginUrl?: string }): Promise<SchoolTenant> => {
    return mockSuperAdminService.updateTenant(id, payload);
  },

  getBillingSummary: async (): Promise<BillingSummary> => ({
    monthlyRevenue: tenants.reduce((acc, t) => acc + (t.billingCycle === 'MONTHLY' ? t.monthlyFee : t.monthlyFee / 12), 0),
    activeSubscriptions: tenants.filter((t) => t.status === 'ACTIVE').length,
    pendingPayments: 5,
    upcomingRenewals: 15,
  }),

  getUsageSummary: async (): Promise<UsageSummary> => ({
    tenantCount: tenants.length,
    activeUsers: tenants.reduce((acc, t) => acc + t.studentCount + t.staffCount, 0),
    studentRecords: tenants.reduce((acc, t) => acc + t.studentCount, 0),
    staffRecords: tenants.reduce((acc, t) => acc + t.staffCount, 0),
    storageEstimate: '2.4 TB',
    apiUsage: '4.2M requests/mo',
    backupStatus: 'Healthy',
  }),

  getPlatformTasks: async (): Promise<PlatformTask[]> => tasks,

  createPlatformTask: async (payload: Omit<PlatformTask, 'id' | 'createdAt' | 'updatedAt'>): Promise<PlatformTask> => {
    const newTask: PlatformTask = {
      ...payload,
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    tasks = [newTask, ...tasks];
    return newTask;
  },

  createIncident: async (payload: CreateIncidentRequest): Promise<PlatformIncident> => {
    const newIncident: PlatformIncident = {
      id: `inc_${Math.floor(Math.random() * 10000)}`,
      tenantId: payload.tenantId,
      schoolName: payload.schoolName,
      tenantCode: payload.tenantCode,
      title: payload.title,
      description: payload.description,
      category: payload.category,
      priority: payload.priority,
      status: 'OPEN',
      createdByName: payload.reportedByName,
      createdByRole: payload.reportedByRole || 'PLATFORM_ADMIN',
      reportedVia: payload.reportedVia,
      contactMobile: payload.contactMobile,
      assignedToName: payload.assignedToName,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastResponseAt: new Date().toISOString(),
    };
    incidents = [newIncident, ...incidents];
    
    // Add to activity log
    activityLogs = [{
      id: `act_${Math.floor(Math.random() * 10000)}`,
      actorUserId: 'u_1',
      actorName: 'Current User',
      action: 'CREATED',
      module: 'INCIDENTS',
      targetType: 'INCIDENT',
      targetLabel: newIncident.title,
      createdAt: new Date().toISOString()
    }, ...activityLogs];
    
    return newIncident;
  },
  
  getIncidents: async (filters: any, page: number, pageSize: number): Promise<PaginatedResult<PlatformIncident>> => {
    let filtered = incidents;
    if (filters.search) {
      const s = filters.search.toLowerCase();
      filtered = filtered.filter((i) => i.schoolName.toLowerCase().includes(s) || i.tenantCode.toLowerCase().includes(s) || i.title.toLowerCase().includes(s));
    }
    if (filters.status) filtered = filtered.filter((i) => i.status === filters.status);
    if (filters.priority) filtered = filtered.filter((i) => i.priority === filters.priority);
    if (filters.category) filtered = filtered.filter((i) => i.category === filters.category);

    const total = filtered.length;
    const data = filtered.slice((page - 1) * pageSize, page * pageSize);

    return {
      data,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  },

  getIncidentById: async (id: string): Promise<PlatformIncident | null> => {
    return incidents.find((i) => i.id === id) || null;
  },

  updateIncidentStatus: async (id: string, status: IncidentStatus): Promise<PlatformIncident> => {
    const idx = incidents.findIndex((i) => i.id === id);
    if (idx === -1) throw new Error('Incident not found');
    incidents[idx] = { ...incidents[idx], status, updatedAt: new Date().toISOString() };
    return incidents[idx];
  },

  assignIncident: async (id: string, assigneeName: string): Promise<PlatformIncident> => {
    const idx = incidents.findIndex((i) => i.id === id);
    if (idx === -1) throw new Error('Incident not found');
    incidents[idx] = { ...incidents[idx], assignedToName: assigneeName, updatedAt: new Date().toISOString() };
    return incidents[idx];
  },

  addIncidentNote: async (id: string, note: string): Promise<PlatformIncident> => {
    const idx = incidents.findIndex((i) => i.id === id);
    if (idx === -1) throw new Error('Incident not found');
    incidents[idx] = { ...incidents[idx], updatedAt: new Date().toISOString(), lastResponseAt: new Date().toISOString() };
    return incidents[idx];
  },

  // Platform Team
  getCurrentPlatformUser: async (): Promise<PlatformUser> => {
    return platformUsers[0]; // Return the first one as current logged in user
  },

  getPlatformUsers: async (filters: any, page: number, pageSize: number): Promise<PaginatedResult<PlatformUser>> => {
    const total = platformUsers.length;
    const data = platformUsers.slice((page - 1) * pageSize, page * pageSize);
    return { data, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
  },

  invitePlatformUser: async (payload: Partial<PlatformUser>): Promise<PlatformUser> => {
    const newUser: PlatformUser = {
      id: `u${platformUsers.length + 1}`,
      fullName: payload.fullName || 'Unknown',
      email: payload.email || '',
      phone: payload.phone,
      role: payload.role || 'PLATFORM_ADMIN',
      status: 'INVITED',
      initials: (payload.fullName || 'U').split(' ').map((n) => n[0]).join('').toUpperCase().substring(0, 2),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    platformUsers = [newUser, ...platformUsers];
    return newUser;
  },

  updatePlatformUserRole: async (userId: string, role: PlatformAdminRole): Promise<PlatformUser> => {
    const idx = platformUsers.findIndex((u) => u.id === userId);
    if (idx === -1) throw new Error('User not found');
    platformUsers[idx] = { ...platformUsers[idx], role, updatedAt: new Date().toISOString() };
    return platformUsers[idx];
  },

  updatePlatformUserStatus: async (userId: string, status: PlatformUserStatus): Promise<PlatformUser> => {
    const idx = platformUsers.findIndex((u) => u.id === userId);
    if (idx === -1) throw new Error('User not found');
    platformUsers[idx] = { ...platformUsers[idx], status, updatedAt: new Date().toISOString() };
    return platformUsers[idx];
  },

  getActivityLogs: async (filters: any, page: number, pageSize: number): Promise<PaginatedResult<ActivityLog>> => {
    const total = activityLogs.length;
    const data = activityLogs.slice((page - 1) * pageSize, page * pageSize);
    return { data, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
  },
};

let financeRecords: FinanceRecord[] = [
  {
    id: 'fr-1',
    type: 'REVENUE',
    title: 'Annual Subscription GPS001',
    category: 'SUBSCRIPTION',
    amount: 50000,
    date: '2024-03-01',
    tenantId: 'tenant-1',
    tenantName: 'Global Public School 1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'fr-2',
    type: 'COST',
    title: 'AWS Hosting',
    category: 'CLOUD_INFRA',
    amount: 15000,
    date: '2024-03-05',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

mockSuperAdminService.getFinanceRecords = async (filters: any, page: number = 1, pageSize: number = 20): Promise<PaginatedResult<FinanceRecord>> => {
  await delay(400);
  let filtered = [...financeRecords];
  
  if (filters?.type) {
    filtered = filtered.filter(f => f.type === filters.type);
  }
  if (filters?.category) {
    filtered = filtered.filter(f => f.category === filters.category);
  }
  if (filters?.month) {
    filtered = filtered.filter(f => f.date.startsWith(filters.month));
  }
  
  const start = (page - 1) * pageSize;
  const paginated = filtered.slice(start, start + pageSize);
  
  return {
    data: paginated,
    total: filtered.length,
    page,
    pageSize,
    totalPages: Math.ceil(filtered.length / pageSize),
  };
};

mockSuperAdminService.createFinanceRecord = async (payload: CreateFinanceRecordRequest): Promise<FinanceRecord> => {
  await delay(400);
  const newRecord: FinanceRecord = {
    id: `fr-${Date.now()}`,
    ...payload,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  financeRecords = [newRecord, ...financeRecords];
  return newRecord;
};

mockSuperAdminService.updateFinanceRecord = async (id: string, payload: UpdateFinanceRecordRequest): Promise<FinanceRecord> => {
  await delay(400);
  const index = financeRecords.findIndex(f => f.id === id);
  if (index === -1) throw new Error('Not found');
  financeRecords[index] = { ...financeRecords[index], ...payload, updatedAt: new Date().toISOString() };
  return financeRecords[index];
};

mockSuperAdminService.deleteFinanceRecord = async (id: string): Promise<void> => {
  await delay(400);
  financeRecords = financeRecords.filter(f => f.id !== id);
};
