import { PiDotsThreeOutlineVerticalFill } from "react-icons/pi";
import { RiPushpinFill, RiUnpinFill } from "react-icons/ri";
import { IoCloseSharp } from "react-icons/io5";
import { BiSolidArchive } from "react-icons/bi";
import { ImUndo2 } from "react-icons/im";



const TaskActionsButton = ({ task, handleTaskPin, handleTaskUnpin, handleTaskArchive, handleTaskCompleteUndo }) => {

  
  return (
    <>
      <div className="dropdown dropdown-left">
        <div tabIndex={0} className="tooltip text-xs" data-tip="More actions">
          <button tabIndex={0} type="button" className="btn btn-square btn-ghost bg-base-100/70">
            <PiDotsThreeOutlineVerticalFill size={20} />
          </button>
        </div>
        <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-41 p-2 shadow-sm">

          {task.pinned === false ? 
            (
              <li onClick={() => {handleTaskPin(task, task.id); document.activeElement.blur()}}><a><RiPushpinFill /> Pin task</a></li>
            )
            : 
            (
              <li onClick={() => {handleTaskUnpin(task, task.id); document.activeElement.blur()}}><a><RiUnpinFill /> Unpin task</a></li>
            )
          }

          <li onClick={() => {handleTaskArchive(task, task.id); document.activeElement.blur()}}><a><BiSolidArchive /> Archive</a></li>

          {task.status === "Completed" &&
            <li onClick={() => {handleTaskCompleteUndo(task, task.id); document.activeElement.blur()}}><a><ImUndo2 /> Undo complete</a></li>
          }

          <li onClick={() => document.activeElement.blur()}><a><IoCloseSharp /> Close</a></li>
        </ul>
      </div>
    </>
  )
}

export default TaskActionsButton