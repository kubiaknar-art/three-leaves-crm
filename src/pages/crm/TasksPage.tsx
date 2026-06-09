import { useState } from 'react';
import { CheckCircle, Calendar, Plus } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { trpc } from '@/providers/trpc';

export default function TasksPage() {
  const [newTask, setNewTask] = useState('');
  const [dueDate, setDueDate] = useState('');
  const utils = trpc.useUtils();

  const { data: allTasks, isLoading } = trpc.crm.task.list.useQuery();

  const createTask = trpc.crm.task.create.useMutation({
    onSuccess: () => {
      setNewTask('');
      setDueDate('');
      utils.crm.task.list.invalidate();
      utils.crm.dashboard.stats.invalidate();
    },
  });

  const completeTask = trpc.crm.task.complete.useMutation({
    onSuccess: () => {
      utils.crm.task.list.invalidate();
      utils.crm.dashboard.stats.invalidate();
    },
  });

  const pending = allTasks?.filter((t) => t.status === 'pending') || [];
  const completed = allTasks?.filter((t) => t.status === 'completed') || [];

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-teal-950">Tasks</h1>
        <p className="text-teal-700/50 mt-1">Follow-ups and reminders</p>
      </div>

      {/* Add Task */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-4">
          <div className="flex gap-3">
            <Input
              placeholder="What needs doing?"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              className="rounded-lg border-teal-200 flex-1"
            />
            <Input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="rounded-lg border-teal-200 w-40"
            />
            <Button
              onClick={() => newTask && dueDate && createTask.mutate({ description: newTask, dueDate })}
              disabled={!newTask || !dueDate}
              className="bg-teal-700 hover:bg-teal-800 text-white rounded-lg"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Pending */}
      <div>
        <h2 className="text-sm font-semibold text-teal-700/50 uppercase tracking-wider mb-3">
          Pending ({pending.length})
        </h2>
        {isLoading ? (
          <p className="text-sm text-teal-700/40 py-4 text-center">Loading...</p>
        ) : pending.length === 0 ? (
          <Card className="border-0 shadow-sm">
            <CardContent className="py-8 text-center">
              <CheckCircle className="w-10 h-10 text-emerald-300 mx-auto mb-2" />
              <p className="text-sm text-teal-700/40">All caught up!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-2">
            {pending.map((task) => (
              <Card key={task.id} className="border-0 shadow-sm">
                <CardContent className="p-4 flex items-center gap-4">
                  <button
                    onClick={() => completeTask.mutate({ id: task.id })}
                    className="w-6 h-6 rounded-full border-2 border-teal-300 hover:border-teal-600 hover:bg-teal-100 flex-shrink-0 transition-colors"
                  />
                  <div className="flex-1">
                    <p className="text-sm text-teal-900">{task.description}</p>
                    <p className="text-xs text-teal-700/40 flex items-center gap-1 mt-0.5">
                      <Calendar className="w-3 h-3" />
                      Due {new Date(task.dueDate).toLocaleDateString('en-AU', { day: 'numeric', month: 'short' })}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Completed */}
      {completed.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-teal-700/50 uppercase tracking-wider mb-3">
            Completed ({completed.length})
          </h2>
          <div className="space-y-2 opacity-60">
            {completed.map((task) => (
              <Card key={task.id} className="border-0 shadow-sm">
                <CardContent className="p-4 flex items-center gap-4">
                  <CheckCircle className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm text-teal-900 line-through">{task.description}</p>
                    <p className="text-xs text-teal-700/40">Due {new Date(task.dueDate).toLocaleDateString('en-AU')}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
