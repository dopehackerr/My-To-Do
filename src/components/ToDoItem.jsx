import { useState } from "react";

function ToDoItem({ todo, toggleComplete, deleteTodo, startEdit, saveEdit }) {
  const [editText, setEditText] = useState(todo.text);

  return (
    <li className="flex justify-between items-center border rounded px-3 py-2">
      {todo.editing ? (
        <input
          type="text"
          className="flex-1 border px-2 py-1 mr-2"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && saveEdit(todo.id, editText)}
        />
      ) : (
        <span
          className={`flex-1 ${
            todo.completed ? "line-through text-gray-400" : ""
          }`}
          onClick={() => toggleComplete(todo.id)}
        >
          {todo.text}
        </span>
      )}

      <div className="space-x-2">
        {todo.editing ? (
          <button
            onClick={() => saveEdit(todo.id, editText)}
            className="bg-green-500 text-white px-2 rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => startEdit(todo.id)}
            className="bg-yellow-500 text-white px-2 rounded"
          >
            Edit
          </button>
        )}
        <button
          onClick={() => deleteTodo(todo.id)}
          className="bg-red-500 text-white px-2 rounded"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default ToDoItem;
