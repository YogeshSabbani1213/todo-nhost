import React, { useState, useEffect } from "react";
import { nhost } from "./nhost";
import { GET_TODOS, ADD_TODOS, DELETE_TODOS } from "./graphql";

function App() {

  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTodos = async () => {
  try {
    const res = await nhost.graphql.request({
      query: GET_TODOS
    });

    const todos = res?.body?.data?.todos || [];

    setTodos(todos);

  } catch (error) {
    console.log(error);
  }
};

  const addTodo = async () => {

    if (!title.trim()) return;

    await nhost.graphql.request({
      query: ADD_TODOS,
      variables: { title }
    });

    setTitle("");
    fetchTodos();
  };

  const deleteTodo = async (id) => {

    await nhost.graphql.request({
      query: DELETE_TODOS,
      variables: { id }
    });

    fetchTodos();
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo App</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter todo"
      />

      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.title}
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;