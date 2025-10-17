import axios from "axios" 

const taskService = {
  taskCreate: async (taskCreateForm) => {
    return await axios.post(
      `${import.meta.env.VITE_NODE_SERVER_URL}/tasks`,
      taskCreateForm,
      { headers: { "Content-Type": "application/json" } }
    )
  },
}

export default taskService