import ToDoItem from "./ToDoItem";

function ToDoList({ todos, toggleComplete, deleteTodo, startEdit, saveEdit }) {
  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <ToDoItem
          key={todo.id}
          todo={todo}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
          startEdit={startEdit}
          saveEdit={saveEdit}
        />
      ))}
    </ul>
  );
}
export default ToDoList;
