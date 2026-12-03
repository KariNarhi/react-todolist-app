import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Header from "./components/layout/Header";
import Todos from "./components/Todos";
import AddTodo from "./components/AddTodo";
import About from "./components/pages/About";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";

import type { Todo, TodoId } from "./types";
import "./App.css";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    let ignore = false;
    axios
      .get<Todo[]>("https://jsonplaceholder.typicode.com/todos?_limit=10")
      .then(res => {
        if (!ignore) setTodos(res.data);
      });
    return () => {
      ignore = true;
    };
  }, []);

  // Toggle complete
  const markComplete = (id: TodoId) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete Todo
  const delTodo = (id: TodoId) => {
    axios
      .delete(`https://jsonplaceholder.typicode.com/todos/${id}`)
      .then(() => setTodos(prev => prev.filter(todo => todo.id !== id)));
  };

  // Add Todo
  const addTodo = (title: string) => {
    axios
      .post<Todo>("https://jsonplaceholder.typicode.com/todos", {
        title,
        completed: false
      })
      .then(res => {
        setTodos(prev => [...prev, { ...res.data, id: uuidv4() }]);
      });
  };

  return (
    <Router>
      <div className="App">
        <Header />
        <main className="container py-5">
          <div className="col-lg-8 mx-auto">
            <Routes>
              <Route
                path="/"
                element={
                  <React.Fragment>
                    <h1 className="app-title mb-4">Todos</h1>
                    <AddTodo addTodo={addTodo} />
                    <Todos
                      todos={todos}
                      markComplete={markComplete}
                      delTodo={delTodo}
                    />
                  </React.Fragment>
                }
              />
              <Route path="/about" element={<About />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
