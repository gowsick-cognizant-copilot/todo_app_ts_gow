import Button from "@material-ui/core/Button";
import Checkbox from "@material-ui/core/Checkbox";
import { makeStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import { useState } from "react";
import useTodoRowVariant from "../hooks/useTodoRowVariant";
import TodoTypes from "../todo";
import TodoService from "../TodoService";
import TodoForm from "./TodoForm";

const useStyles = makeStyles({
  todoContainer: {
    maxWidth: 900,
    margin: "24px auto",
    padding: 16,
    background: "#fafafa",
    borderRadius: 8,
    boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
  },
  formWrapper: {
    marginBottom: 12,
  },
  items: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "10px 12px",
    borderBottom: "1px solid #eee",
  },
  row: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontSize: 16,
  },
  date: {
    width: 120,
    color: "#666",
    fontSize: 13,
  },
  completed: {
    flex: 1,
    fontSize: 16,
    color: "#999",
  },
  actionButton: {
    marginLeft: 8,
  },
  // row background variants
  completedRow: {
    background: "#e6ffed",
  },
  overdueRow: {
    background: "#ffecec",
  },
  dueTodayRow: {
    background: "#fff9e6",
  },
});

const TodoList = () => {
  const [todos, setTodos] = useState<TodoTypes[]>(TodoService.getTodos());
  const [editId, setEditId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState<string>("");
  const [editDate, setEditDate] = useState<string>("");

  // edit actions handler functions
  const handleEdit = (id: number, title: string, dueDate: string) => {
    setEditId(id);
    setEditTitle(title);
    setEditDate(dueDate);
  };

  const handleEditCancel = () => {
    setEditId(null);
    setEditTitle("");
    setEditDate("");
  };

  const handleEditSave = (id: number) => {
    if (editTitle.trim() !== "" && editDate.trim() !== "") {
      const updateTodo = TodoService.updateTodo({
        id,
        title: editTitle,
        dueDate: editDate,
        completed: false,
      });

      setTodos((prevTodos) =>
        prevTodos.map((t) => (t.id === id ? updateTodo : t))
      );

      handleEditCancel();
    } else {
      alert("Title and Due Date cannot be empty.");
    }
  };

  const handleDeleteTodo = (id: number) => {
    TodoService.deleteTodo(id);
    setTodos((prevTodos) => prevTodos.filter((t) => t.id !== id));
  };

  const handleToggleComplete = (id: number) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    const updatedTodo = TodoService.updateTodo({
      ...todo,
      completed: !todo.completed,
    });
    setTodos((prev) => prev.map((t) => (t.id === id ? updatedTodo : t)));
  };

  const classes = useStyles();
  const { getRowVariant } = useTodoRowVariant();

  return (
    <div className={classes.todoContainer}>
      <div className={classes.formWrapper}>
        {/* Todo input component */ <TodoForm setTodos={setTodos} />}
      </div>

      {todos.map((todo: TodoTypes) => {
        const variant = getRowVariant(todo);
        const rowClass = `${classes.items} ${
          variant === "completed"
            ? classes.completedRow
            : variant === "overdue"
            ? classes.overdueRow
            : variant === "dueToday"
            ? classes.dueTodayRow
            : ""
        }`;

        return (
          <div className={rowClass} key={todo.id}>
            {editId === todo.id ? (
              <div className={classes.row}>
                <Checkbox
                  checked={todo.completed}
                  onChange={() => handleToggleComplete(todo.id)}
                  color="primary"
                />
                <TextField
                  label="Todo Title"
                  variant="outlined"
                  value={editTitle}
                  type="text"
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <TextField
                  label="Due Date"
                  type="date"
                  variant="outlined"
                  value={editDate}
                  onChange={(e) => setEditDate(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
                <Button
                  className={classes.actionButton}
                  variant="contained"
                  color="primary"
                  onClick={() => handleEditSave(todo.id)}
                >
                  Save
                </Button>

                <Button
                  className={classes.actionButton}
                  variant="contained"
                  color="primary"
                  onClick={() => handleEditCancel()}
                >
                  Cancel
                </Button>
              </div>
            ) : (
              <div className={classes.row}>
                <Checkbox
                  checked={todo.completed}
                  onChange={() => handleToggleComplete(todo.id)}
                  color="primary"
                />
                <span
                  className={todo.completed ? classes.completed : classes.title}
                >
                  {todo.title}
                </span>
                <span className={classes.date}>{todo.dueDate}</span>
                <Button
                  className={classes.actionButton}
                  variant="contained"
                  color="primary"
                  onClick={() => handleEdit(todo.id, todo.title, todo.dueDate)}
                >
                  Edit
                </Button>
              </div>
            )}

            <Button
              className={classes.actionButton}
              variant="contained"
              color="secondary"
              onClick={() => handleDeleteTodo(todo.id)}
            >
              Delete
            </Button>
          </div>
        );
      })}
    </div>
  );
};

export default TodoList;
