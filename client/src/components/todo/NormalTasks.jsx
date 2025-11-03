import Tasks from "./Tasks"

const NormalTasks = ({ updatedTask, setUpdatedTask }) => {
  return (
    <>
      <div className="p-4 pb-2 text-2xl tracking-wider uppercase mt-2 font-sue-ellen font-bold">Normal Priority Tasks</div>
      <ul id="normal-tasks-container" className="list bg-base-200 rounded-box shadow-md overflow-y-auto max-h-[70vh] overflow-x-hidden">
        <Tasks updatedTask={updatedTask} setUpdatedTask={setUpdatedTask} field="priority" value="Normal" />
      </ul>
    </>
  )
}

export default NormalTasks