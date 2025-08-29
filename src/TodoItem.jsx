export default function TodoItem({ tarea, toggleCompleted, eliminarTarea, iniciarEdicion }) {
  return (
    <div className="flex items-center justify-between gap-3 p-3 bg-white border rounded shadow-sm hover:shadow-md transition">
      
      {/* Texto de la tarea */}
      <span className={`flex-1 text-base ${tarea.completed ? "line-through text-gray-400" : "text-gray-800"}`}>
        {tarea.text}
      </span>

      {/* Checkbox para marcar completada */}
      <input
        className="w-5 h-5 accent-blue-500 cursor-pointer"
        type="checkbox"
        checked={tarea.completed}
        onChange={() => toggleCompleted(tarea.id)}
      />

      {/* Botón de editar → activa el input principal */}
      <button
        onClick={() => iniciarEdicion(tarea)}
        className="p-1 text-blue-500 hover:text-blue-700 cursor-pointer transition"
      >
        ✎
      </button>

      {/* Botón de eliminar */}
      <button
        onClick={() => eliminarTarea(tarea.id)}
        className="p-1 text-red-500 hover:text-red-700 cursor-pointer transition"
      >
        ✕
      </button>
    </div>
  );
}