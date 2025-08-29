import { useState } from "react";
import TodoItem from "./TodoItem";

export default function App() {
  // Lista de tareas
  const [tareas, setTareas] = useState([]);

  // Input principal (para añadir o editar)
  const [input, setInput] = useState("");

  // Controla si estamos editando una tarea existente
  const [tareaEditando, setTareaEditando] = useState(null);

  // Añadir nueva tarea o guardar edición
  const agregarTarea = () => {
    if (!input.trim()) return; // no hacer nada si el input está vacío

    if (tareaEditando) {
      // === FLUJO DE EDICIÓN ===
      setTareas(
        tareas.map((t) =>
          t.id === tareaEditando.id ? { ...t, text: input.trim() } : t
        )
      );
      setTareaEditando(null); // salir del modo edición
    } else {
      // === FLUJO DE AÑADIR NUEVA TAREA ===
      setTareas([
        ...tareas,
        { id: Date.now(), text: input.trim(), completed: false },
      ]);
    }

    setInput(""); // limpiar input después de añadir o editar
  };

  // Cambiar el estado completado de una tarea
  const toggleCompleted = (id) => {
    setTareas(
      tareas.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // Eliminar una tarea de la lista
  const eliminarTarea = (id) => {
    setTareas(tareas.filter((t) => t.id !== id));
  };

  // Activar modo edición para una tarea: copia su texto al input principal
  const iniciarEdicion = (tarea) => {
    setInput(tarea.text);
    setTareaEditando(tarea);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 rounded shadow bg-gray-50">
      <h1 className="text-3xl font-bold mb-5 text-center">LISTA DE TAREAS</h1>

      {/* Input principal + botón Añadir/Guardar */}
      <div className="flex gap-3 mb-5">
        <input
          className="flex-1 p-2 border rounded"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={tareaEditando ? "Editar tarea" : "Añadir tarea"}
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          onClick={agregarTarea}
        >
          {tareaEditando ? "Guardar" : "Añadir"}
        </button>
      </div>

      {/* Lista de tareas */}
      <div className="space-y-2">
        {tareas.map((tarea) => (
          <TodoItem
            key={tarea.id}
            tarea={tarea}
            toggleCompleted={toggleCompleted}
            eliminarTarea={eliminarTarea}
            iniciarEdicion={iniciarEdicion} // pasar función para editar desde input principal
          />
        ))}
      </div>
    </div>
  );
}