import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setSearchTerm } from "../../redux/taskSlice";
import Tasks from "./Tasks";

const ActiveTasks = () => {

  const dispatch = useDispatch()
  
  const handleSearch = (e) => {
    dispatch(setSearchTerm(e.target.value))
  }
  
  return (
    <>
      <div className="flex justify-between items-center">
        <div className="p-4 pb-2 text-2xl tracking-wider uppercase mt-2 font-sue-ellen font-bold">Tasks</div>

        <div className="">
          <input onChange={handleSearch} id="searchbox" type="text" placeholder="Search tasks & notes!" className="input input-bordered min-w-[20vw] md:w-auto" />
        </div>
      </div>
      <ul id="todo-list-container" className="list bg-base-200 rounded-box shadow-md overflow-y-auto max-h-[70vh] overflow-x-hidden">
        <Tasks field="status" value="Active" />
      </ul>
    </>
  )
}

export default ActiveTasks