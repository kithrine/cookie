import { configureStore } from "@reduxjs/toolkit"
import taskReducer from "./taskSlice"
import noteReducer from "./noteSlice"

export const store = configureStore({
  reducer: {
    tasks: taskReducer,
    notes: noteReducer
  }
})