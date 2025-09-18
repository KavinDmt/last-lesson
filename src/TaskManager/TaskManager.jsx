import React, { useState } from "react";
import AddTask from "./AddTasks/AddTask";

const TaskManager = () => {

  const [addTaskIsOpened, setAddTaskIsOpened] = useState(false);
  const [taskList, setTaskList] = useState([]);
  const [task, setTask] = useState({});

  const onCloseAddTask = () => {
    setAddTaskIsOpened(false); 
  }

  const onAdd = (e) =>{
    console.log(e, 'onAdd');
  }


  return (
    <div className="tasks-container">
      {addTaskIsOpened && <div className='midle-ware-for-pop-up'></div>}
      <button className="btn tasks-container_add-task-button" onClick={() => setAddTaskIsOpened(!addTaskIsOpened)}>
        Добавить задачу
      </button>
      {addTaskIsOpened && <AddTask onClose={onCloseAddTask} onAdd={onAdd}/>}
    </div>
  )
};

export default TaskManager;