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

// Get All Tasks
export const getAllTasks = createAsyncThunk("task/getAll", async ({ field, value }) => {
  console.log("redux getAllTasks");
  const response = await taskService.taskGetAll(field, value);
  console.log("redux getAllTasks response", response);
  return response.data;
});

// Add Task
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
    // Get All Tasks
    .addCase(getAllTasks.pending, (state, action) => {
      console.log("taskSlice getAllTasks.pending", action.payload);
      state.loading = true;
      state.success = false;
    })
    .addCase(getAllTasks.fulfilled, (state, action) => {
      console.log("taskSlice getAllTasks.fulfilled", action.payload);
      console.log(action.payload.tasks);
      state.loading = false;
      state.tasks = action.payload.tasks;
      state.success = true;
    })
    .addCase(getAllTasks.rejected, (state, action) => {
      console.log("taskSlice getAllTasks.rejected", action.payload);
      state.loading = false;
      state.success = false;
    })

    // Add Task
    .addCase(addTask.pending, (state, action) => {
      // console.log("taskSlice addTask.pending", action.payload)
      state.loading = true
    })
    .addCase(addTask.fulfilled, (state, action) => {
      console.log("taskSlice addTask.fulfilled", action.payload)
      state.loading = false
      state.tasks = [...state.tasks, action.payload.task]
    })
    .addCase(addTask.rejected, (state, action) => {
      // console.log("taskSlice addTask.rejected", action.payload)
      state.loading = false
    })
  }
})

export default taskSlice.reducer