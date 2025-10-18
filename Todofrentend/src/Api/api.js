import axios from "axios";
const API_URL = "http://localhost:3000/"; // your backend URL
// GET all todos
 const getAllTodos = () => axios.get(`${API_URL}todo`);
// POST: create a new todo
 const createTodo = (todo) => axios.post(`${API_URL}todo`, todo);
// DELETE a todo by id
 const deleteTodo = (id) => axios.delete(`${API_URL}todo/${id}`);
// PUT: update a todo by id
 const updateTodo = (id, updatedTodo) =>
  axios.put(`${API_URL}todo/${id}`, updatedTodo);
 export{getAllTodos,createTodo,deleteTodo,updateTodo};