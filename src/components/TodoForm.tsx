import { Button, TextField } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import React, { Dispatch, SetStateAction, useState } from "react";
import TodoTypes from "../todo";
import TodoService from "../TodoService";

interface Proptypes {
  setTodos: Dispatch<SetStateAction<TodoTypes[]>>;
}

const useStyles = makeStyles({
  formWrapper: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    padding: 12,
    gap: 12,
  },
  field: {
    marginRight: 12,
    marginBottom: 8,
    minWidth: 200,
  },
  button: {
    marginLeft: 8,
    height: 40,
  },
});

const TodoForm: React.FC<Proptypes> = ({ setTodos }) => {
  const classes = useStyles();
  const [title, setTitle] = useState<string>("");
  const [dueDate, setDueDate] = useState<string>("");

  const handleAddTodo = () => {
    if (title.trim() && dueDate.trim()) {
      const newTodo: TodoTypes = {
        id: Math.random(),
        title,
        dueDate,
        completed: false,
      };
      TodoService.addTodos(newTodo);
      setTodos((prevTodos) => [...prevTodos, newTodo]);
      setTitle("");
      setDueDate("");
    }
  };

  return (
    <div className={classes.formWrapper}>
      <TextField
        className={classes.field}
        label="Todo Title"
        variant="outlined"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <TextField
        className={classes.field}
        label="Due Date"
        variant="outlined"
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        InputLabelProps={{ shrink: true }}
      />
      <Button
        className={classes.button}
        variant="contained"
        color="primary"
        onClick={handleAddTodo}
      >
        Add Todo
      </Button>
    </div>
  );
};

export default TodoForm;
