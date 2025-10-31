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
  taskUpdate: async (id, editTask) => {
    console.log("taskUpdate SERVICE!!!!!!!!!!!!!!!", editTask)
    return await axios.put(
      `${import.meta.env.VITE_NODE_SERVER_URL}/tasks/${id}`,
      editTask,
      { headers: { "Content-Type": "application/json" } }
    )
  },
  taskDelete: async (id) => {
    console.log("taskDelete RTK Service id", id)
    const response = await axios.delete(
      `${import.meta.env.VITE_NODE_SERVER_URL}/tasks/${id}`,
      { headers: { "Content-Type": "application/json" } }
    )
    return response
  },
}

export default taskService