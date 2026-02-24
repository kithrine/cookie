import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import taskService from "./taskService"

const initialState = {
  loading: false,
  success: false,
  error: false,
  status: "",
  message: "",
  task: {
    title: "",
    text: "",
    priority: "",
    status: "",
    date: "",
    pinned: false
  },
  tasks: [],
  filteredSearchTasks: [],
  searchTerm: ""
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

export const selectAllTasks = (state) => state.tasks.tasks;
export const selectFilteredTasks = (state) => {
  const allTasks = selectAllTasks(state);
  const query = state.tasks.searchTerm;
  if (query) {
    return allTasks.filter(task => 
      task.title.toLowerCase().includes(query.toLowerCase()) || 
      task.text.toLowerCase().includes(query.toLowerCase()) ||
      task.priority.toLowerCase().includes(query.toLowerCase())
    );
  }
  return allTasks;
};

export const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    sortTasksByPinnedAndDate: (state) => {
      state.tasks.sort((a, b) => {
        if (b.pinned && !a.pinned) {
          return 1; // b is pinned and a is not, so b comes first
        } else if (!b.pinned && a.pinned) {
          return -1; // a is pinned and b is not, so a comes first
        } else {
          return new Date(b.date) - new Date(a.date); // otherwise sort by date
        }
      });
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
    // Get Many Tasks
    .addCase(getManyTasks.pending, (state, action) => {
      // console.log("taskSlice getManyTasks.pending", action.payload);
      state.loading = true;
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
      state.status = "create-pending"
      state.message = "Adding task..."
    })
    .addCase(addTask.fulfilled, (state, action) => {
      // console.log("taskSlice addTask.fulfilled", action.payload)
      state.loading = false
      state.status = "create-fulfilled"
      state.message = "Task successfully added!"
      state.tasks = [...state.tasks, action.payload.task]
      state.success = true;
    })
    .addCase(addTask.rejected, (state, action) => {
      // console.log("taskSlice addTask.rejected", action.payload)
      state.loading = false
      state.success = false;
      state.status = "create-rejected"
      state.message = "Error. Failed to add task."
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
      state.success = true;
    })
    .addCase(updateTask.rejected, (state, action) => {
      console.log("taskSlice updateTask.rejected", action.payload)
      state.loading = false
      state.success = false;
    })

    // Delete Task
    .addCase(deleteTask.pending, (state, action) => {
      console.log("taskSlice deleteTask.pending", action.payload)
      // state.loading = true
      // state.error = false
      state.status = "delete-pending"
      state.message = "Deleting task..."
    })
    .addCase(deleteTask.fulfilled, (state, action) => {
      console.log("taskSlice deleteTask.fulfilled", action.payload)
      // state.loading = false
      state.task = action.payload.task
      state.tasks = state.tasks.filter(task => task.id !== action.payload.task.id)
      // state.success = true;
      // state.error = false
      state.status = "delete-success"
      state.message = "Task successfully deleted!"
    })
    .addCase(deleteTask.rejected, (state, action) => {
      console.log("taskSlice deleteTask.rejected", action.payload)
      // state.loading = false
      // state.success = false;
      // state.error = true
      state.status = "delete-failure"
      state.message = "Error. Failed to delete task."
    })
  }
})

export const { sortTasksByPinnedAndDate, setSearchTerm } = taskSlice.actions

export default taskSlice.reducer