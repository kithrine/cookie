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

// Get Many Notes
export const getManyNotes = createAsyncThunk("note/getMany", async ({ field, value }) => {
  console.log("redux getManyNotes");
  const response = await noteService.noteGetMany(field, value);
  console.log("redux getManyNotes response", response);
  return response.data;
});

// Add Note
export const addNote = createAsyncThunk("note/create", async (noteCreateForm) => {
  const response = await noteService.noteCreate(noteCreateForm)
  console.log(response)
  return response.data
})

// Update Note
export const updateNote = createAsyncThunk("note/update", async ({id, editNote}) => {
  console.log("updateNote Slice editNote", editNote)
  const response = await noteService.noteUpdate(id, editNote)
  console.log("updateNote response", response)
  return response.data
})

// Delete Note
export const deleteNote = createAsyncThunk("note/delete", async (id) => {
  console.log("deleteNote Slice id", id)
  const response = await noteService.noteDelete(id)
  console.log("deleteNote response", response)
  return response.data
})

export const noteSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    sortNotesByPinnedAndDate: (state) => {
      state.notes.sort((a, b) => {
        if (b.pinned && !a.pinned) {
          return 1; // b is pinned and a is not, so b comes first
        } else if (!b.pinned && a.pinned) {
          return -1; // a is pinned and b is not, so a comes first
        } else {
          return new Date(b.date) - new Date(a.date); // otherwise sort by date
        }
      });
    },
  },
  extraReducers: (builder) => {
    builder
    // Get Many Notes
    .addCase(getManyNotes.pending, (state, action) => {
      console.log("noteSlice getManyNotes.pending", action.payload);
      state.loading = true;
    })
    .addCase(getManyNotes.fulfilled, (state, action) => {
      console.log("noteSlice getManyNotes.fulfilled", action.payload);
      console.log(action.payload.notes);
      state.loading = false;
      state.notes = action.payload.notes;
      state.success = true;
    })
    .addCase(getManyNotes.rejected, (state, action) => {
      console.log("noteSlice getManyNotes.rejected", action.payload);
      state.loading = false;
      state.success = false;
    })

    // Add Note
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
    
    // Update Note
    .addCase(updateNote.pending, (state, action) => {
      console.log("noteSlice updateNote.pending", action.payload)
      state.loading = true
    })
    .addCase(updateNote.fulfilled, (state, action) => {
      console.log("noteSlice updateNote.fulfilled", action.payload)
      state.loading = false
      state.note = action.payload.note
      state.notes = state.notes.map(note => note.id === action.payload.note.id ? action.payload.note : note)
      state.success = true;
    })
    .addCase(updateNote.rejected, (state, action) => {
      console.log("noteSlice updateNote.rejected", action.payload)
      state.loading = false
      state.success = false;
    })

    // Delete Note
    .addCase(deleteNote.pending, (state, action) => {
      console.log("noteSlice deleteNote.pending", action.payload)
      state.loading = true
    })
    .addCase(deleteNote.fulfilled, (state, action) => {
      console.log("noteSlice deleteNote.fulfilled", action.payload)
      state.loading = false
      state.note = action.payload.note
      state.notes = state.notes.filter(note => note.id !== action.payload.note.id)
      state.success = true
    })
    .addCase(deleteNote.rejected, (state, action) => {
      console.log("noteSlice deleteNote.rejected", action.payload)
      state.loading = false
      state.success = false
    })
  }
})

export const { sortNotesByPinnedAndDate } = noteSlice.actions

export default noteSlice.reducer