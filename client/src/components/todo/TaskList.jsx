import { ImUndo2 } from "react-icons/im";
import EditIcon from "../icons/EditIcon";
import CheckmarkIcon from "../icons/CheckmarkIcon";
import DeleteIcon from "../icons/DeleteIcon";
// Prob eventually delete this, since I ended up transferring all the logic from this component into the "Tasks" component

const TaskList = ({ tasks, setTasks, updatedTask, setUpdatedTask, field, value }) => {
  return (
    <>
      {tasks.filter(task => task[field] === value).map((task, index) => (
        <li key={task.id} className="list-row pb-1">
          <div
            id="task-id"
            className="text-4xl font-thin opacity-30 tabular-nums"
          >
            {index + 1}
          </div>
          <div className="list-col-grow">
            <div>
              {updatedTask.showUpdate && updatedTask.updateId === task.id ? (
                <div className="flex flex-col">
                  <select
                    className="badge badge-neutral border-base-content/50"
                    value={updatedTask.updatePriority}
                    onChange={(e) =>
                      setUpdatedTask({
                        ...updatedTask,
                        updatePriority: e.target.value,
                      })
                    }
                  >
                    <option
                      disabled
                      value={task.priority}
                      className="bg-base-200"
                    >
                      {task.priority}
                    </option>
                    <option
                      value="Low"
                      className="bg-info text-neutral hover:text-neutral-content"
                    >
                      Low
                    </option>
                    <option
                      value="Normal"
                      className="bg-success text-neutral hover:text-neutral-content"
                    >
                      Normal
                    </option>
                    <option
                      value="High"
                      className="bg-warning text-neutral hover:text-neutral-content"
                    >
                      High
                    </option>
                    <option
                      value="Urgent"
                      className="bg-error text-neutral hover:text-neutral-content"
                    >
                      Urgent
                    </option>
                  </select>
                  <input
                    type="text"
                    placeholder="Edit task..."
                    className="input input-sm mt-1 text-base mb-1"
                    value={updatedTask.updateText}
                    onChange={(e) =>
                      setUpdatedTask({
                        ...updatedTask,
                        updateText: e.target.value,
                        updateStatus: task.status,
                      })
                    }
                  />
                </div>
              ) : (
                <>
                  <div
                    className={`badge ${
                      task.priority === "Low"
                        ? "badge-info"
                        : task.priority === "Normal"
                        ? "badge-success"
                        : task.priority === "High"
                        ? "badge-warning"
                        : task.priority === "Urgent"
                        ? "badge-error"
                        : "badge-neutral"
                    }`}
                  >
                    {task.priority}
                  </div>
                  <div className="pt-2 pb-1.5 text-base">{task.text}</div>
                </>
              )}
            </div>
          </div>
          {field === "status" && value === "Completed" ? (
            <>
          <button
            onClick={() => handleTaskCompleteUndo(task.id)}
            className="btn btn-square btn-ghost"
          >
            <ImUndo2 size={20} />
          </button>
          <button
            onClick={() => handleTaskUpdate(task.id)}
            className="btn btn-square btn-ghost"
          >
            <EditIcon />
          </button>
          <button
            onClick={() => handleTaskDelete(task.id)}
            className="btn btn-square btn-ghost"
          >
            <DeleteIcon />
          </button>
          </>
          )
        :
        (
          <>
            <button onClick={() => handleTaskUpdate(task.id)} className="btn btn-square btn-ghost">
            {!showTheWordSave && updatedTask.updateId === task.id ? (<span>Save</span>) : (<span><EditIcon /></span>)}
            </button>
            <button onClick={() => handleTaskComplete(task.id)} className="btn btn-square btn-ghost">
              <CheckmarkIcon />
            </button>
            <button onClick={() => handleTaskDelete(task.id)} className="btn btn-square btn-ghost">
              <DeleteIcon />
            </button>
          </>
        )}
        </li>
      ))}
    </>
  );
};

export default TaskList
