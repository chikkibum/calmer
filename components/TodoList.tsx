"use client";

import { TodoItem } from "@/components/TodoItem";
import type { Todo } from "@/types/todo";

interface TodoListProps {
  todos: Todo[];
  deletingIds: Set<string>;
  newlyAddedId: string | null;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
  onAnimationEnd: (id: string) => void;
}

export function TodoList({
  todos,
  deletingIds,
  newlyAddedId,
  onToggle,
  onDelete,
  onEdit,
  onAnimationEnd,
}: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-20 text-muted-foreground/70 animate-fade-in">
        <div className="mb-4 h-16 w-16 rounded-3xl bg-muted/50 flex items-center justify-center rotate-3 backdrop-blur-sm border border-border/40 shadow-sm">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 20h9" />
            <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
          </svg>
        </div>
        <p className="text-[15px] font-medium text-center max-w-[200px] leading-relaxed">
          It's quiet here.
          <br/>
          Add a task to start focusing.
        </p>
      </div>
    );
  }

  return (
    <ul role="list" className="overflow-hidden">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          isDeleting={deletingIds.has(todo.id)}
          isNew={todo.id === newlyAddedId}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          onAnimationEnd={onAnimationEnd}
        />
      ))}
    </ul>
  );
}
