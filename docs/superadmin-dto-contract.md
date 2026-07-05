# Super Admin DTO Contract

This document lists the expected Data Transfer Objects (DTOs) for the Super Admin APIs.

For frontend, types are defined in `src/features/superadmin/types/superAdmin.types.ts`. However, for backend handoff, we propose the following cleaner backend-preferred DTO shape for `CreateTenantRequest`, which groups the fields logically instead of relying on a flat frontend representation:

### Proposed Backend DTO: `CreateTenantRequest`
```json
{
  "schoolIdentity": {
    "schoolName": "Green Valley High",
    "tenantCode": "GPS001",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001",
    "board": "CBSE",
    "medium": "English",
    "udiseCode": "...",
    "registrationNumber": "..."
  },
  "directorContact": {
    "directorName": "John Doe",
    "directorEmail": "john@example.com",
    "directorMobile": "+91 9876543210",
    "useDirectorAsFirstAdmin": true
  },
  "loginSetup": {
    "loginCodeEnabled": true,
    "quickLoginSlug": "gps001"
  },
  "branding": {
    "brandName": "Green Valley",
    "logoUrl": null,
    "selectedThemeId": "theme_001"
  },
  "plan": {
    "planName": "Starter",
    "billingCycle": "MONTHLY",
    "monthlyFee": 5000,
    "studentLimit": 1000,
    "staffLimit": 100,
    "status": "TRIAL"
  }
}
```

Frontend mock can stay flat and compatible for now, but backend should implement a grouped DTO like above.

### Standard Responses

**Pagination Response:**
```json
{
  "data": [],
  "total": 0,
  "page": 1,
  "pageSize": 20,
  "totalPages": 0
}
```

**Standard Error Response:**
```json
{
  "code": "VALIDATION_ERROR",
  "message": "Human readable message",
  "details": []
}
```

### Auth/JWT Expectations

**Platform Login Response:**
```json
{
  "accessToken": "...",
  "refreshToken": "...",
  "user": {
    "id": "...",
    "fullName": "Ashish Pathak",
    "email": "ashish@example.com",
    "role": "OWNER",
    "userType": "PLATFORM",
    "tenantId": null
  }
}
```

**Tenant Login Response (Later):**
```json
{
  "accessToken": "...",
  "refreshToken": "...",
  "user": {
    "id": "...",
    "fullName": "...",
    "role": "SCHOOL_ADMIN",
    "userType": "TENANT",
    "tenantId": "..."
  }
}
```

### Internal Models

- `PlatformUser`
- `PlatformAdminRole`
  - Note: MVP only actively uses `OWNER` and `PLATFORM_ADMIN`. Future roles like `SUPPORT`, `BILLING`, `IMPLEMENTATION`, `READ_ONLY` are defined for future RBAC expansion but not active in MVP UI.
- `SchoolTenant`
- `UpdateTenantRequest`
- `SchoolTheme`
- `TenantLoginBrandingResponse`
- `PlatformIncident`
- `ActivityLog`

## Finance DTOs

```typescript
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
```
