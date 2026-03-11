"use client";

import { useState, useRef, useEffect, type KeyboardEvent } from "react";
import type { Todo } from "@/types/todo";

interface TodoItemProps {
  todo: Todo;
  isDeleting: boolean;
  isNew: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
  onAnimationEnd: (id: string) => void;
}

export function TodoItem({
  todo,
  isDeleting,
  isNew,
  onToggle,
  onDelete,
  onEdit,
  onAnimationEnd,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  function handleSave() {
    const trimmed = editText.trim();
    if (trimmed) {
      onEdit(todo.id, trimmed);
    } else {
      onDelete(todo.id);
    }
    setIsEditing(false);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      setEditText(todo.text);
      setIsEditing(false);
    }
  }

  function handleDoubleClick() {
    setEditText(todo.text);
    setIsEditing(true);
  }

  const animationClass = isDeleting
    ? "animate-todo-exit overflow-hidden"
    : isNew
      ? "animate-todo-enter"
      : "";

  return (
    <li
      className={`group flex items-center gap-4 px-6 py-4 transition-colors duration-300 hover:bg-muted/30 border-b border-border/40 last:border-0 ${animationClass}`}
      onAnimationEnd={() => onAnimationEnd(todo.id)}
    >
      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSave}
          aria-label="Edit todo"
          className="flex-1 rounded-md border border-accent/30 bg-background/50 px-3 py-1.5 text-[16px] text-foreground shadow-sm focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
        />
      ) : (
        <>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            aria-label={`Mark "${todo.text}" as ${todo.completed ? "incomplete" : "complete"}`}
            className="todo-checkbox"
          />
          <span
            onDoubleClick={handleDoubleClick}
            className={`flex-1  cursor-default select-none text-[16px] leading-relaxed transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${todo.completed
              ? "text-muted-foreground line-through decoration-muted-foreground/30 opacity-60"
              : "text-foreground"
              }`}
          >
            {todo.text}
          </span>
          <button
            onClick={() => onDelete(todo.id)}
            aria-label={`Delete "${todo.text}"`}
            className="shrink-0 rounded-full p-2 text-muted-foreground/50 opacity-0 transition-all duration-300 hover:bg-destructive/10 hover:text-destructive focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring group-hover:opacity-100 active:scale-95"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </>
      )}
    </li>
  );
}
