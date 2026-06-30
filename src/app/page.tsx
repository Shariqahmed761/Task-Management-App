"use client";

import { useEffect, useMemo, useState } from "react";
import { Sparkles, ListTodo, Bell, BellOff, BellRing, Layers } from "lucide-react";
import { toast } from "sonner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TaskForm } from "@/components/TaskForm";
import { TaskItem } from "@/components/TaskItem";
import {
  loadTasks,
  saveTasks,
  notify,
  notifPermission,
  requestNotifPermission,
  type Task,
} from "@/lib/tasks";

type Filter = "all" | "active" | "completed";
type PermState = NotificationPermission | "unsupported";

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [hydrated, setHydrated] = useState(false);
  const [perm, setPerm] = useState<PermState>("default");

  useEffect(() => {
    setTasks(loadTasks());
    setHydrated(true);
    setPerm(notifPermission());
  }, []);

  useEffect(() => {
    if (hydrated) saveTasks(tasks);
  }, [tasks, hydrated]);

  // reminder loop — runs every 15s
  useEffect(() => {
    const tick = () => {
      const now = Date.now();
      setTasks((prev) => {
        let changed = false;
        const next = prev.map((t) => {
          if (t.completed || t.notified) return t;
          const remindAt = new Date(t.dueAt).getTime() - t.reminderMinutes * 60000;
          if (now >= remindAt) {
            const body = t.description || "Due " + new Date(t.dueAt).toLocaleString();
            const sent = notify("⏰ " + t.title, body);
            // Always show an in-app toast so reminders work even when
            // browser notifications are blocked (e.g. inside preview iframes).
            toast(`⏰ ${t.title}`, { description: body, duration: 10000 });
            if (!sent && typeof window !== "undefined") {
              // gentle audio cue
              try {
                const Ctx = (window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext }).AudioContext ||
                  (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
                if (Ctx) {
                  const ctx = new Ctx();
                  const o = ctx.createOscillator();
                  const g = ctx.createGain();
                  o.frequency.value = 880;
                  o.connect(g);
                  g.connect(ctx.destination);
                  g.gain.setValueAtTime(0.001, ctx.currentTime);
                  g.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.02);
                  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
                  o.start();
                  o.stop(ctx.currentTime + 0.4);
                }
              } catch {
                /* ignore */
              }
            }
            changed = true;
            return { ...t, notified: true };
          }
          return t;
        });
        return changed ? next : prev;
      });
    };
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  const addTask = (t: Task) => setTasks((prev) => [t, ...prev]);
  const toggle = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  const del = (id: string) => setTasks((prev) => prev.filter((t) => t.id !== id));

  const enableNotifications = async () => {
    const result = await requestNotifPermission();
    setPerm(result);
    if (result === "granted") {
      toast.success("Notifications enabled");
      notify("Taskly", "You'll get reminders here ✨");
    } else if (result === "denied") {
      toast.error("Notifications blocked. Update your browser site settings to allow them.");
    } else if (result === "unsupported") {
      toast.error("This browser doesn't support notifications. In-app reminders will still work.");
    }
  };

  const filtered = useMemo(() => {
    const sorted = [...tasks].sort(
      (a, b) => new Date(a.dueAt).getTime() - new Date(b.dueAt).getTime(),
    );
    if (filter === "active") return sorted.filter((t) => !t.completed);
    if (filter === "completed") return sorted.filter((t) => t.completed);
    return sorted;
  }, [tasks, filter]);

  const stats = useMemo(
    () => ({
      total: tasks.length,
      active: tasks.filter((t) => !t.completed).length,
      done: tasks.filter((t) => t.completed).length,
    }),
    [tasks],
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 scene-3d">
        <section className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs font-medium text-muted-foreground card-3d">
            <Sparkles className="h-3 w-3 text-primary shrink-0" /> Reminders that actually remind you
          </span>
          <h1 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] sm:leading-[1.05] px-2">
            Plan your day in{" "}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: "var(--gradient-primary)" }}>
              three dimensions
            </span>
          </h1>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground px-2">
            Add tasks with due dates and let Taskly ping you before they're due.
          </p>
        </section>

        {/* Notification permission banner */}
        <section className="max-w-2xl mx-auto mb-8">
          {perm === "granted" ? (
            <div className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface/60 px-4 py-3 text-xs text-muted-foreground card-3d text-center">
              <BellRing className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>Browser notifications are on. You'll get reminders even when this tab is in the background.</span>
            </div>
          ) : perm === "denied" ? (
            <div className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface/60 px-4 py-3 text-xs text-muted-foreground card-3d text-center">
              <BellOff className="h-3.5 w-3.5 shrink-0" />
              <span>Notifications are blocked. In-app reminders will still appear. Allow notifications in your browser site settings to also get system alerts.</span>
            </div>
          ) : perm === "unsupported" ? (
            <div className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface/60 px-4 py-3 text-xs text-muted-foreground card-3d text-center">
              <BellOff className="h-3.5 w-3.5 shrink-0" />
              <span>This browser doesn't support system notifications. In-app reminders will still work.</span>
            </div>
          ) : (
            <button
              onClick={enableNotifications}
              className="btn-3d w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold"
            >
              <Bell className="h-4 w-4 shrink-0" /> Enable reminder notifications
            </button>
          )}
        </section>

        <section id="features" className="grid grid-cols-3 gap-2 sm:gap-4 mb-10 max-w-2xl mx-auto">
          {[
            { icon: ListTodo, label: "Total", value: stats.total },
            { icon: Layers, label: "Active", value: stats.active },
            { icon: Bell, label: "Done", value: stats.done },
          ].map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="card-3d card-3d-hover rounded-2xl border border-border p-3 sm:p-4 text-center"
            >
              <Icon className="h-4 w-4 mx-auto text-primary" />
              <div className="mt-1 text-xl sm:text-2xl font-bold">{value}</div>
              <div className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">{label}</div>
            </div>
          ))}
        </section>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-6 sm:gap-8 items-start">
          <div className="lg:sticky lg:top-24">
            <TaskForm onAdd={addTask} />
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 className="text-lg sm:text-xl font-bold">Your tasks</h2>
              <div className="inline-flex rounded-xl border border-border bg-surface/60 p-1 card-3d">
                {(["all", "active", "completed"] as Filter[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-2.5 sm:px-3 py-1.5 text-xs font-semibold rounded-lg capitalize transition-all ${
                      filter === f
                        ? "btn-3d"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="card-3d rounded-2xl border border-dashed border-border p-8 sm:p-12 text-center text-muted-foreground">
                <ListTodo className="h-10 w-10 mx-auto mb-3 opacity-50 animate-float-slow" />
                <p className="font-medium">No tasks here yet</p>
                <p className="text-sm">Add your first task to get started.</p>
              </div>
            ) : (
              <ul className="space-y-3">
                {filtered.map((t) => (
                  <TaskItem key={t.id} task={t} onToggle={toggle} onDelete={del} />
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
