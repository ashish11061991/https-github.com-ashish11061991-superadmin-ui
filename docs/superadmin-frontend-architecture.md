# Super Admin Frontend Architecture

## Module Structure
The Super Admin features exist within the `src/features/superadmin` module.
We maintain strict boundaries: this module does not import from or depend on School Admin, Teacher App, Parent App, or Firebase configuration.

```text
src/features/superadmin/
  components/
    layout/              # SuperAdminShell, SuperAdminSidebar, SuperAdminHeader
    ui/                  # Reusable stateless UI building blocks (PageHeader, StatCard, etc)
    branding/            # Specific branding views like LoginPreviewCard, ThemeSwatch
  pages/                 # Sidebar navigation pages (Dashboard, Incidents, etc)
  workflows/             # Contextual/nested flows (TenantOnboardingWizard, TenantDetailsPage)
  services/              # Service layers (superAdminService, mock data implementations)
  types/                 # Shared DTOs and type definitions
  utils/                 # Formatters and preset constants
```

## Shell and Navigation
- `App.tsx` only renders `<SuperAdminShell />` when the user has the `OWNER` or `PLATFORM_ADMIN` role. It contains no state, filters, or routing for Super Admin.
- All internal routing for Super Admin is handled exclusively inside `SuperAdminShell.tsx` using React Router. This prevents bloated global routes and ensures the Super Admin module remains standalone.
- The `SuperAdminSidebar` has one group: PRIMARY PLATFORM. Each item maps directly to exactly one Page TSX file under `pages/`. Future role-wise UI should use nav config per role. Costing & Revenue replaces Expense & Income.
- **Contextual Workflows**: Onboarding, Branding, Login Setup, and Profiles are actions triggered from within pages (e.g. Dashboard or School Tenants list). They are placed under `workflows/` and handled via routing inside `SuperAdminShell`, not the sidebar.

## Component Pattern
- **Layout Components**: Only responsible for framing the shell.
- **UI Components**: Presentational reusable visual blocks. They must receive typed props and not directly import `mockSuperAdminService` or `Firebase` dependencies. They don't own data fetching.
- **Page / Workflow Components**: Orchestrate their own loading states, import `superAdminService.ts`, compose reusable UI elements, and do not duplicate table/form code.

## Service Layer Pattern
- UI components strictly call `superAdminService.ts`.
- `superAdminService.ts` currently delegates to `mockSuperAdminService.ts`.
- Components and pages must never import `mockSuperAdminService.ts` directly.
- When backend APIs are ready, `superAdminService.ts` will be updated to make HTTP calls without needing to modify the React components.

## Rules
- **No Firebase/Firestore imports**: Super Admin uses standard REST APIs backed by a Postgres database.
- **Standalone architecture**: Keep Super Admin logic fully isolated from the multi-tenant school views.

## Tenant Table Design
- The School Tenants table provides a dense, operational view of schools.
- Actions are kept minimal (View, Edit).
- Configuration tasks like Branding and Login Setup are part of the `TenantDetailsPage` or `EditTenantWorkflow` to reduce table noise.

## Edit Tenant Workflow
- Located at `/tenants/:id/edit` (using `EditTenantWorkflow.tsx`).
- Includes sections for School Details, Director/Primary Contact, Login Setup, Branding, Subscription, and Settings.

## Costing & Revenue
- Accessible at `/costing-revenue` (`ExpenseIncomePage.tsx`).
- An operational page with real-time summary cards and a data table for managing `REVENUE` and `COST` records.
- Actions: Add Revenue, Add Cost, Delete.

## Routing Architecture Note
- Current preview `SuperAdminShell` owns `BrowserRouter`.
- In the full ERP app, prefer a single top-level router.
- Avoid nested `BrowserRouter` during integration.
- `App.tsx` must remain only a role-based shell mount.

## App.tsx Note
- `SESSION_ROLE` is preview-only.
- Backend integration must replace it with JWT/session role.
- Platform users use `OWNER` or `PLATFORM_ADMIN`.
- School users later use `SCHOOL_ADMIN`, `TEACHER`, `PARENT`, `STAFF`.
