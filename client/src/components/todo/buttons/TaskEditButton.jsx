import EditIcon from "../../icons/EditIcon"

const TaskEditButton = ({ task, editTask, handleTaskUpdate, handleShowTaskEdit }) => {
  return (
    <>
      {/* Showing Save button vs Pencil Icon */}
      {editTask.id === task.id ? 
      (
        <button onClick={() => handleTaskUpdate(editTask.id)} className="btn btn-square btn-ghost bg-base-100/70">
          <span>Save</span>
        </button>
      )
      : 
      (
        <div className="tooltip" data-tip="Edit">
          <button onClick={() => handleShowTaskEdit(task, task.id)} className="btn btn-square btn-ghost bg-base-100/70">
            <span><EditIcon /></span>
          </button>     
        </div>
      )}
    </>
  )
}

export default TaskEditButton