import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import taskService from "./taskService"

const initialState = {
  loading: false,
  success: false,
  task: {
    title: "",
    text: "",
    priority: "",
    status: "",
    date: "",
    pinned: false
  },
  tasks: []
}

export const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
  }
})

export default taskSlice.reducer