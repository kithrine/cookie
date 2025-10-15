import TaskList from "./TaskList";
import Tasks from "./Tasks";

const CompletedTasks = ({ tasks, setTasks, updatedTask, setUpdatedTask, editIcon, checkmarkIcon, deleteIcon }) => {

  return (
    <>
      <div className="p-4 pb-2 text-2xl tracking-wider uppercase mt-2 font-sue-ellen font-bold">Completed Tasks</div>
      <ul id="completed-tasks-container" className="list bg-base-200 rounded-box shadow-md overflow-y-auto max-h-[80vh]">

        {/* <TaskList tasks={tasks} setTasks={setTasks} updatedTask={updatedTask} setUpdatedTask={setUpdatedTask} editIcon={editIcon} checkmarkIcon={checkmarkIcon} deleteIcon={deleteIcon} field="status" value="Completed" /> */}
        <Tasks tasks={tasks} setTasks={setTasks} updatedTask={updatedTask} setUpdatedTask={setUpdatedTask} editIcon={editIcon} checkmarkIcon={checkmarkIcon} deleteIcon={deleteIcon} field="status" value="Completed" />

      </ul>
    </>
  )
}

export default CompletedTasks