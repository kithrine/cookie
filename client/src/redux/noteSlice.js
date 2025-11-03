import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import noteService from "./noteService"

const initialState = {
  loading: false,
  success: false,
  note: {
    title: "",
    text: "",
    category: "",
    status: "",
    date: "",
    pinned: false
  },
  notes: []
}

// Add Note
export const addNote = createAsyncThunk("note/create", async (noteCreateForm) => {
  const response = await noteService.noteCreate(noteCreateForm)
  console.log(response)
  return response.data
})

export const noteSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
    // Add Task
    .addCase(addNote.pending, (state, action) => {
      console.log("noteSlice addNote.pending", action.payload)
      state.loading = true
      // state.status = "create-pending"
      // state.message = "Adding note..."
    })
    .addCase(addNote.fulfilled, (state, action) => {
      console.log("noteSlice addNote.fulfilled", action.payload)
      state.loading = false
      // state.status = "create-fulfilled"
      // state.message = "Note successfully added!"
      state.notes = [...state.notes, action.payload.note]
      // state.success = true;
    })
    .addCase(addNote.rejected, (state, action) => {
      console.log("noteSlice addNote.rejected", action.payload)
      state.loading = false
      state.success = false;
      // state.status = "create-rejected"
      // state.message = "Error. Failed to add note."
    })
  }
})

export default noteSlice.reducer