"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Roadmap, Task } from "@/content/roadmap-types";
import { createClient } from "@/lib/supabase/client";

type Selected = { task: Task; stageTitle: string };

type Props = {
  roadmap: Roadmap;
  isLoggedIn: boolean;
  initialCompleted: string[];
};

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mt-2">{children}</div>
    </div>
  );
}

export default function RoadmapView({
  roadmap,
  isLoggedIn,
  initialCompleted,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Selected | null>(null);
  const [completed, setCompleted] = useState<string[]>(initialCompleted);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Lets "Do these first" show task titles instead of ids
  const taskTitles: Record<string, string> = {};
  roadmap.stages.forEach((stage) => {
    stage.tasks.forEach((task) => {
      taskTitles[task.id] = task.title;
    });
  });

  const allTasks = roadmap.stages.flatMap((stage) => stage.tasks);
  const totalTasks = allTasks.length;
  const completedCount = allTasks.filter((task) =>
    completed.includes(task.id),
  ).length;
  // The first task that is not done yet
  const nextTaskId = allTasks.find((task) => !completed.includes(task.id))?.id;

  function openTask(task: Task, stageTitle: string) {
    setSaveError(null);
    setSelected({ task, stageTitle });
    dialogRef.current?.showModal();
  }

  function closeTask() {
    dialogRef.current?.close();
  }

  async function toggleDone(task: Task) {
    if (!isLoggedIn || saving) return;

    setSaving(true);
    setSaveError(null);

    const supabase = createClient();
    const isDone = completed.includes(task.id);

    const { error } = isDone
      ? await supabase
          .from("task_progress")
          .delete()
          .eq("business_slug", roadmap.businessSlug)
          .eq("task_id", task.id)
      : await supabase.from("task_progress").insert({
          business_slug: roadmap.businessSlug,
          task_id: task.id,
        });

    setSaving(false);

    // Code 23505 means "this row already exists", which is fine
    if (error && error.code !== "23505") {
      setSaveError("Could not save. Please try again.");
      return;
    }

    setCompleted(
      isDone ? completed.filter((id) => id !== task.id) : [...completed, task.id],
    );
  }

  const selectedDone = selected ? completed.includes(selected.task.id) : false;

  return (
    <div className="relative">
      {/* Progress summary */}
      <div className="mx-auto mb-14 max-w-md">
        {isLoggedIn ? (
          <div>
            <p className="text-sm text-muted">
              <span className="font-semibold text-ink">{completedCount}</span>{" "}
              of {totalTasks} tasks done
            </p>
            <div
              role="progressbar"
              aria-label="Roadmap progress"
              aria-valuemin={0}
              aria-valuemax={totalTasks}
              aria-valuenow={completedCount}
              className="mt-2 h-2 overflow-hidden rounded-full bg-surface"
            >
              <div
                className="h-full rounded-full bg-brand-400 transition-all duration-500"
                style={{ width: `${(completedCount / totalTasks) * 100}%` }}
              />
            </div>
          </div>
        ) : (
          <p className="rounded-xl border border-line bg-surface px-4 py-3 text-center text-sm text-muted">
            <Link
              href="/login"
              className="font-semibold text-ink underline underline-offset-4 hover:text-brand-400"
            >
              Log in
            </Link>{" "}
            or{" "}
            <Link
              href="/signup"
              className="font-semibold text-ink underline underline-offset-4 hover:text-brand-400"
            >
              create an account
            </Link>{" "}
            to track your progress.
          </p>
        )}
      </div>

      {/* The vertical line down the middle (left edge on phones) */}
      <div
        aria-hidden="true"
        className="absolute top-24 bottom-0 left-4 w-px -translate-x-1/2 bg-line sm:left-1/2"
      />

      <ol className="relative space-y-16">
        {roadmap.stages.map((stage, stageIndex) => {
          const stageDone = stage.tasks.filter((task) =>
            completed.includes(task.id),
          ).length;

          return (
            <li key={stage.id}>
              {/* Stage card */}
              <div className="relative pl-12 sm:pl-0">
                <span
                  aria-hidden="true"
                  className="absolute top-8 left-4 h-px w-8 bg-brand-400 sm:hidden"
                />
                <div className="relative z-10 rounded-2xl border border-brand-400/60 bg-surface px-5 py-4 sm:mx-auto sm:max-w-md sm:text-center">
                  <p className="text-xs font-semibold tracking-wide text-brand-400 uppercase">
                    Stage {stageIndex + 1}
                    {isLoggedIn && (
                      <span className="text-muted">
                        {" "}
                        · {stageDone}/{stage.tasks.length} done
                      </span>
                    )}
                  </p>
                  <h2 className="mt-1 text-xl font-semibold">{stage.title}</h2>
                  <p className="mt-1 text-sm text-muted">{stage.summary}</p>
                </div>
              </div>

              {/* Tasks branching off the line */}
              <ul className="mt-6 space-y-4">
                {stage.tasks.map((task, taskIndex) => {
                  const onRight = taskIndex % 2 === 0;
                  const done = completed.includes(task.id);
                  const isNext = isLoggedIn && task.id === nextTaskId;

                  let borderClass = "border-line hover:border-brand-400/50";
                  if (isNext) borderClass = "border-brand-400";
                  else if (done) borderClass = "border-brand-400/40";

                  return (
                    <li key={task.id} className="relative pl-12 sm:pl-0">
                      {/* Dot on the line (filled when done) */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-1/2 left-4 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand-400 sm:left-1/2 ${
                          done ? "bg-brand-400" : "bg-canvas"
                        }`}
                      />
                      {/* Connector on phones */}
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 left-4 h-px w-8 bg-line sm:hidden"
                      />
                      {/* Connector on larger screens */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-1/2 hidden h-px w-12 bg-line sm:block ${
                          onRight ? "left-1/2" : "right-1/2"
                        }`}
                      />

                      <div
                        className={
                          onRight
                            ? "sm:ml-auto sm:w-1/2 sm:pl-12"
                            : "sm:flex sm:w-1/2 sm:justify-end sm:pr-12"
                        }
                      >
                        <button
                          type="button"
                          aria-haspopup="dialog"
                          onClick={() => openTask(task, stage.title)}
                          className={`w-full max-w-sm rounded-xl border bg-surface px-4 py-3 text-left transition duration-200 hover:-translate-y-0.5 hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400 ${borderClass}`}
                        >
                          <span className="flex items-start justify-between gap-3">
                            <span className="font-semibold">{task.title}</span>
                            {done && (
                              <span
                                aria-hidden="true"
                                className="text-brand-400"
                              >
                                ✓
                              </span>
                            )}
                          </span>
                          <span className="mt-1 block text-sm text-muted">
                            {task.estimatedTime} · {task.difficulty}
                          </span>
                          {done && <span className="sr-only">Completed</span>}
                          {isNext && !done && (
                            <span className="mt-2 inline-block rounded-full bg-brand-400 px-2.5 py-0.5 text-xs font-semibold text-canvas">
                              Next up
                            </span>
                          )}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ol>

      {/* Details panel: slides in when a task is clicked */}
      <dialog
        ref={dialogRef}
        aria-labelledby="task-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          // Clicking the dark area outside the panel closes it
          if (event.target === dialogRef.current) closeTask();
        }}
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-lg overflow-y-auto border-l border-line bg-surface p-0 text-ink backdrop:bg-black/60"
      >
        {selected && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-brand-400">
                  {selected.stageTitle}
                </p>
                <h2 id="task-title" className="mt-1 text-2xl font-semibold">
                  {selected.task.title}
                </h2>
                <p className="mt-1 text-sm text-muted">
                  {selected.task.estimatedTime} · {selected.task.difficulty}
                </p>
              </div>
              <button
                type="button"
                onClick={closeTask}
                className="shrink-0 rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
              >
                Close
              </button>
            </div>

            {/* Mark as done */}
            <div className="mt-6">
              {isLoggedIn ? (
                <button
                  type="button"
                  onClick={() => toggleDone(selected.task)}
                  disabled={saving}
                  className={`w-full rounded-full px-6 py-3 font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400 ${
                    selectedDone
                      ? "border border-brand-400 text-brand-400 hover:bg-surface-hover"
                      : "bg-brand-400 text-canvas hover:bg-brand-300"
                  }`}
                >
                  {saving
                    ? "Saving…"
                    : selectedDone
                      ? "✓ Done · Undo"
                      : "Mark as done"}
                </button>
              ) : (
                <p className="rounded-xl border border-line px-4 py-3 text-sm text-muted">
                  <Link
                    href="/login"
                    className="font-semibold text-ink underline underline-offset-4 hover:text-brand-400"
                  >
                    Log in
                  </Link>{" "}
                  or{" "}
                  <Link
                    href="/signup"
                    className="font-semibold text-ink underline underline-offset-4 hover:text-brand-400"
                  >
                    create an account
                  </Link>{" "}
                  to save your progress.
                </p>
              )}
              {saveError && (
                <p role="alert" className="mt-2 text-sm text-red-400">
                  {saveError}
                </p>
              )}
            </div>

            <div className="mt-8 space-y-6">
              <p>
                <span className="font-semibold text-brand-400">Goal: </span>
                {selected.task.objective}
              </p>
              <p className="text-muted">{selected.task.description}</p>

              {selected.task.prerequisites &&
                selected.task.prerequisites.length > 0 && (
                  <Block title="Do these first">
                    <ul className="list-disc space-y-1 pl-5 text-muted">
                      {selected.task.prerequisites.map((id) => (
                        <li key={id}>{taskTitles[id] ?? id}</li>
                      ))}
                    </ul>
                  </Block>
                )}

              <Block title="What to do">
                <ol className="list-decimal space-y-2 pl-5 text-muted">
                  {selected.task.instructions.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </Block>

              {selected.task.tools && selected.task.tools.length > 0 && (
                <Block title="Tools">
                  <ul className="flex flex-wrap gap-2">
                    {selected.task.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-full border border-line px-3 py-1 text-sm text-muted"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </Block>
              )}

              <Block title="Expected result">
                <p className="text-muted">{selected.task.expectedOutput}</p>
              </Block>

              <Block title="Common mistakes">
                <ul className="list-disc space-y-1 pl-5 text-muted">
                  {selected.task.commonMistakes.map((mistake) => (
                    <li key={mistake}>{mistake}</li>
                  ))}
                </ul>
              </Block>

              {selected.task.tips && selected.task.tips.length > 0 && (
                <Block title="Tips">
                  <ul className="list-disc space-y-1 pl-5 text-muted">
                    {selected.task.tips.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </Block>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}