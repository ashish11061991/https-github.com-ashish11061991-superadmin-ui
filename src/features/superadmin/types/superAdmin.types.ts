export type TenantStatus = 'ACTIVE' | 'TRIAL' | 'PENDING' | 'SUSPENDED';

export type LoginMode = 'SCHOOL_CODE' | 'SCHOOL_QUICK_LINK';

export type BrandingStatus = 'NOT_STARTED' | 'PARTIAL' | 'COMPLETE';

export type BillingCycle = 'MONTHLY' | 'QUARTERLY' | 'YEARLY';

export interface SchoolTheme {
  id: string;
  name: string;
  category: 'Classic' | 'Modern' | 'Premium' | 'Indian' | 'Minimal' | 'Vibrant' | 'Soft' | 'Professional';
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  gradientFrom: string;
  gradientTo: string;
}

export interface SchoolTenant {
  id: string;
  schoolName: string;
  tenantCode: string;
  slug: string;
  status: TenantStatus;
  city: string;
  state: string;
  pincode: string;
  board: string;
  medium: string;
  udiseOrRegistrationNumber: string;
  registrationNumber?: string;
  logoUrl?: string;
  brandName?: string;
  selectedThemeId?: string;
  brandingStatus: BrandingStatus;
  loginMode: LoginMode;
  officialLoginUrl?: string;
  quickLoginUrl?: string;
  loginCodeEnabled: boolean;
  planName: string;
  billingCycle: BillingCycle;
  monthlyFee: number;
  studentLimit: number;
  staffLimit: number;
  studentCount: number;
  staffCount: number;
  primaryAdminName: string;
  primaryAdminEmail: string;
  primaryAdminMobile: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTenantRequest extends Omit<SchoolTenant, 'id' | 'createdAt' | 'updatedAt' | 'studentCount' | 'staffCount'> {}

export interface UpdateTenantRequest extends Partial<CreateTenantRequest> {}

export interface DashboardSummary {
  totalSchools: number;
  activeSchools: number;
  trialSchools: number;
  suspendedSchools: number;
  totalStudents: number;
  totalStaff: number;
  monthlyRevenue: number;
  pendingOnboarding: number;
  schoolsNeedingBranding: number;
  recentTenants: SchoolTenant[];
  upcomingRenewals: number;
  openPlatformTasks: number;
}

export interface BillingSummary {
  monthlyRevenue: number;
  activeSubscriptions: number;
  pendingPayments: number;
  upcomingRenewals: number;
}

export interface UsageSummary {
  tenantCount: number;
  activeUsers: number;
  studentRecords: number;
  staffRecords: number;
  storageEstimate: string;
  apiUsage: string;
  backupStatus: string;
}

export type IncidentStatus = 'OPEN' | 'IN_PROGRESS' | 'WAITING_ON_SCHOOL' | 'RESOLVED' | 'CLOSED';
export type IncidentPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type IncidentCategory = 'LOGIN_ACCESS' | 'FEES' | 'ATTENDANCE' | 'STUDENT_DATA' | 'STAFF_DATA' | 'BILLING' | 'BRANDING' | 'TECHNICAL' | 'OTHER';


export type IncidentSource = 'PHONE_CALL' | 'WHATSAPP' | 'EMAIL' | 'IN_PERSON' | 'INTERNAL_OBSERVATION' | 'OTHER';

export interface PlatformIncident {
  id: string;
  tenantId: string;
  schoolName: string;
  tenantCode: string;
  title: string;
  description: string;
  category: IncidentCategory;
  priority: IncidentPriority;
  status: IncidentStatus;
  createdByName: string;
  createdByRole: string;
  assignedToName?: string;
  reportedVia?: IncidentSource;
  contactMobile?: string;
  notesCount?: number;
  createdAt: string;
  updatedAt: string;
  lastResponseAt: string;
}


export interface CreateIncidentRequest {
  tenantId: string;
  schoolName: string;
  tenantCode: string;
  title: string;
  description: string;
  category: IncidentCategory;
  priority: IncidentPriority;
  reportedByName: string;
  reportedByRole?: string;
  reportedVia: IncidentSource;
  contactMobile?: string;
  assignedToName?: string;
  internalNotes?: string;
}

export interface PlatformTask {
  id: string;
  title: string;
  description: string;
  type: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  createdAt: string;
  updatedAt: string;
}

export type PlatformAdminRole = 'OWNER' | 'PLATFORM_ADMIN';
// Future roles: 'SUPPORT' | 'BILLING' | 'IMPLEMENTATION' | 'READ_ONLY'
export type PlatformUserStatus = 'ACTIVE' | 'INVITED' | 'SUSPENDED';

export interface PlatformUser {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  role: PlatformAdminRole;
  status: PlatformUserStatus;
  initials: string;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PlatformPermission {
  id: string;
  label: string;
  description: string;
  module: string;
  allowedRoles: PlatformAdminRole[];
}

export interface ActivityLog {
  id: string;
  actorUserId: string;
  actorName: string;
  action: string;
  module: string;
  targetType: string;
  targetLabel: string;
  createdAt: string;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface TenantSearchFilters {
  search?: string;
  status?: TenantStatus;
  plan?: string;
  board?: string;
  brandingStatus?: BrandingStatus;
}

export interface TenantLoginBrandingResponse {
  schoolName: string;
  logoUrl?: string;
  theme?: SchoolTheme;
  loginCodeEnabled: boolean;
}

export type FinanceRecordType = 'REVENUE' | 'COST';

export type FinanceRecordCategory = 
  | 'SUBSCRIPTION'
  | 'SETUP_FEE'
  | 'RENEWAL'
  | 'HOSTING'
  | 'CLOUD_INFRA'
  | 'SMS_WHATSAPP'
  | 'PAYMENT_GATEWAY'
  | 'SUPPORT'
  | 'DEVELOPMENT'
  | 'TOOLS'
  | 'OTHER';

export interface FinanceRecord {
  id: string;
  type: FinanceRecordType;
  title: string;
  category: FinanceRecordCategory;
  amount: number;
  date: string;
  paymentMode?: string;
  tenantId?: string;
  tenantName?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateFinanceRecordRequest {
  type: FinanceRecordType;
  title: string;
  category: FinanceRecordCategory;
  amount: number;
  date: string;
  paymentMode?: string;
  tenantId?: string;
  tenantName?: string;
  notes?: string;
}

export interface UpdateFinanceRecordRequest extends Partial<CreateFinanceRecordRequest> {}
