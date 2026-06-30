"use client";

import { Check, Trash2, Clock, Bell } from "lucide-react";
import type { Task } from "@/lib/tasks";

interface Props {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const priorityStyles: Record<Task["priority"], string> = {
  low: "bg-accent/20 text-accent-foreground border-accent/30",
  medium: "bg-primary/15 text-primary border-primary/30",
  high: "bg-destructive/15 text-destructive border-destructive/30",
};

function formatDue(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function relative(iso: string) {
  const diff = new Date(iso).getTime() - Date.now();
  const abs = Math.abs(diff);
  const mins = Math.round(abs / 60000);
  if (mins < 60) return diff >= 0 ? `in ${mins}m` : `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 48) return diff >= 0 ? `in ${hrs}h` : `${hrs}h ago`;
  const days = Math.round(hrs / 24);
  return diff >= 0 ? `in ${days}d` : `${days}d ago`;
}

export function TaskItem({ task, onToggle, onDelete }: Props) {
  const overdue = !task.completed && new Date(task.dueAt).getTime() < Date.now();
  return (
    <li
      className={`card-3d card-3d-hover animate-pop-in rounded-2xl border border-border p-4 sm:p-5 flex items-start gap-3 sm:gap-4 ${
        task.completed ? "opacity-60" : ""
      }`}
    >
      <button
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Mark incomplete" : "Mark complete"}
        className={`mt-0.5 inline-flex h-9 w-9 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
          task.completed
            ? "bg-primary border-primary text-primary-foreground"
            : "border-border hover:border-primary"
        }`}
      >
        {task.completed && <Check className="h-4 w-4" />}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3">
          <h3 className={`font-semibold leading-snug break-words ${task.completed ? "line-through" : ""}`}>
            {task.title}
          </h3>
          <span
            className={`shrink-0 text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${priorityStyles[task.priority]}`}
          >
            {task.priority}
          </span>
        </div>
        {task.description && (
          <p className="mt-1 text-sm text-muted-foreground break-words">{task.description}</p>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className={`inline-flex items-center gap-1 ${overdue ? "text-destructive font-semibold" : ""}`}>
            <Clock className="h-3 w-3 shrink-0" />
            {formatDue(task.dueAt)} · {relative(task.dueAt)}
          </span>
          <span className="inline-flex items-center gap-1">
            <Bell className="h-3 w-3 shrink-0" />
            {task.reminderMinutes === 0 ? "at due time" : `${task.reminderMinutes}m before`}
          </span>
        </div>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </li>
  );
}
