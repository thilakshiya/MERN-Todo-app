import React from "react";
import { useState, useEffect } from "react";
import { getAllTodos,createTodo ,deleteTodo ,updateTodo} from "../Api/api";
import TodoList from "../components/todolist";


const Homepage = () => {
    const [todos, setTodos] = useState([]);
    const[newTitle,setNewTitle] = useState("");
    const[newDescription,setNewDescription] = useState("");

    const fetchtodos = async () => {
        try {
            const res = await getAllTodos();
            setTodos(res.data)
            console.log(res.data, "TodoList")
        }
        catch (error) {
            console.error(error)
        }
    }


useEffect(() => {
    fetchtodos();
}, [])

const handleAddTodo = async () => {
        if (!newTitle) return alert("Enter a title!");
        try {
            await createTodo({ title: newTitle, description: newDescription });
            setNewTitle("");
            setNewDescription("");
            fetchtodos(); // refresh list
        } catch (error) {
            console.error("Add todo error:", error);
        }
    };  // DELETE
    const handleDelete = async (id) => {
        try {
            await deleteTodo(id);
            alert("Todo deleted successfully!");
            fetchtodos(); // refresh list
        } catch (error) {
            console.error("Delete error:", error);
        }
    };
    // :pencil2: EDIT
    const handleEdit = async (todo) => {
        const newTitle = prompt("Edit title:", todo.title);
        if (newTitle && newTitle !== todo.title) {
            try {
                await updateTodo(todo._id, { title: newTitle });
                alert("Todo updated successfully!");
                fetchtodos();
            } catch (error) {
                console.error(error);
            }
        }
    }; return (
        <div>
            <h2>Todo List</h2>      {/* Add Todo form */}
            <div className="add-todo-form">
                <input
                    type="text"
                    placeholder="Title"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Description"
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                />
                <button onClick={handleAddTodo}>Add Todo</button>
            </div>
              <TodoList todos={todos} onDelete={handleDelete} onEdit={handleEdit} />
        </div>
    );
}
export default Homepage;



