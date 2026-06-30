"use client";

import { useState } from "react";
import { Plus, Bell, Calendar as CalIcon, Flag } from "lucide-react";
import { toast } from "sonner";
import type { Priority, Task } from "@/lib/tasks";

interface Props {
  onAdd: (t: Task) => void;
}

function isoLocalNowPlus(mins: number) {
  const d = new Date(Date.now() + mins * 60000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function TaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueAt, setDueAt] = useState(isoLocalNowPlus(60));
  const [reminderMinutes, setReminderMinutes] = useState(10);
  const [priority, setPriority] = useState<Priority>("medium");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Please enter a task title");
      return;
    }
    if (!dueAt) {
      toast.error("Please pick a due date");
      return;
    }
    onAdd({
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim() || undefined,
      dueAt: new Date(dueAt).toISOString(),
      reminderMinutes,
      priority,
      completed: false,
      createdAt: new Date().toISOString(),
    });
    setTitle("");
    setDescription("");
    setDueAt(isoLocalNowPlus(60));
    setReminderMinutes(10);
    setPriority("medium");
  }

  return (
    <form
      onSubmit={submit}
      className="card-3d card-3d-hover rounded-2xl border border-border p-4 sm:p-6 space-y-4"
    >
      <div>
        <label htmlFor="task-title" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          New task
        </label>
        <input
          id="task-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          required
          className="mt-1 w-full rounded-lg bg-surface/60 border border-border px-3 py-2 text-lg font-semibold outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/60"
        />
      </div>

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Add details (optional)"
        rows={2}
        className="w-full resize-none rounded-lg bg-surface/60 border border-border px-3 py-2 text-base sm:text-sm outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground/60"
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="flex flex-col gap-1">
          <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
            <CalIcon className="h-3 w-3" /> Due
          </span>
          <input
            type="datetime-local"
            value={dueAt}
            onChange={(e) => setDueAt(e.target.value)}
            className="rounded-lg bg-surface/60 border border-border px-3 py-2 text-base sm:text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
            <Bell className="h-3 w-3" /> Remind before
          </span>
          <select
            value={reminderMinutes}
            onChange={(e) => setReminderMinutes(Number(e.target.value))}
            className="rounded-lg bg-surface/60 border border-border px-3 py-2 text-base sm:text-sm outline-none focus:ring-2 focus:ring-ring"
          >
            <option value={0}>At due time</option>
            <option value={5}>5 minutes</option>
            <option value={10}>10 minutes</option>
            <option value={30}>30 minutes</option>
            <option value={60}>1 hour</option>
            <option value={1440}>1 day</option>
          </select>
        </label>
        <label className="flex flex-col gap-1">
          <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
            <Flag className="h-3 w-3" /> Priority
          </span>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="rounded-lg bg-surface/60 border border-border px-3 py-2 text-base sm:text-sm outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
      </div>

      <button
        type="submit"
        className="btn-3d inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold w-full sm:w-auto"
      >
        <Plus className="h-4 w-4" /> Add task
      </button>
    </form>
  );
}
