import { useState, useEffect } from 'react'

const AddTaskForm = ({ tasks, setTasks }) => {
  const [ taskText, setTaskText ] = useState("")
  const [ priority, setPriority ] = useState("Normal") 

  const handleTaskAdd = () => {
    // Add to todo list
    // way #1
    // let newTask = { id: self.crypto.randomUUID(), text: taskText, priority: priority, status: "Active"}
    // setTasks([ ...tasks, newTask ])
    // way #2
    let newTasks = [ ...tasks, { id: self.crypto.randomUUID(), text: taskText, priority: priority, status: "Active"}]
    setTasks(newTasks)
    // Set localStorage
    localStorage.setItem("tasks", JSON.stringify(newTasks))
    // Clear out form
    setTaskText("")
    setPriority("Normal")
  }

  return (
    <>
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
    </>
  )
}

export default AddTaskForm