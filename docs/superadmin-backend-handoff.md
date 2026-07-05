# Super Admin Backend Handoff

## Tech Stack Expectations
- Expected backend: Java Spring Boot with PostgreSQL.
- Authentication: JWT based (managed by central identity provider).

## Frontend Guidelines
- The frontend strictly calls service contracts defined in `superAdminService.ts`.
- Mock service methods exist now and will be replaced by actual HTTP calls matching the API and DTO contracts.

## Key Product Rules for Backend
1. **No Custom Domains**: Schools log in from the official SaaS domain. Tenant resolution uses `code` or `slug` only.
2. **Individual Identity (MVP Access Model)**: 
   - Every platform admin must have their own account. Do not use a shared "System Admin" account.
   - Each user has their own email, profile, and activity logs.
   - Current MVP Roles: `OWNER` and `PLATFORM_ADMIN`. Both have full access for MVP.
   - Future RBAC expansion (not active in MVP UI): `SUPPORT`, `BILLING`, `IMPLEMENTATION`, `READ_ONLY`. Backend can keep role as enum `OWNER | PLATFORM_ADMIN` for MVP, with `platform_users`, `platform_sessions`, and `platform_audit_logs` tables. Future versions may require `platform_roles`, `platform_permissions`, `platform_user_roles`.
3. **Audit Trails**: Maintain robust activity logs for all actions performed within the Super Admin module.
4. **Owner Protection**: The backend must ensure that the last `OWNER` account cannot be suspended or deleted.
5. **School Onboarding Context**:
   - The UI refers to the first point of contact as the "School Director / Primary Contact" rather than "Primary Admin".
   - `tenantCode` is mandatory for all tenants and is the primary way they are resolved.
   - `slug` (Quick Login Slug) is optional and acts purely as a URL shortcut (e.g. `/s/gps`). If left blank during creation, the UI auto-generates it, but the backend should also gracefully handle cases where a tenant might want to reset or generate it later.
   - The UI includes a "Use Director as first school admin login" checkbox. In future API versions, the backend should track `directorName`/`Email`/`Mobile` independent of standard `PlatformUser` accounts, utilizing this flag to auto-provision an initial operational admin account for the school if checked. Currently, the UI maps these director fields to `primaryAdminName`/`Email`/`Mobile` in `CreateTenantRequest` for MVP compatibility.
   - `board` and `medium` fields are captured during school creation.
   - `udiseOrRegistrationNumber` (UDISE Code) is optional.
   - `registrationNumber` is optional.

The backend implementation should match the DTO schemas outlined in the frontend types.

## Backend DB/Table Guidance
Proposed tables for PostgreSQL implementation:
- `platform_users` (id, full_name, email, phone, role, status, initials, created_at, last_login_at)
- `platform_sessions` (id, user_id, token, created_at, expires_at)
- `platform_audit_logs` (id, actor_id, actor_name, action, module, details_json, created_at)
- `school_tenants` (id, school_name, tenant_code, slug, city, state, pincode, board, medium, udise_code, registration_number, primary_admin_name, primary_admin_email, primary_admin_mobile, status, created_at, updated_at)
- `tenant_branding` (tenant_id, brand_name, logo_url, selected_theme_id, status)
- `tenant_login_setup` (tenant_id, login_code_enabled, quick_login_slug)
- `platform_incidents` (id, tenant_id, school_name, tenant_code, title, description, priority, category, status, assigned_to_id, assigned_to_name, created_at, updated_at, last_response_at)
- `incident_notes` (id, incident_id, author_id, author_name, note_content, created_at)
- `platform_tasks` (id, title, description, due_date, status, assigned_to_id)
- `subscriptions` or `billing_records` (id, tenant_id, plan_name, billing_cycle, monthly_fee, student_limit, staff_limit, status)
- `usage_snapshots` (id, tenant_id, metric, value, recorded_at)

## Mandatory Backend Constraints
- `tenantCode` is UNIQUE and REQUIRED.
- `slug` is UNIQUE if present.
- `slug` (Quick login slug) is OPTIONAL.
- `udiseCode` is OPTIONAL.
- `board` is REQUIRED.
- `director/contact` (Primary Admin) is REQUIRED.
- No custom domain support in MVP.
- The last `OWNER` cannot be suspended or deleted.
- Platform admin users must have their own account.
- No shared Super Admin login.
- Audit log is REQUIRED for:
  - tenant create
  - tenant update
  - tenant status change
  - branding update
  - login setup update
  - invite platform user
  - platform user status change
  - incident status update
  - incident assignment
  - billing/subscription update when built

## Finance Operations
- Support for managing finance records (`REVENUE` / `COST`).
- Must support filtering by type, category, and month.

## Tenant Table & Actions
- Branding and Login Setup are now accessed via the Tenant Details / Edit Tenant workflow, not as top-level table row actions.
- Use `GET /api/v1/super-admin/tenants/{tenantId}` and `PUT /api/v1/super-admin/tenants/{tenantId}` to handle edit workflows.

## Updated Audit Log Requirements
Audit log is REQUIRED for:
- tenant edit
- tenant status change
- revenue record create/update/delete
- cost record create/update/delete

## Backend Phase 1 Start List
- platform auth
- platform users
- tenants
- branding
- login setup
- audit logs
- paginated tenant list

## Tenant Creation
Backend should not copy frontend `CreateTenantRequest` blindly.
Preferred backend `CreateTenantRequest` should be nested:
- \`schoolIdentity\`
- \`directorContact\`
- \`loginSetup\`
- \`branding\`
- \`plan\`

## Mandatory Constraints
- \`tenantCode\` unique and required
- \`slug\` optional but unique if present
- \`udiseOrRegistrationNumber\` optional
- \`board\` required
- director/contact required
- last \`OWNER\` cannot be suspended
- no shared platform login
- no school-owned login domains

## Incidents Tracking
- Incidents can be manually logged by the platform team (operational MVP).
- Future: Incidents can be created by school users (`POST /api/v1/school/incidents`).
- Every incident create, status update, and assign action MUST generate an audit log.
- `reportedVia` is REQUIRED for manually created tickets by super admin.
