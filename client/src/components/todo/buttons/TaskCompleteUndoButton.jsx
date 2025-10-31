import { ImUndo2 } from "react-icons/im";

const TaskCompleteUndoButton = ({ task, handleTaskCompleteUndo }) => {
  return (
    <>
      <div className="tooltip" data-tip="Undo complete">
        <button onClick={() => handleTaskCompleteUndo(task, task.id)} className="btn btn-square btn-ghost bg-base-100/70">
          <ImUndo2 size={20} />
        </button>
      </div>
    </>
  )
}

export default TaskCompleteUndoButton