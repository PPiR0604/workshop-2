'use client';

import { useState } from 'react';
import Card from '@/components/Card';
import Button from '@/components/Button';

interface TodoItem {
  id: number;
  text: string;
  completed: boolean;
}

export default function StateManagementPage() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [todoInput, setTodoInput] = useState('');

  const addTodo = () => {
    if (todoInput.trim()) {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text: todoInput,
          completed: false,
        },
      ]);
      setTodoInput('');
    }
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">State Management</h1>
        <p className="text-gray-600">
          Use 'use client' directive to access React Hooks like useState
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Counter" description="Simple state example" variant="primary">
          <div className="space-y-4">
            <div className="bg-slate-900 text-white p-8 rounded-lg text-center">
              <p className="text-6xl font-bold">{count}</p>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setCount(count - 1)} variant="secondary" size="sm">
                -
              </Button>
              <Button onClick={() => setCount(0)} variant="outline" size="sm">
                Reset
              </Button>
              <Button onClick={() => setCount(count + 1)} variant="primary" size="sm">
                +
              </Button>
            </div>
          </div>
        </Card>

        <Card title="Input" description="Form input handling" variant="primary">
          <div className="space-y-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
            {name && (
              <div className="bg-slate-50 p-4 rounded text-center">
                <p className="text-gray-700">
                  Hello, <span className="font-bold text-slate-900">{name}</span>!
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>

      <Card title="Todo List" description="Complex state management example" variant="primary">
        <div className="space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={todoInput}
              onChange={(e) => setTodoInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTodo()}
              placeholder="Add a todo..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
            <Button onClick={addTodo} variant="primary" size="sm">
              Add
            </Button>
          </div>

          {todos.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No todos. Add one to get started!</p>
            </div>
          ) : (
            <ul className="space-y-2">
              {todos.map((todo) => (
                <li
                  key={todo.id}
                  className={`flex items-center gap-3 p-3 rounded-lg border ${
                    todo.completed
                      ? 'bg-gray-100 border-gray-300'
                      : 'bg-white border-blue-300 border-2'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    className="w-5 h-5 cursor-pointer"
                  />
                  <span
                    className={`flex-1 ${
                      todo.completed
                        ? 'line-through text-gray-500'
                        : 'text-gray-800 font-medium'
                    }`}
                  >
                    {todo.text}
                  </span>
                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="text-red-600 hover:text-red-800 font-semibold"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p className="text-sm text-gray-600">
            Total: {todos.length} | Done: {todos.filter((t) => t.completed).length}
          </p>
        </div>
      </Card>


    </div>
  );
}
