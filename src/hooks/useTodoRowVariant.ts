import { useCallback, useMemo } from "react";
import TodoTypes from "../todo";

export default function useTodoRowVariant() {
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const getRowVariant = useCallback(
    (todo: TodoTypes) => {
      if (todo.completed) return "completed";
      if (todo.dueDate > today) return "upcoming";
      if (todo.dueDate < today) return "overdue";
      if (todo.dueDate === today) return "dueToday";
      return "upcoming";
    },
    [today]
  );

  return { getRowVariant, today };
}
