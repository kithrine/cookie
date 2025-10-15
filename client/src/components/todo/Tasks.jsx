import { useState, useEffect } from 'react'
import { ImUndo2 } from "react-icons/im";

const Tasks = ({ tasks, setTasks, updatedTask, setUpdatedTask, editIcon, checkmarkIcon, deleteIcon, field, value }) => {
  const [ showTheWordSave, setShowTheWordSave ] = useState(false)
  
  // Order the tasks so that the newest ones appear at the top
  let reversedTasks = tasks.toReversed()
  let activeTasks = reversedTasks.filter(task => task.status === "Active")

  const handleTaskUpdate = (id) => {
    // Show editing text input (Open)
    if (!updatedTask.showUpdate) { // if the showUpdate is false
      // Get task based on id
      setShowTheWordSave(false)
      const editTask = tasks.find(task => task.id === id)
      setUpdatedTask({ showUpdate: true, updateId: editTask.id, updateText: editTask.text, updatePriority: editTask.priority, updateStatus: editTask.status })
    } 
    // Hide editing input and update the task (Close)
    else {
      setShowTheWordSave(true)
      let newTasks = tasks.map((task) => task.id === updatedTask.updateId ? { id: updatedTask.updateId, text: updatedTask.updateText, priority: updatedTask.updatePriority, status: updatedTask.updateStatus  } : task)
      setTasks(newTasks)
      localStorage.setItem("tasks", JSON.stringify(newTasks))
      setUpdatedTask({ showUpdate: false, updateId: "", updateText: "", updatePriority: "", updateStatus: "" })
    }
  }

  const handleTaskDelete = (id) => {
    // Filter out existing tasks by id and return new array without the deleted task
    let updatedTasks = tasks.filter(task => task.id !== id)
    setTasks(updatedTasks)
    localStorage.setItem("tasks", JSON.stringify(updatedTasks))
  }

  const handleTaskComplete = (id) => {
    let updatedTasks = tasks.map(task =>  task.id === id ? { id: id, text: task.text, priority: task.priority, status: "Completed" } : task)
    setTasks(updatedTasks)
    localStorage.setItem("tasks", JSON.stringify(updatedTasks))
  }

  const handleTaskCompleteUndo = (id) => {
    let updatedTasks = tasks.map(task => task.id === id ? { id: id, text: task.text, priority: task.priority, status: "Active" } : task)
    setTasks(updatedTasks)
    localStorage.setItem("tasks", JSON.stringify(updatedTasks))
  }

  return (
    <>
      {reversedTasks.filter(task => task[field] === value).map((task, index) => (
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
                    <option disabled value={task.priority} className="bg-base-200">
                      {task.priority}
                    </option>
                    <option value="Low" className="bg-info text-neutral hover:text-neutral-content">
                      Low
                    </option>
                    <option value="Normal" className="bg-success text-neutral hover:text-neutral-content">
                      Normal
                    </option>
                    <option value="High" className="bg-warning text-neutral hover:text-neutral-content">
                      High
                    </option>
                    <option value="Urgent" className="bg-error text-neutral hover:text-neutral-content">
                      Urgent
                    </option>
                  </select>
                  <input
                    type="text"
                    placeholder="Edit task..."
                    className="input input-sm mt-1 text-base mb-1 w-full"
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
                      task.priority === "Low" ? "badge-info" : task.priority === "Normal" ? "badge-success" : task.priority === "High" ? "badge-warning" : task.priority === "Urgent" ? "badge-error" : "badge-neutral"}`}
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
          <button onClick={() => handleTaskCompleteUndo(task.id)} className="btn btn-square btn-ghost">
            <ImUndo2 size={20} />
          </button>
          <button onClick={() => handleTaskUpdate(task.id)} className="btn btn-square btn-ghost">
            {editIcon}
          </button>
          <button onClick={() => handleTaskDelete(task.id)} className="btn btn-square btn-ghost">
            {deleteIcon}
          </button>
          </>
          )
        :
        (
          <>
            <button onClick={() => handleTaskUpdate(task.id)} className="btn btn-square btn-ghost">
            {!showTheWordSave && updatedTask.updateId === task.id ? (<span>Save</span>) : (<span>{editIcon}</span>)}
            </button>
            <button onClick={() => handleTaskComplete(task.id)} className="btn btn-square btn-ghost">
              {checkmarkIcon}
            </button>
            <button onClick={() => handleTaskDelete(task.id)} className="btn btn-square btn-ghost">
              {deleteIcon}
            </button>
          </>
        )}
        </li>
      ))}
    </>
  );
}

// const Tasks = ({ tasks,  setTasks, updatedTask, setUpdatedTask, editIcon, checkmarkIcon, deleteIcon }) => {
//   const [ showTheWordSave, setShowTheWordSave ] = useState(false)
  
//   // Order the tasks so that the newest ones appear at the top
//   let reversedTasks = tasks.toReversed()

//   let activeTasks = reversedTasks.filter(task => task.status === "Active")

//   const handleTaskUpdate = (id) => {
//     // Show editing text input (Open)
//     if (!updatedTask.showUpdate) { // if the showUpdate is false
//       // Get task based on id
//       setShowTheWordSave(false)
//       const editTask = tasks.find(task => task.id === id)
//       setUpdatedTask({ showUpdate: true, updateId: editTask.id, updateText: editTask.text, updatePriority: editTask.priority, updateStatus: editTask.status })
//     } 
//     // Hide editing input and update the task (Close)
//     else {
//       setShowTheWordSave(true)
//       let newTasks = tasks.map((task) => task.id === updatedTask.updateId ? { id: updatedTask.updateId, text: updatedTask.updateText, priority: updatedTask.updatePriority, status: updatedTask.updateStatus  } : task)
//       setTasks(newTasks)
//       localStorage.setItem("tasks", JSON.stringify(newTasks))
//       setUpdatedTask({ showUpdate: false, updateId: "", updateText: "", updatePriority: "", updateStatus: "" })
//     }
//   }

//   const handleTaskDelete = (id) => {
//     // Filter out existing tasks by id and return new array without the deleted task
//     let updatedTasks = tasks.filter(task => task.id !== id)
//     setTasks(updatedTasks)
//     localStorage.setItem("tasks", JSON.stringify(updatedTasks))
//   }

//   const handleTaskComplete = (id) => {
//     let updatedTasks = tasks.map(task =>  task.id === id ? { id: id, text: task.text, priority: task.priority, status: "Completed" } : task)
//     setTasks(updatedTasks)
//     localStorage.setItem("tasks", JSON.stringify(updatedTasks))
//   }

//   return (
//     <>
//       <div className="p-4 pb-2 text-2xl tracking-wider uppercase mt-2 font-sue-ellen font-bold">Tasks</div>
//       <ul id="todo-list-container" className="list bg-base-200 rounded-box shadow-md overflow-y-auto max-h-[70vh]">
//       {activeTasks.map((task, index) => (
//         <li key={task.id} className="list-row pb-1">
//           <div id="task-id" className="text-4xl font-thin opacity-30 tabular-nums">{index + 1}</div>
//           <div className="list-col-grow">
//             <div>
//               {updatedTask.showUpdate && updatedTask.updateId === task.id ? (
//                 <div className='flex flex-col'>
//                   <select className="badge badge-neutral border-base-content/50" value={updatedTask.updatePriority} onChange={(e) => setUpdatedTask({ ...updatedTask, updatePriority: e.target.value })}>
//                     <option disabled value={task.priority} className="bg-base-200">{task.priority}</option>
//                     <option value="Low" className="bg-info text-neutral hover:text-neutral-content">Low</option>
//                     <option value="Normal" className="bg-success text-neutral hover:text-neutral-content">Normal</option>
//                     <option value="High" className="bg-warning text-neutral hover:text-neutral-content">High</option>
//                     <option value="Urgent" className="bg-error text-neutral hover:text-neutral-content">Urgent</option>
//                   </select>
//                   <input type="text" placeholder="Edit task..." className="input input-sm mt-1 text-base mb-1" value={updatedTask.updateText} onChange={(e) => setUpdatedTask({ ...updatedTask, updateText: e.target.value, updateStatus: task.status })} />
//                 </div>
//               )
//               :
//               (
//                 <>
//                 <div className="flex flex-col">
//                 <div className={`badge ${task.priority === "Low" ? "badge-info" : task.priority === "Normal" ? "badge-success" : task.priority === "High" ? "badge-warning" : task.priority === "Urgent" ? "badge-error" : "badge-neutral"}`}>{task.priority}</div>
//                 <div className="pt-2 pb-1.5 text-base">{task.text}</div>
//                 </div>
//                 </>
//               )}
//             </div>
//             </div>
//             <button onClick={() => handleTaskUpdate(task.id)} className="btn btn-square btn-ghost">
//             {!showTheWordSave && updatedTask.updateId === task.id ? (<span>Save</span>) : (<span>{editIcon}</span>)}
//             </button>
//             <button onClick={() => handleTaskComplete(task.id)} className="btn btn-square btn-ghost">
//               {checkmarkIcon}
//             </button>
//             <button onClick={() => handleTaskDelete(task.id)} className="btn btn-square btn-ghost">
//               {deleteIcon}
//             </button>
//           </li>
//           ))}
//       </ul>
//     </>
//   )
// }

export default Tasks