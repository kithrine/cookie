import { FaCheckCircle } from "react-icons/fa";


const TaskCompleteButton = ({ task, handleTaskComplete }) => {
  return (
    <>
      <div className="tooltip" data-tip="Completed">
        <button onClick={() => handleTaskComplete(task, task.id)} className="btn btn-square btn-ghost bg-base-100/70">
          <FaCheckCircle size={18} />
        </button>
      </div>
    </>
  )
}

export default TaskCompleteButton