import EditIcon from "../../icons/EditIcon"

const TaskEditButton = ({ task, editTask, handleTaskUpdate, handleShowTaskEdit }) => {
  return (
    <>
      {/* Showing Save button vs Pencil Icon */}
      {editTask.id === task.id ? 
      (
        <button onClick={() => handleTaskUpdate(editTask.id)} className="btn btn-square btn-ghost">
          <span>Save</span>
        </button>
      )
      : 
      (
        <button onClick={() => handleShowTaskEdit(task, task.id)} className="btn btn-square btn-ghost">
          <span><EditIcon /></span>
        </button>
      )}
    </>
  )
}

export default TaskEditButton