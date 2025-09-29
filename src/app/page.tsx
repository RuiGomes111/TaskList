"use client";
import { useState } from "react";
import TaskInput from "./components/TaskInput";
import { MdOutlineDelete } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { IoMdDoneAll } from "react-icons/io";

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export default function Home() {
  const [textInput, setTextInput] = useState<string>("");
  const [tasks, setTask] = useState<Task[]>([]);
  const [search, setSearch] = useState<string>("");
  const [isEditing, setIsEditing] = useState<number | null>(null);
  const [editText, setEditText] = useState<string>("");

  const handleText = (evt: React.ChangeEvent<HTMLInputElement>) => {
    setTextInput(evt.target.value.toLowerCase());
  };

  const handleSubmit = (evt: React.FormEvent<HTMLFormElement>) => {
    evt.preventDefault();
    if (!textInput.trim()) return;
    const newTask: Task = {
      id: Date.now(),
      text: textInput,
      completed: false,
    };
    setTask([...tasks, newTask]);
    setTextInput("");
  };

  const handleDelete = (id: number) => {
    if (confirm("Deseja Apagar a Tarefa ?")) {
      setTask(tasks.filter((p) => p.id !== id));
    }
  };

  const handleCompleted = (id: number) => {
    setTask(
      tasks.map((p) =>
        p.id === id ? { ...p, completed: !p.completed } : p
      )
    );
  };

  const startEdit = (task: Task) => {
    setIsEditing(task.id);
    setEditText(task.text);
  };

  const saveEdit = (id: number) => {
    if (!editText.trim()) return;
    setTask(
      tasks.map((t) =>
        t.id === id ? { ...t, text: editText } : t
      )
    );
    setIsEditing(null);
    setEditText("");
  };

  const filteredTask = tasks.filter((t) =>
    t.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="flex justify-center p-4 sm:p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl border rounded-lg shadow-sm p-4">
        {/* Lista de Tarefas */}
        <div className="p-3">
          <h2 className="font-bold text-2xl sm:text-3xl mb-4">🎓 Task List</h2>

          {/* Estatísticas */}
          <div className="flex flex-wrap gap-4 border-b mb-3 pb-2 text-sm sm:text-base">
            <p>
              Total: <span className="text-blue-600">{tasks.length}</span>
            </p>
            <p>
              Concluídas:{" "}
              <span className="text-green-500">
                {tasks.filter((c) => c.completed).length}
              </span>
            </p>
            <p>
              Pendentes:{" "}
              <span className="text-yellow-500">
                {tasks.filter((c) => !c.completed).length}
              </span>
            </p>
          </div>

          {/* Filtro de busca */}
          <div className="mb-3">
            <input
              type="text"
              placeholder="Procurar Tarefa"
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Lista de tarefas */}
          <ul>
            {filteredTask.map((task) => (
              <li
                key={task.id}
                className={
                  task.completed
                    ? "border-2 border-l-green-500 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-gray-200 text-gray-950 rounded mb-2 p-2 hover:bg-gray-300 line-through"
                    : "flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-gray-200 text-gray-950 rounded mb-2 p-2 hover:bg-gray-300"
                }
              >
                {isEditing === task.id ? (
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="border rounded p-1 flex-1"
                  />
                ) : (
                  <span className="flex-1">{task.text}</span>
                )}

                <div className="flex gap-2 items-center">
                  <MdOutlineDelete
                    onClick={() => handleDelete(task.id)}
                    className="text-2xl text-red-600 transition-transform hover:scale-110 cursor-pointer"
                  />

                  {isEditing === task.id ? (
                    <button
                      onClick={() => saveEdit(task.id)}
                      className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                    >
                      Salvar
                    </button>
                  ) : (
                    <FaEdit
                      onClick={() => startEdit(task)}
                      className="text-2xl transition-transform hover:scale-110 cursor-pointer"
                    />
                  )}

                  <IoMdDoneAll
                    className="text-2xl transition-transform hover:scale-110 cursor-pointer"
                    onClick={() => handleCompleted(task.id)}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Formulário */}
        <div className="flex items-start">
          <TaskInput
            textInput={textInput}
            handleText={handleText}
            handleSubmit={handleSubmit}
          />
        </div>
      </div>
    </main>
  );
}
