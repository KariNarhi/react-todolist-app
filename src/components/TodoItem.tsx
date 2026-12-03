import type { Todo, TodoId } from "../types";

interface Props {
  todo: Todo;
  markComplete: (id: TodoId) => void;
  delTodo: (id: TodoId) => void;
}

function TodoItem({ todo, markComplete, delTodo }: Props) {
  const { id, title, completed } = todo;

  return (
    <li
      className={`todo-item d-flex align-items-center gap-3${
        completed ? " is-done" : ""
      }`}
    >
      <input
        type="checkbox"
        className="form-check-input app-check"
        checked={completed}
        onChange={() => markComplete(id)}
        aria-label={`Mark "${title}" as complete`}
      />
      <span className="todo-title flex-grow-1">{title}</span>
      <button
        type="button"
        className="btn btn-clear btn-delete"
        onClick={() => delTodo(id)}
        aria-label={`Delete "${title}"`}
      >
        ×
      </button>
    </li>
  );
}

export default TodoItem;
