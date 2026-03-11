"use client";

import { useState, useCallback, useMemo } from "react";
import { useLocalStorage, useIsClient } from "@/hooks/useLocalStorage";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TodoInput } from "@/components/TodoInput";
import { TodoList } from "@/components/TodoList";
import { TodoFooter } from "@/components/TodoFooter";
import type { Todo, FilterType } from "@/types/todo";

export function TodoApp() {
  const [todos, setTodos] = useLocalStorage<Todo[]>("todos", []);
  const isClient = useIsClient();
  const [filter, setFilter] = useState<FilterType>("all");
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());
  const [newlyAddedId, setNewlyAddedId] = useState<string | null>(null);

  const filteredTodos = useMemo(() => {
    switch (filter) {
      case "active":
        return todos.filter((t) => !t.completed || deletingIds.has(t.id));
      case "completed":
        return todos.filter((t) => t.completed || deletingIds.has(t.id));
      default:
        return todos;
    }
  }, [todos, filter, deletingIds]);

  const remainingCount = useMemo(
    () => todos.filter((t) => !t.completed).length,
    [todos]
  );

  const completedCount = useMemo(
    () => todos.filter((t) => t.completed).length,
    [todos]
  );

  const addTodo = useCallback(
    (text: string) => {
      const id = crypto.randomUUID();
      setTodos((prev) => [
        { id, text, completed: false, createdAt: Date.now() },
        ...prev,
      ]);
      setNewlyAddedId(id);
    },
    [setTodos]
  );

  const toggleTodo = useCallback(
    (id: string) => {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
      );
    },
    [setTodos]
  );

  const deleteTodo = useCallback((id: string) => {
    setDeletingIds((prev) => new Set(prev).add(id));
  }, []);

  const editTodo = useCallback(
    (id: string, newText: string) => {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
      );
    },
    [setTodos]
  );

  const clearCompleted = useCallback(() => {
    const completedIds = todos
      .filter((t) => t.completed)
      .map((t) => t.id);
    setDeletingIds((prev) => {
      const next = new Set(prev);
      completedIds.forEach((id) => next.add(id));
      return next;
    });
  }, [todos]);

  const handleAnimationEnd = useCallback(
    (id: string) => {
      if (deletingIds.has(id)) {
        setDeletingIds((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
        setTodos((prev) => prev.filter((t) => t.id !== id));
      }
      if (newlyAddedId === id) {
        setNewlyAddedId(null);
      }
    },
    [deletingIds, newlyAddedId, setTodos]
  );

  return (
    <div className="flex min-h-screen items-start justify-center px-4 pt-20 sm:pt-32 pb-24 font-sans">
      <div className="w-full max-w-2xl animate-fade-in relative">
        <header className="mb-12 flex items-center justify-between pl-2">
          <div className="flex flex-col gap-1">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground/90">
              Focus
            </h1>
            <p className="text-[15px] font-medium text-muted-foreground/80">
              What are we doing today?
            </p>
          </div>
          <ThemeToggle />
        </header>
        
        <main className="relative flex flex-col gap-6">
          <TodoInput onAdd={addTodo} />
          
          <div className="overflow-hidden rounded-3xl border border-border/40 bg-card/60 backdrop-blur-3xl shadow-[0_8px_30px_rgb(0,0,0,0.02)] transition-all">
            {!isClient ? (
              <div className="space-y-0 p-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 px-6 py-4"
                  >
                    <div className="skeleton-shimmer h-[22px] w-[22px] rounded-full" />
                    <div
                      className="skeleton-shimmer h-4 flex-1 rounded-full"
                      style={{ maxWidth: `${30 + i * 15}%` }}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <TodoList
                todos={filteredTodos}
                deletingIds={deletingIds}
                newlyAddedId={newlyAddedId}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
                onAnimationEnd={handleAnimationEnd}
              />
            )}
            
            {isClient && todos.length > 0 && (
              <TodoFooter
                remainingCount={remainingCount}
                completedCount={completedCount}
                totalCount={todos.length}
                filter={filter}
                onFilterChange={setFilter}
                onClearCompleted={clearCompleted}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
