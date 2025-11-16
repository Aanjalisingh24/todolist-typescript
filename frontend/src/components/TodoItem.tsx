import React from "react";

interface Todo {
  _id: string;
  text: string;
  completed: boolean;
}

interface TodoItemProps {
  todo: Todo;
  editingId: string | null;
  setEditingId: (id: string | null) => void;
  editText: string;
  setEditText: (text: string) => void;
  updateTodoText: (id: string) => void;
  toggleTodo: (id: string) => void;
  setIncomplete: (id: string) => void;
  deleteTodo: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({
  todo,
  editingId,
  setEditingId,
  editText,
  setEditText,
  updateTodoText,
  toggleTodo,
  setIncomplete,
  deleteTodo,
}) => {
  return (
    <li className="p-4 bg-gray-800 rounded-lg flex justify-between items-center shadow-md">
      <div className="flex-1">
        {editingId === todo._id ? (
          <input
            className="w-full px-3 py-2 rounded-lg bg-gray-700 text-white outline-none border border-gray-600"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />
        ) : (
          <span
            className={`text-lg ${
              todo.completed ? "line-through text-gray-500" : "text-white font-medium"
            }`}
          >
            {todo.text}
          </span>
        )}
      </div>

      <div className="flex gap-3">
        {editingId === todo._id ? (
          <button
            onClick={() => updateTodoText(todo._id)}
            className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => {
              setEditingId(todo._id);
              setEditText(todo.text);
            }}
            className="px-3 py-1 rounded-lg bg-yellow-500 hover:bg-yellow-600"
          >
            Edit
          </button>
        )}


        {!todo.completed ? (
          <button
            onClick={() => toggleTodo(todo._id)}
            className="px-3 py-1 rounded-lg bg-green-600 hover:bg-green-700"
          >
            Complete
          </button>
        ) : (
          <button
            onClick={() => setIncomplete(todo._id)}
            className="px-3 py-1 rounded-lg bg-yellow-500 hover:bg-yellow-600"
          >
            Incomplete
          </button>
        )}


        <button
          onClick={() => deleteTodo(todo._id)}
          className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
