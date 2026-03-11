"use client";

import { useState, type KeyboardEvent } from "react";

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState("");

  function handleSubmit() {
    const trimmed = text.trim();
    if (trimmed) {
      onAdd(trimmed);
      setText("");
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      handleSubmit();
    }
  }

  return (
    <div className="relative group flex items-center shadow-[0_4px_24px_rgba(0,0,0,0.04)] rounded-full transition-all duration-300 focus-within:shadow-[0_8px_32px_rgba(0,0,0,0.08)] bg-card border border-border/80 hover:border-border-focus">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="What needs to be done?"
        autoFocus
        className="flex-1 bg-transparent px-6 py-4 text-[16px] text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-0"
      />
      <button
        onClick={handleSubmit}
        disabled={!text.trim()}
        className="mr-2 shrink-0 rounded-full bg-primary/95 text-primary-foreground px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:bg-primary active:scale-95 disabled:opacity-0 disabled:scale-90 disabled:pointer-events-none"
      >
        Add
      </button>
    </div>
  );
}
