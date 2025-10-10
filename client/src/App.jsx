import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  const [ tasks, setTasks ] = useState([])
  const [ taskText, setTaskText ] = useState("")
  const [ priority, setPriority ] = useState("Normal") 
  const [ showTheWordSave, setShowTheWordSave ] = useState(false)
  const [ updatedTask, setUpdatedTask ] = useState({
    showUpdate: false,
    updateId: "",
    updateText: "",
    updatePriority: "",
    updateStatus: ""
  })
  // Order the tasks so that the newest ones appear at the top (*** MAYBE JUST REVERSE THE NOTES??? IDK ABOUT THE TASKS YET!)
  let reversedTasks = tasks.toReversed()

  let activeTasks = reversedTasks.filter(task => task.status === "Active")

  let completedTasks = reversedTasks.filter(task => task.status === "Completed")

  useEffect(() => {
    console.log("tasks", tasks)
  }, [tasks])

  const handleTaskAdd = () => {
    // Add to todo list
    let newTask = { id: self.crypto.randomUUID(), text: taskText, priority: priority, status: "Active"}
    setTasks([ ...tasks, newTask ])
    // Clear out form
    setTaskText("")
  }

  const handleTaskUpdate = (id) => {
    // Show editing text input (Open)
    if (!updatedTask.showUpdate) { // if the showUpdate is false
      // Get task based on id
      console.log("showTheWordSave top part #1", showTheWordSave)
      setShowTheWordSave(false)
      console.log("showTheWordSave top part #2", showTheWordSave)
      const editTask = tasks.find(task => task.id === id)
      setUpdatedTask({ showUpdate: true, updateId: editTask.id, updateText: editTask.text, updatePriority: editTask.priority, updateStatus: editTask.status })
      // console.log("updatedTask first part", updatedTask)
    } 
    // Hide editing input and update the task (Close)
    else {
      // console.log("updatedTask second part #1", updatedTask)
      console.log("showTheWordSave bottom part #1", showTheWordSave)
      setShowTheWordSave(true)
      console.log("showTheWordSave bottom part #2", showTheWordSave)
      let newTasks = tasks.map((task) => task.id === updatedTask.updateId ? { id: updatedTask.updateId, text: updatedTask.updateText, priority: updatedTask.updatePriority, status: updatedTask.updateStatus  } : task)
      setTasks(newTasks)
      // localStorage.setItem("tasks", JSON.stringify(newTasks))
      setUpdatedTask({ showUpdate: false, updateId: "", updateText: "", updatePriority: "", updateStatus: "" })
      // console.log("updatedTask second part #2", updatedTask)
    }
  }

  const handleTaskDelete = (id) => {
    // Filter out existing tasks by id and return new array without the deleted task
    let updatedTasks = tasks.filter(task => task.id !== id)
    setTasks(updatedTasks)
  }

  const handleTaskComplete = (id) => {
    let updatedTasks = tasks.map(task =>  task.id === id ? { id: id, text: task.text, priority: task.priority, status: "Completed" } : task)
    console.log("updatedTasks", updatedTasks)
    setTasks(updatedTasks)
  }

  // const badgeColors = task.priority === "Low" ? "badge-info" : task.priority === "Normal" ? "badge-success" : task.priority === "High" ? "badge-warning" : task.priority === "Urgent" ? "badge-error" : "badge-neutral"

  //* SVG ICONS
const editIcon = <svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" fill="currentColor" viewBox="0 0 640 640"><path d="M100.4 417.2C104.5 402.6 112.2 389.3 123 378.5L304.2 197.3L338.1 163.4C354.7 180 389.4 214.7 442.1 267.4L476 301.3L442.1 335.2L260.9 516.4C250.2 527.1 236.8 534.9 222.2 539L94.4 574.6C86.1 576.9 77.1 574.6 71 568.4C64.9 562.2 62.6 553.3 64.9 545L100.4 417.2zM156 413.5C151.6 418.2 148.4 423.9 146.7 430.1L122.6 517L209.5 492.9C215.9 491.1 221.7 487.8 226.5 483.2L155.9 413.5zM510 267.4C493.4 250.8 458.7 216.1 406 163.4L372 129.5C398.5 103 413.4 88.1 416.9 84.6C430.4 71 448.8 63.4 468 63.4C487.2 63.4 505.6 71 519.1 84.6L554.8 120.3C568.4 133.9 576 152.3 576 171.4C576 190.5 568.4 209 554.8 222.5C551.3 226 536.4 240.9 509.9 267.4z"/></svg>

const checkmarkIcon = <svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" fill="currentColor" viewBox="0 0 640 640"><path d="M320 576C178.6 576 64 461.4 64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576zM438 209.7C427.3 201.9 412.3 204.3 404.5 215L285.1 379.2L233 327.1C223.6 317.7 208.4 317.7 199.1 327.1C189.8 336.5 189.7 351.7 199.1 361L271.1 433C276.1 438 282.9 440.5 289.9 440C296.9 439.5 303.3 435.9 307.4 430.2L443.3 243.2C451.1 232.5 448.7 217.5 438 209.7z"/></svg>

const deleteIcon = <svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" fill="currentColor" viewBox="0 0 640 640"><path d="M232.7 69.9C237.1 56.8 249.3 48 263.1 48L377 48C390.8 48 403 56.8 407.4 69.9L416 96L512 96C529.7 96 544 110.3 544 128C544 145.7 529.7 160 512 160L128 160C110.3 160 96 145.7 96 128C96 110.3 110.3 96 128 96L224 96L232.7 69.9zM128 208L512 208L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 208zM216 272C202.7 272 192 282.7 192 296L192 488C192 501.3 202.7 512 216 512C229.3 512 240 501.3 240 488L240 296C240 282.7 229.3 272 216 272zM320 272C306.7 272 296 282.7 296 296L296 488C296 501.3 306.7 512 320 512C333.3 512 344 501.3 344 488L344 296C344 282.7 333.3 272 320 272zM424 272C410.7 272 400 282.7 400 296L400 488C400 501.3 410.7 512 424 512C437.3 512 448 501.3 448 488L448 296C448 282.7 437.3 272 424 272z"/></svg>

  return ( 
    <>
      <div data-theme="coffee" className="min-h-screen font-rubik">
      <Navbar />

      <div className="px-28 py-16">
  <div className="text-center pb-4 animate__animated animate__fadeInUp animate__slow">
    <div className="text-6xl font-titan leading-12">Cookie</div>
    <p className="font-delicious-handrawn text-2xl pl-2">To Do & Notes</p>
  </div>

{/* What will be cut into the Todo.jsx */}
  <div className="tabs tabs-lift animate__animated animate__fadeIn animate__slow">
        <label className="tab">
          <input type="radio" name="todo-list-tabs" defaultChecked />
          <span className="material-symbols-outlined me-1 opacity-80">
            list_alt
            </span>
          To Do List
        </label>
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <fieldset className="fieldset">
            <legend className="fieldset-legend tracking-wider uppercase text-sm">Add a new task:</legend>
            <div className="flex gap-x-4">
              <input id="add-task-text" type="text" className="input bg-neutral w-[65%]" placeholder="What to do..." value={taskText} onChange={(e) => setTaskText(e.target.value)} />
              <label id="select-priority-bg" className="select bg-neutral">
                <span className="label opacity-">Priority Level</span>
                <select id="add-task-priority" className="" value={priority} onChange={(e) => setPriority(e.target.value)} >
                  <option id="priority-low" value="Low" className="bg-info text-neutral hover:text-neutral-content">Low</option>
                  <option id="priority-normal" value="Normal" className="bg-success text-neutral hover:text-neutral-content">Normal</option>
                  <option id="priority-high" value="High" className="bg-warning text-neutral hover:text-neutral-content">High</option>
                  <option id="priority-urgent" value="Urgent" className="bg-error text-neutral hover:text-neutral-content">Urgent</option>
                </select>
              </label>
              <button onClick={handleTaskAdd} id="add-task-button" className="btn btn-outline">Add Task</button>
              <button id="cancel-task-text" className="btn btn-soft btn-warning">Cancel</button>
            </div>
          </fieldset>

          <div className="p-4 pb-2 text-2xl tracking-wider uppercase mt-2 font-sue-ellen font-bold">Tasks</div>
          <ul id="todo-list-container" className="list bg-base-200 rounded-box shadow-md overflow-y-auto max-h-[70vh]">
          {activeTasks.map((task, index) => (
            <li key={task.id} className="list-row pb-1">
              <div id="task-id" className="text-4xl font-thin opacity-30 tabular-nums">{index + 1}</div>
              <div className="list-col-grow">
                <div>
                  {updatedTask.showUpdate && updatedTask.updateId === task.id ? (
                    <div className='flex flex-col'>
                  <select className="badge badge-neutral border-base-content/50" value={updatedTask.updatePriority} onChange={(e) => setUpdatedTask({ ...updatedTask, updatePriority: e.target.value })}>
                    <option disabled value={task.priority} className="bg-base-200">{task.priority}</option>
                    <option value="Low" className="bg-info text-neutral hover:text-neutral-content">Low</option>
                    <option value="Normal" className="bg-success text-neutral hover:text-neutral-content">Normal</option>
                    <option value="High" className="bg-warning text-neutral hover:text-neutral-content">High</option>
                    <option value="Urgent" className="bg-error text-neutral hover:text-neutral-content">Urgent</option>
                  </select>
                  <input type="text" placeholder="Edit task..." className="input input-sm mt-1 text-base mb-1"  value={updatedTask.updateText} onChange={(e) => setUpdatedTask({ ...updatedTask, updateText: e.target.value, updateStatus: task.status })} />
                  </div>
                  )
                  :
                  (
                    <>
                    <div className={`badge ${task.priority === "Low" ? "badge-info" : task.priority === "Normal" ? "badge-success" : task.priority === "High" ? "badge-warning" : task.priority === "Urgent" ? "badge-error" : "badge-neutral"}`}>{task.priority}</div>
                    <div className="pt-2 pb-1.5 text-base">{task.text}</div>
                    </>
                  )}
                </div>
                </div>
                <button onClick={() => handleTaskUpdate(task.id)} className="btn btn-square btn-ghost">
                {!showTheWordSave && updatedTask.updateId === task.id ? (<span>Save</span>) : (<span>{editIcon}</span>)}
                {/* {editIcon} */}
                </button>
                <button onClick={() => handleTaskComplete(task.id)} className="btn btn-square btn-ghost">
                  {checkmarkIcon}
                </button>
                <button onClick={() => handleTaskDelete(task.id)} className="btn btn-square btn-ghost">
                  {deleteIcon}
                </button>
              </li>
              ))}
          </ul>
        </div>

          {/* <!-- COMPLETED TASKS --> */}
        <label className="tab">
          <input type="radio" name="todo-list-tabs" />
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 me-1"><path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" /></svg>
          Completed
        </label>
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <div className="p-4 pb-2 text-2xl tracking-wider uppercase mt-2 font-sue-ellen font-bold">Completed Tasks</div>
          <ul id="completed-tasks-container" className="list bg-base-200 rounded-box shadow-md overflow-y-auto max-h-[80vh]">
          {completedTasks.map((task, index) => (
            <li key={task.id} className="list-row pb-1">
              <div id="task-id" className="text-4xl font-thin opacity-30 tabular-nums">{index + 1}</div>
              <div className="list-col-grow">
                <div>
                  {updatedTask.showUpdate && updatedTask.updateId === task.id ? (
                    <div className='flex flex-col'>
                  <select className="badge badge-neutral border-base-content/50" value={updatedTask.updatePriority} onChange={(e) => setUpdatedTask({ ...updatedTask, updatePriority: e.target.value })}>
                    <option disabled value={task.priority} className="bg-base-200">{task.priority}</option>
                    <option value="Low" className="bg-info text-neutral hover:text-neutral-content">Low</option>
                    <option value="Normal" className="bg-success text-neutral hover:text-neutral-content">Normal</option>
                    <option value="High" className="bg-warning text-neutral hover:text-neutral-content">High</option>
                    <option value="Urgent" className="bg-error text-neutral hover:text-neutral-content">Urgent</option>
                  </select>
                  <input type="text" placeholder="Edit task..." className="input input-sm mt-1 text-base mb-1"  value={updatedTask.updateText} onChange={(e) => setUpdatedTask({ ...updatedTask, updateText: e.target.value, updateStatus: task.status })} />
                  </div>
                  )
                  :
                  (
                    <>
                    <div className={`badge ${task.priority === "Low" ? "badge-info" : task.priority === "Normal" ? "badge-success" : task.priority === "High" ? "badge-warning" : task.priority === "Urgent" ? "badge-error" : "badge-neutral"}`}>{task.priority}</div>
                    <div className="pt-2 pb-1.5 text-base">{task.text}</div>
                    </>
                  )}
                </div>
                </div>
                <button onClick={() => handleTaskUpdate(task.id)} className="btn btn-square btn-ghost">
                {editIcon}
                </button>
                <button onClick={() => handleTaskComplete(task.id)} className="btn btn-square btn-ghost">
                  {checkmarkIcon}
                </button>
                <button onClick={() => handleTaskDelete(task.id)} className="btn btn-square btn-ghost">
                  {deleteIcon}
                </button>
              </li>
              ))}
          </ul>
        </div>

        <label className="tab">
          <input type="radio" name="todo-list-tabs" />
            {/* prettier-ignore */}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-4 me-1"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>
          Notes
        </label>
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <div className="py-2 text-sm tracking-wider uppercase font-bold">Add a new note:</div>
          <label className="floating-label">
            <input id="add-note-title" type="text" placeholder="Title" className="input input-md bg-neutral" />
            <span className="text-xl">Title</span>
          </label>
          <div className="pt-3">
            <label className="floating-label">
              {/* <!-- <input type="text" placeholder="Title" className="input input-md" /> --> */}
              <textarea id="add-note-text" className="textarea w-[100%] h-36 bg-neutral" placeholder="Type note here..."></textarea>
              <span>Note</span>
            </label>
          </div>
          <div className="pt-3 flex gap-x-4">
            <button onclick="handleAddNote()" id="add-note-button" className="btn btn-outline" disabled>Add Note</button>
            <button onclick="handleCancelNote()" id="cancel-note-text" className="btn btn-soft btn-warning">Cancel</button>
          </div>
          <div className="p-4 pb-2 text-2xl tracking-wider uppercase mt-2 font-sue-ellen font-bold">Notes</div>
          <ul id="notes-container" className="list bg-base-200 rounded-box shadow-md overflow-y-auto max-h-[80vh]">
          </ul>
        </div>

        <label className="tab opacity-80 hover:opacity-100">
          <input type="radio" name="todo-list-tabs" />
          <span className="text-error flex items-center">
            {/* prettier-ignore */}
          <span className="me-1"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-exclamation-diamond" viewBox="0 0 16 16">
            <path d="M6.95.435c.58-.58 1.52-.58 2.1 0l6.515 6.516c.58.58.58 1.519 0 2.098L9.05 15.565c-.58.58-1.519.58-2.098 0L.435 9.05a1.48 1.48 0 0 1 0-2.098zm1.4.7a.495.495 0 0 0-.7 0L1.134 7.65a.495.495 0 0 0 0 .7l6.516 6.516a.495.495 0 0 0 .7 0l6.516-6.516a.495.495 0 0 0 0-.7L8.35 1.134z"/>
            <path d="M7.002 11a1 1 0 1 1 2 0 1 1 0 0 1-2 0M7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0z"/>
          </svg></span>
          Urgent
        </span>
        </label>
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <div className="p-4 pb-2 text-2xl tracking-wider uppercase mt-2 font-sue-ellen font-bold">Urgent Priority Tasks</div>
          <ul id="urgent-tasks-container" className="list bg-base-200 rounded-box shadow-md overflow-y-auto max-h-[70vh]">
          </ul>
        </div>

        <label className="tab opacity-80 hover:opacity-100">
          <input type="radio" name="todo-list-tabs" />
          <span className="text-warning flex items-center">
            {/* prettier-ignore */}
          <span className="me-1"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-exclamation-lg" viewBox="0 0 16 16">
            <path d="M7.005 3.1a1 1 0 1 1 1.99 0l-.388 6.35a.61.61 0 0 1-1.214 0zM7 12a1 1 0 1 1 2 0 1 1 0 0 1-2 0"/>
          </svg></span>
          High
        </span>
        </label>
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <div className="p-4 pb-2 text-2xl tracking-wider uppercase mt-2 font-sue-ellen font-bold">High Priority Tasks</div>
          <ul id="high-tasks-container" className="list bg-base-200 rounded-box shadow-md overflow-y-auto max-h-[70vh]">
          </ul>
        </div>

        <label className="tab opacity-80 hover:opacity-100">
          <input type="radio" name="todo-list-tabs" />
          <span className="text-success flex items-center">
            {/* prettier-ignore */}
          <span className="me-1"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="m331-668 102-137q8.8-11.87 20.9-17.44Q466-828 480-828q14 0 26.1 5.56 12.1 5.57 20.9 17.44l102 137 158 54q20 7 30.5 22.66t10.5 34.6q0 8.74-2.57 17.31-2.56 8.57-8.43 16.43L713-384l4 150q1 26.14-17.35 44.07T657-172q1 0-17-2l-160-48-160 48q-5 2-9.24 2H303q-25 0-43-17.93T243-234l4-151-104-138q-5.87-7.96-8.43-16.64Q132-548.32 132-557q0-18.83 11.07-35.03Q154.15-608.22 174-615l157-53Zm18 24-165 56q-15 5-20.5 20.5T168-539l108 146-5 159q-1 17 12 27t29 5l168-49 168 50q16 5 29-5t12-27l-5-160 108-144q10-13 4.5-28.5T776-586l-165-58-106-142q-9-13-25-13t-25 13L349-644Zm131 145Z"/></svg></span>
          Normal
          </span>
        </label>
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <div className="p-4 pb-2 text-2xl tracking-wider uppercase mt-2 font-sue-ellen font-bold">Normal Priority Tasks</div>
          <ul id="normal-tasks-container" className="list bg-base-200 rounded-box shadow-md overflow-y-auto max-h-[70vh]">
          </ul>
        </div>

        <label className="tab opacity-80 hover:opacity-100">
          <input type="radio" name="todo-list-tabs" />
          <span className="text-info flex items-center">
          <span className="material-symbols-outlined me-1 opacity-80">
            {/* prettier-ignore */}
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="M392-342h176v-28H428l140-180v-28H392v28h140L392-370v28ZM212-212v-28h60v-328q0-77 49.5-135T446-774v-20q0-14.17 9.88-24.08 9.88-9.92 24-9.92t24.12 9.92q10 9.91 10 24.08v20q75 13 124.5 71T688-568v328h60v28H212Zm268-282Zm-.18 382q-24.82 0-42.32-17.63Q420-147.25 420-172h120q0 25-17.68 42.5-17.67 17.5-42.5 17.5ZM300-240h360v-328q0-75-52.5-127.5T480-748q-75 0-127.5 52.5T300-568v328Z"/></svg>
            </span>
          Low
          </span>
        </label>
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <div className="p-4 pb-2 text-2xl tracking-wider uppercase mt-2 font-sue-ellen font-bold">Low Priority Tasks</div>
          <ul id="low-tasks-container" className="list bg-base-200 rounded-box shadow-md overflow-y-auto max-h-[70vh]">
          </ul>
        </div>
      </div>
      {/* End cut */}
    </div>
      </div>
    </>
  )
}

export default App
