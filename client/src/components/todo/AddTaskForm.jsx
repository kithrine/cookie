import { useState, useEffect } from 'react'
import { useDispatch } from "react-redux"
import { addTask } from '../../redux/taskSlice'

const AddTaskForm = ({ tasks, setTasks }) => {
  const [ taskText, setTaskText ] = useState("")
  const [ priority, setPriority ] = useState("Normal")
  const dispatch = useDispatch() 

  const [ taskCreateForm, setTaskCreateForm ] = useState({
    title: "",
    text: "",
    priority: "Normal",
    status: "Active",
    date: new Date(),
    pinned: false
  })

  useEffect(() => {
    console.log("taskCreateForm", taskCreateForm)
  }, [taskCreateForm])

  const handleTaskAdd = () => {
    // Add to todo list
    dispatch(addTask(taskCreateForm))
    
    // Clear out form
    setTaskCreateForm({ text: "", priority: "Normal"})
  }

  return (
    <>
      <fieldset className="fieldset">
            <legend className="fieldset-legend tracking-wider uppercase text-sm">Add a new task:</legend>
            <div className="flex gap-x-4">
              <input id="add-task-text" type="text" className="input bg-neutral w-[65%]" placeholder="What to do..." value={taskCreateForm.text} onChange={(e) => setTaskCreateForm({ ...taskCreateForm, text: e.target.value })} />
              <label id="select-priority-bg" className="select bg-neutral">
                <span className="label opacity-">Priority Level</span>
                <select id="add-task-priority" className="" value={taskCreateForm.priority} onChange={(e) => setTaskCreateForm({ ...taskCreateForm, priority: e.target.value })} >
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