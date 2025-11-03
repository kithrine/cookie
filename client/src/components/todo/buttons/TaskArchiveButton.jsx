import { IoArchiveSharp } from "react-icons/io5";

const TaskArchiveButton = ({ task, handleTaskArchive }) => {
  return (
    <>
      <div className="tooltip" data-tip="Archive">
        <button onClick={() => handleTaskArchive(task, task.id)} className="btn btn-square btn-ghost bg-base-100/70">
          <IoArchiveSharp size={20} />
        </button>
      </div>
    </>
  )
}

export default TaskArchiveButton