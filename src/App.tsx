/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SuperAdminShell } from './features/superadmin/components/layout/SuperAdminShell';

// Hardcoded for current task testing
const SESSION_ROLE = 'OWNER'; // MVP uses OWNER or PLATFORM_ADMIN

export default function App() {
  const handleLogout = () => {
    console.log('User logged out from app level');
  };

  if (SESSION_ROLE === 'OWNER' || SESSION_ROLE === 'PLATFORM_ADMIN') {
    return <SuperAdminShell onLogout={handleLogout} />;
  }

  return (
    <div>
      {/* Other roles would be rendered here */}
    </div>
  );
}
