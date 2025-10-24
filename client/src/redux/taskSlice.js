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

// Get Many Tasks
export const getManyTasks = createAsyncThunk("task/getMany", async ({ field, value }) => {
  // console.log("redux getManyTasks");
  const response = await taskService.taskGetMany(field, value);
  // console.log("redux getManyTasks response", response);
  return response.data;
});

// Add Task
export const addTask = createAsyncThunk("task/create", async (taskCreateForm) => {
  const response = await taskService.taskCreate(taskCreateForm)
  console.log(response)
  return response.data
})

// Update Task
export const updateTask = createAsyncThunk("task/update", async ({id, editTask}) => {
  console.log("updateTask Slice editTask", editTask)
  const response = await taskService.taskUpdate(id, editTask)
  console.log("updateTask response", response)
  return response.data
})

// Delete Task
export const deleteTask = createAsyncThunk("task/delete", async (id) => {
  console.log("deleteTask Slice id", id)
  const response = await taskService.taskDelete(id)
  console.log("deleteTask response", response)
  return response.data
})

export const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
    // Get Many Tasks
    .addCase(getManyTasks.pending, (state, action) => {
      // console.log("taskSlice getManyTasks.pending", action.payload);
      state.loading = true;
      state.success = false;
    })
    .addCase(getManyTasks.fulfilled, (state, action) => {
      // console.log("taskSlice getManyTasks.fulfilled", action.payload);
      // console.log(action.payload.tasks);
      state.loading = false;
      state.tasks = action.payload.tasks;
      state.success = true;
    })
    .addCase(getManyTasks.rejected, (state, action) => {
      // console.log("taskSlice getManyTasks.rejected", action.payload);
      state.loading = false;
      state.success = false;
    })

    // Add Task
    .addCase(addTask.pending, (state, action) => {
      // console.log("taskSlice addTask.pending", action.payload)
      state.loading = true
    })
    .addCase(addTask.fulfilled, (state, action) => {
      // console.log("taskSlice addTask.fulfilled", action.payload)
      state.loading = false
      state.tasks = [...state.tasks, action.payload.task]
    })
    .addCase(addTask.rejected, (state, action) => {
      // console.log("taskSlice addTask.rejected", action.payload)
      state.loading = false
    })

    // Update Task
    .addCase(updateTask.pending, (state, action) => {
      console.log("taskSlice updateTask.pending", action.payload)
      state.loading = true
    })
    .addCase(updateTask.fulfilled, (state, action) => {
      console.log("taskSlice updateTask.fulfilled", action.payload)
      state.loading = false
      state.task = action.payload.task
      state.tasks = state.tasks.map(task => task.id === action.payload.task.id ? action.payload.task : task)
    })
    .addCase(updateTask.rejected, (state, action) => {
      console.log("taskSlice updateTask.rejected", action.payload)
      state.loading = false
    })

    // Delete Task
    .addCase(deleteTask.pending, (state, action) => {
      console.log("taskSlice deleteTask.pending", action.payload)
      state.loading = true
    })
    .addCase(deleteTask.fulfilled, (state, action) => {
      console.log("taskSlice deleteTask.fulfilled", action.payload)
      state.loading = false
      state.task = action.payload.task
      // state.tasks = [...state.tasks, action.payload.task]
      // state.tasks = [...state.tasks, action.payload]
      state.tasks = state.tasks.filter(task => task.id !== action.payload.task.id)
    })
    .addCase(deleteTask.rejected, (state, action) => {
      console.log("taskSlice deleteTask.rejected", action.payload)
      state.loading = false
    })
  }
})

export default taskSlice.reducer