# Super Admin API Contract

This document outlines the expected REST APIs for the Super Admin module.

## Current Platform User
- `GET /api/v1/super-admin/me` - Retrieves the currently logged-in platform user.

## Platform Team
- `GET /api/v1/super-admin/team` - Retrieves platform users with filtering/pagination.
- `POST /api/v1/super-admin/team/invite` - Invites a new platform team member.
- `PATCH /api/v1/super-admin/team/{userId}/role` - Updates a user's role.
- `PATCH /api/v1/super-admin/team/{userId}/status` - Updates a user's status.

## Activity Logs
- `GET /api/v1/super-admin/activity-logs` - Retrieves audit logs of platform actions.

## Tenant Management
- `GET /api/v1/super-admin/tenants` - Lists school tenants.
- `POST /api/v1/super-admin/tenants` - Creates a new school tenant.
- `GET /api/v1/super-admin/tenants/{tenantId}` - Retrieves details for a specific tenant.
- `PUT /api/v1/super-admin/tenants/{tenantId}` - Updates tenant information.
- `PATCH /api/v1/super-admin/tenants/{tenantId}/status` - Updates tenant status (ACTIVE, SUSPENDED, etc.).

## Branding & Login Setup
- `GET /api/v1/super-admin/tenants/{tenantId}/branding` - Gets branding configuration.
- `PUT /api/v1/super-admin/tenants/{tenantId}/branding` - Updates branding configuration.
- `GET /api/v1/super-admin/tenants/{tenantId}/login-setup` - Gets login mode/slug configuration.
- `PUT /api/v1/super-admin/tenants/{tenantId}/login-setup` - Updates login mode/slug configuration.

## Public Tenant Resolver
- `GET /api/v1/public/tenant-resolver?code={tenantCode}` - Resolves a school code to tenant login details.
- `GET /api/v1/public/tenant-resolver?slug={slug}` - Resolves a quick login slug to tenant login details.

## Incidents
- `GET /api/v1/super-admin/incidents` - Lists all incidents/support tickets.
- `GET /api/v1/super-admin/incidents/{incidentId}` - Retrieves a specific incident.
- `PATCH /api/v1/super-admin/incidents/{incidentId}/status` - Updates incident status.
- `PATCH /api/v1/super-admin/incidents/{incidentId}/assign` - Assigns the incident to a platform user.
- `POST /api/v1/super-admin/incidents/{incidentId}/notes` - Adds a note to the incident.
- `POST /api/v1/school/incidents` - Future API for school admins to create tickets.

## Billing & Usage
- `GET /api/v1/super-admin/billing/summary` - Gets global billing summary.
- `GET /api/v1/super-admin/usage/summary` - Gets global usage summary.

## Platform Tasks
- `GET /api/v1/super-admin/platform-tasks` - Lists internal tasks.
- `POST /api/v1/super-admin/platform-tasks` - Creates an internal task.

## Exact API Examples

### 1. Platform login
`POST /api/v1/auth/platform-login`
**Request:** `{"email": "...", "password": "..."}`
**Response:** See Auth/JWT Expectations in `superadmin-dto-contract.md`

### 2. Current platform user
`GET /api/v1/super-admin/me`
**Response:** `PlatformUser` JSON

### 3. Tenant list with pagination
`GET /api/v1/super-admin/tenants?page=1&pageSize=20&search=&status=&board=&brandingStatus=`
**Response:** Standard Pagination Response containing `SchoolTenant` objects.

### 4. Create tenant
`POST /api/v1/super-admin/tenants`
**Request:** `CreateTenantRequest` JSON (Proposed Backend DTO format)
**Response:** `{"id": "...", ...}` (Created `SchoolTenant`)

### 5. Update tenant status
`PATCH /api/v1/super-admin/tenants/{tenantId}/status`
**Request:** `{"status": "SUSPENDED"}`
**Response:** `{"success": true}`

### 6. Branding update
`PUT /api/v1/super-admin/tenants/{tenantId}/branding`
**Request:** `{"brandName": "...", "logoUrl": "...", "selectedThemeId": "..."}`
**Response:** `{"success": true}`

### 7. Login setup update
`PUT /api/v1/super-admin/tenants/{tenantId}/login-setup`
**Request:** `{"loginCodeEnabled": true, "quickLoginSlug": "..."}`
**Response:** `{"success": true}`

### 8. Incidents list
`GET /api/v1/super-admin/incidents?page=1&pageSize=20&status=&priority=&category=`
**Response:** Standard Pagination Response containing `PlatformIncident` objects.

### 9. Incident status update
`PATCH /api/v1/super-admin/incidents/{incidentId}/status`
**Request:** `{"status": "IN_PROGRESS"}`
**Response:** `{"success": true}`

### 10. Assign incident
`PATCH /api/v1/super-admin/incidents/{incidentId}/assign`
**Request:** `{"assigneeId": "user_id_here"}`
**Response:** `{"success": true}`

### 11. Invite platform user
`POST /api/v1/super-admin/team/invite`
**Request:** `{"fullName": "...", "email": "...", "role": "PLATFORM_ADMIN"}`
**Response:** `{"id": "...", "status": "INVITED", ...}`

### 12. Activity logs
`GET /api/v1/super-admin/activity-logs?page=1&pageSize=20&actor=&module=&action=`
**Response:** Standard Pagination Response containing `ActivityLog` objects.

## Edit Tenant APIs
```http
GET /api/v1/super-admin/tenants/{tenantId}
PUT /api/v1/super-admin/tenants/{tenantId}
```

## Finance APIs
```http
GET    /api/v1/super-admin/finance-records
POST   /api/v1/super-admin/finance-records
PUT    /api/v1/super-admin/finance-records/{recordId}
DELETE /api/v1/super-admin/finance-records/{recordId}
```

## Standard Pagination Response
```json
{
  "data": [],
  "total": 0,
  "page": 1,
  "pageSize": 20,
  "totalPages": 0
}
```

## Standard Error Response
```json
{
  "code": "VALIDATION_ERROR",
  "message": "Human readable message",
  "details": []
}
```

## Incidents APIs
```http
POST /api/v1/super-admin/incidents
```

**Request:**
```json
{
  "tenantId": "tenant_001",
  "title": "Fees page not loading",
  "description": "School office reported that fees page shows blank screen.",
  "category": "FEES",
  "priority": "HIGH",
  "reportedByName": "School Accountant",
  "reportedByRole": "ACCOUNTANT",
  "reportedVia": "PHONE_CALL",
  "contactMobile": "9999999999",
  "assignedToName": "Ashish Pathak",
  "internalNotes": "Reported during morning support call."
}
```

**Response:**
```json
{
  "id": "inc_001",
  "tenantId": "tenant_001",
  "schoolName": "Global Public School",
  "tenantCode": "GPS001",
  "title": "Fees page not loading",
  "status": "OPEN",
  "priority": "HIGH",
  "category": "FEES",
  "createdAt": "2026-07-05T10:30:00Z"
}
```
