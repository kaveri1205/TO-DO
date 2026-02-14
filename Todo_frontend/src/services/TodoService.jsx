import axios from "axios";

const BASE_URL = "http://localhost:4040/api/todos";

const TodoService = {
  getAll: () => axios.get(BASE_URL),

  create: (todo) => axios.post(BASE_URL, todo),

  update: (id, todo) => axios.put(`${BASE_URL}/${id}`, todo),

  remove: (id) => axios.delete(`${BASE_URL}/${id}`)
};

export default TodoService;
