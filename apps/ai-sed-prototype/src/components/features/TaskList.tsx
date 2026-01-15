import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import type { Task } from '../../types';

interface TaskListProps {
  tasks: Task[];
  maxItems?: number;
  fixedHeight?: boolean;
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, maxItems = 8, fixedHeight = false }) => {
  const navigate = useNavigate();
  const displayTasks = fixedHeight ? tasks : tasks.slice(0, maxItems);

  const handleTaskClick = (task: Task) => {
    if (task.documentId) {
      navigate(`/documents/${task.documentId}`, {
        state: { from: 'dashboard', fromLabel: 'Дашборд', fromPath: '/' }
      });
    }
  };

  if (fixedHeight) {
    return (
      <div className="h-full flex flex-col">
        <Card className="flex flex-col flex-1 min-h-0">
          {/* Fixed Header */}
          <div className="flex items-center justify-between mb-4 flex-shrink-0">
            <h3 className="text-lg font-semibold text-slate-900">
              Мои задачи ({tasks.length})
            </h3>
            <a href="/tasks" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Все задачи →
            </a>
          </div>

          {/* Scrollable Tasks */}
          <div className="flex-1 overflow-y-auto -mx-6 px-6 space-y-3 min-h-0">
            {displayTasks.map((task) => (
              <div
                key={task.id}
                className="p-4 border border-slate-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all cursor-pointer bg-white"
                onClick={() => handleTaskClick(task)}
              >
                <div className="flex items-start justify-between mb-1">
                  <p className="text-sm font-medium text-slate-900 flex-1">{task.title}</p>
                  {(task.deadline === 'Сегодня' || task.deadline === 'Срочно') && (
                    <Badge variant="warning" size="sm">
                      Сегодня
                    </Badge>
                  )}
                </div>
                {task.document && (
                  <p className="text-xs text-slate-500">{task.document}</p>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-slate-900">
          Мои задачи ({tasks.length})
        </h3>
        <a href="/tasks" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
          Все задачи →
        </a>
      </div>
      <div className="space-y-3">
        {displayTasks.map((task) => (
          <div
            key={task.id}
            className="p-4 border border-slate-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
            onClick={() => handleTaskClick(task)}
          >
            <div className="flex items-start justify-between mb-1">
              <p className="text-sm font-medium text-slate-900 flex-1">{task.title}</p>
              {(task.deadline === 'Сегодня' || task.deadline === 'Срочно') && (
                <Badge variant="warning" size="sm">
                  Сегодня
                </Badge>
              )}
            </div>
            {task.document && (
              <p className="text-xs text-slate-500">{task.document}</p>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
};
