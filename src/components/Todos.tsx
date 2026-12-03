import TodoItem from "./TodoItem";
import type { Todo, TodoId } from "../types";

interface Props {
  todos: Todo[];
  markComplete: (id: TodoId) => void;
  delTodo: (id: TodoId) => void;
}

function Todos({ todos, markComplete, delTodo }: Props) {
  return (
    <ul className="list-unstyled todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          markComplete={markComplete}
          delTodo={delTodo}
        />
      ))}
    </ul>
  );
}

export default Todos;
