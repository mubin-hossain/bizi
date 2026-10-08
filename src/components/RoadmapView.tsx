"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Roadmap, Task } from "@/content/roadmap-types";

type Selected = { task: Task; stageTitle: string };

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mt-2">{children}</div>
    </div>
  );
}

export default function RoadmapView({ roadmap }: { roadmap: Roadmap }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Selected | null>(null);

  // Lets "Do these first" show task titles instead of ids
  const taskTitles: Record<string, string> = {};
  roadmap.stages.forEach((stage) => {
    stage.tasks.forEach((task) => {
      taskTitles[task.id] = task.title;
    });
  });

  function openTask(task: Task, stageTitle: string) {
    setSelected({ task, stageTitle });
    dialogRef.current?.showModal();
  }

  function closeTask() {
    dialogRef.current?.close();
  }

  return (
    <div className="relative">
      {/* The vertical line down the middle (left edge on phones) */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-4 w-px -translate-x-1/2 bg-line sm:left-1/2"
      />

      <ol className="relative space-y-16">
        {roadmap.stages.map((stage, stageIndex) => (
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
                </p>
                <h2 className="mt-1 text-xl font-semibold">{stage.title}</h2>
                <p className="mt-1 text-sm text-muted">{stage.summary}</p>
              </div>
            </div>

            {/* Tasks branching off the line */}
            <ul className="mt-6 space-y-4">
              {stage.tasks.map((task, taskIndex) => {
                const onRight = taskIndex % 2 === 0;
                return (
                  <li key={task.id} className="relative pl-12 sm:pl-0">
                    {/* Dot on the line */}
                    <span
                      aria-hidden="true"
                      className="absolute top-1/2 left-4 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand-400 bg-canvas sm:left-1/2"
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
                        className="w-full max-w-sm rounded-xl border border-line bg-surface px-4 py-3 text-left transition duration-200 hover:-translate-y-0.5 hover:border-brand-400/50 hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
                      >
                        <span className="block font-semibold">{task.title}</span>
                        <span className="mt-1 block text-sm text-muted">
                          {task.estimatedTime} · {task.difficulty}
                        </span>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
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

            <div className="mt-6 space-y-6">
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