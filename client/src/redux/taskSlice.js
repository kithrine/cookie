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

// Task Create
export const addTask = createAsyncThunk("task/create", async (taskCreateForm) => {
  const response = await taskService.taskCreate(taskCreateForm)
  console.log(response)
  return response.data
})

export const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
    // Task Create
    .addCase(addTask.pending, (state, action) => {
      console.log("taskSlice addTask.pending", action.payload)
      state.loading = true
    })
    .addCase(addTask.fulfilled, (state, action) => {
      console.log("taskSlice addTask.fulfilled", action.payload)
      state.loading = false
    })
    .addCase(addTask.rejected, (state, action) => {
      console.log("taskSlice addTask.rejected", action.payload)
      state.loading = false
    })
  }
})

export default taskSlice.reducer