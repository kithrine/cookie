import axios from "axios" 

const taskService = {
  taskGetMany: async (field, value) => {
    return await axios.get(`${import.meta.env.VITE_NODE_SERVER_URL}/tasks${field && value ? `/${field}/${value}` : ""}`);
  },
  taskCreate: async (taskCreateForm) => {
    return await axios.post(
      `${import.meta.env.VITE_NODE_SERVER_URL}/tasks`,
      taskCreateForm,
      { headers: { "Content-Type": "application/json" } }
    )
  },
}

export default taskService