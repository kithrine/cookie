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
  noteUpdate: async (id, editNote) => {
    console.log("noteUpdate Service editNote", editNote)
    return await axios.put(
      `${import.meta.env.VITE_NODE_SERVER_URL}/notes/${id}`,
      editNote,
      { headers: { "Content-Type": "application/json" } }
    )
  },
  noteDelete: async (id) => {
    console.log("noteDelete RTK Service id", id)
    const response = await axios.delete(
      `${import.meta.env.VITE_NODE_SERVER_URL}/notes/${id}`,
      { headers: { "Content-Type": "application/json" } }
    )
    return response
  },
}

export default noteService