import axios from "axios" 

const noteService = {
  noteGetMany: async (field, value) => {
    return await axios.get(`${import.meta.env.VITE_NODE_SERVER_URL}/notes${field && value ? `/${field}/${value}` : ""}`);
  },
  noteCreate: async (noteCreateForm) => {
    return await axios.post(
      `${import.meta.env.VITE_NODE_SERVER_URL}/notes`,
      noteCreateForm,
      { headers: { "Content-Type": "application/json" } }
    )
  },
}

export default noteService