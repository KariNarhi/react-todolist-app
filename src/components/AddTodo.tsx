import { useState } from "react";
import type { FormEvent, ChangeEvent } from "react";

interface Props {
  addTodo: (title: string) => void;
}

function AddTodo({ addTodo }: Props) {
  const [title, setTitle] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    addTodo(trimmed);
    setTitle("");
  };

  const onChange = (e: ChangeEvent<HTMLInputElement>) =>
    setTitle(e.target.value);

  return (
    <form onSubmit={onSubmit} className="d-flex gap-2 mb-4">
      <input
        type="text"
        name="title"
        className="form-control form-control-lg app-input"
        aria-label="New todo"
        placeholder="Add Todo..."
        value={title}
        onChange={onChange}
      />
      <button type="submit" className="btn btn-suggest px-4">
        Add
      </button>
    </form>
  );
}

export default AddTodo;
