import Tasks from "./Tasks"

const HighTasks = ({ tasks, setTasks, updatedTask, setUpdatedTask }) => {
  return (
    <>
      <div className="p-4 pb-2 text-2xl tracking-wider uppercase mt-2 font-sue-ellen font-bold">High Priority Tasks</div>
      <ul id="high-tasks-container" className="list bg-base-200 rounded-box shadow-md overflow-y-auto max-h-[70vh] overflow-x-hidden">
        <Tasks tasks={tasks} setTasks={setTasks} updatedTask={updatedTask} setUpdatedTask={setUpdatedTask} field="priority" value="High" />
      </ul>
    </>
  )
}

export default HighTasks