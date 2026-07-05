import React, { useEffect, useState } from 'react';
import { PageHeader } from '../components/ui/PageHeader';
import { superAdminService } from '../services/superAdminService';
import { PlatformTask } from '../types/superAdmin.types';
import { StatusBadge } from '../components/ui/StatusBadge';
import { formatDate } from '../utils/superAdminFormatters';
import { DataTable } from '../components/ui/DataTable';

export function PlatformTasksPage() {
  const [tasks, setTasks] = useState<PlatformTask[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    superAdminService.getPlatformTasks().then((data) => {
      setTasks(data);
      setLoading(false);
    });
  }, []);

  const columns = [
    {
      header: 'Task',
      accessor: (task: PlatformTask) => (
        <div>
          <div className="font-medium text-slate-900">{task.title}</div>
          <div className="text-slate-500 text-xs mt-0.5">{task.description}</div>
        </div>
      )
    },
    {
      header: 'Type',
      accessor: (task: PlatformTask) => task.type
    },
    {
      header: 'Priority',
      accessor: (task: PlatformTask) => (
        <span className={`text-xs font-medium ${
          task.priority === 'CRITICAL' ? 'text-red-600' :
          task.priority === 'HIGH' ? 'text-orange-600' :
          task.priority === 'MEDIUM' ? 'text-blue-600' : 'text-slate-600'
        }`}>
          {task.priority}
        </span>
      )
    },
    {
      header: 'Status',
      accessor: (task: PlatformTask) => <StatusBadge status={task.status} />
    },
    {
      header: 'Updated',
      accessor: (task: PlatformTask) => formatDate(task.updatedAt)
    }
  ];

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Platform Tasks"
        description="Internal operations and maintenance tracking."
        action={
          <button className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors">
            Add Task
          </button>
        }
      />
      
      {!loading && (
        <DataTable
          data={tasks}
          columns={columns}
          keyExtractor={(item) => item.id}
          page={1}
          totalPages={1}
          onPageChange={() => {}}
          pageSize={10}
          onPageSizeChange={() => {}}
          totalItems={tasks.length}
        />
      )}
    </div>
  );
}
