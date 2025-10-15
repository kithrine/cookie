import Tasks from "./Tasks";

const ActiveTasks = ({ tasks, setTasks, updatedTask, setUpdatedTask, editIcon, checkmarkIcon, deleteIcon }) => {
  
  return (
    <>
      <div className="p-4 pb-2 text-2xl tracking-wider uppercase mt-2 font-sue-ellen font-bold">Tasks</div>
      <ul id="todo-list-container" className="list bg-base-200 rounded-box shadow-md overflow-y-auto max-h-[70vh]">
        <Tasks tasks={tasks} setTasks={setTasks} updatedTask={updatedTask} setUpdatedTask={setUpdatedTask} editIcon={editIcon} checkmarkIcon={checkmarkIcon} deleteIcon={deleteIcon} field="status" value="Active" />
      </ul>
    </>
  )
}

export default ActiveTasks