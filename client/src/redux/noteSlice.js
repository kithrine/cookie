import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import noteService from "./noteService"

const initialState = {
  loading: false,
  success: false,
  note: {
    title: "",
    text: "",
    status: "",
    category: "",
    date: "",
    pinned: false
  },
  notes: []
}

export const noteSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
  }
})

export default noteSlice.reducer