import { useState } from "react";
import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import TodoItem from "../components/TodoItem";

interface Todo {
  _id: string;
  text: string;
  completed: boolean;
}

const TodoPage = () => {
  const [text, setText] = useState("");
  const [activeTab, setActiveTab] = useState<
    "create" | "list" | "completed" | "incomplete"
  >("list");

  // editing
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  const token = localStorage.getItem("token");

  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };

  const queryClient = useQueryClient();

  // loan todo
  const {
    data: todos = [],
    isLoading,
    isError,
  } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:5000/api/todos", config);
      return res.data;
    },
  });

  
  // add todo
  const addTodoMutation = useMutation({
    mutationFn: (text: string) =>
      axios.post("http://localhost:5000/api/todos", { text }, config),

    onSuccess: () => {
      setText("");
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });


  // delete todo
  const deleteTodoMutation = useMutation({
    mutationFn: (id: string) =>
      axios.delete(`http://localhost:5000/api/todos/${id}`, config),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });


  // toggle complete
  const toggleTodoMutation = useMutation({
    mutationFn: (id: string) =>
      axios.patch(`http://localhost:5000/api/todos/${id}/toggle`, {}, config),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });


  // set incomplete
  const setIncompleteMutation = useMutation({
    mutationFn: (id: string) =>
      axios.patch(`http://localhost:5000/api/todos/${id}/incomplete`, {}, config),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });


  // edit todo
  const updateTodoTextMutation = useMutation({
    mutationFn: ({ id, text }: { id: string; text: string }) =>
      axios.patch(`http://localhost:5000/api/todos/${id}`, { text }, config),

    onSuccess: () => {
      setEditingId(null);
      setEditText("");
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  if (isLoading) return <p className="text-white p-10">Loading todos...</p>;
  if (isError) return <p className="text-red-500 p-10">Failed to load todos.</p>;


  // filter based on active tab
  const filteredTodos = todos.filter(
    (t) =>
      activeTab === "completed"
        ? t.completed
        : activeTab === "incomplete"
        ? !t.completed
        : true
  );

  return (
    <div className="min-h-screen flex bg-gray-900 text-white">
    {/* side bar */}
      <aside className="w-64 bg-gray-800 p-6 flex flex-col gap-6 shadow-xl">
        <h1 className="text-2xl font-bold text-indigo-400">Todo Manager</h1>

        <nav className="flex flex-col gap-4">
          <button
            onClick={() => setActiveTab("create")}
            className={`px-4 py-2 rounded-lg ${
              activeTab === "create" ? "bg-indigo-600" : "hover:bg-gray-700"
            }`}
          >
             Create Todo
          </button>

          <button
            onClick={() => setActiveTab("list")}
            className={`px-4 py-2 rounded-lg ${
              activeTab === "list" ? "bg-indigo-600" : "hover:bg-gray-700"
            }`}
          >
             List Todos
          </button>

          <button
            onClick={() => setActiveTab("completed")}
            className={`px-4 py-2 rounded-lg ${
              activeTab === "completed" ? "bg-indigo-600" : "hover:bg-gray-700"
            }`}
          >
             Completed
          </button>

          <button
            onClick={() => setActiveTab("incomplete")}
            className={`px-4 py-2 rounded-lg ${
              activeTab === "incomplete" ? "bg-indigo-600" : "hover:bg-gray-700"
            }`}
          >
             Incomplete
          </button>
        </nav>
      </aside>

      {/* main content */}
      <main className="flex-1 p-10">
        {/* log out navbar */}
        <div className="flex justify-end mb-6">
          <button
            onClick={() => {
              localStorage.removeItem("token");
              window.location.href = "/";
            }}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg"
          >
            Logout
          </button>
        </div>

        {/* create todo */}
        {activeTab === "create" && (
          <div className="max-w-lg p-6 bg-gray-800 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">
              Create a New Todo
            </h2>

            <div className="flex gap-4">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter todo"
                className="flex-1 px-4 py-2 rounded-lg bg-gray-700 border border-gray-600"
              />
              <button
                onClick={() => {
                  if (text.trim()) addTodoMutation.mutate(text);
                }}
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg"
              >
                Add
              </button>
            </div>
          </div>
        )}

        {activeTab !== "create" && (
          <>
            <h2 className="text-2xl font-bold mb-4 text-indigo-400">
              {activeTab === "list"
                ? "All Todos"
                : activeTab === "completed"
                ? "Completed Todos"
                : "Incomplete Todos"}
            </h2>

            <ul className="space-y-4">
              {filteredTodos.map((todo) => (
                <TodoItem
                  key={todo._id}
                  todo={todo}
                  editingId={editingId}
                  setEditingId={setEditingId}
                  editText={editText}
                  setEditText={setEditText}
                  updateTodoText={(id) =>
                    updateTodoTextMutation.mutate({ id, text: editText })
                  }
                  toggleTodo={(id) => toggleTodoMutation.mutate(id)}
                  setIncomplete={(id) => setIncompleteMutation.mutate(id)}
                  deleteTodo={(id) => deleteTodoMutation.mutate(id)}
                />
              ))}
            </ul>
          </>
        )}
      </main>
    </div>
  );
};

export default TodoPage;
