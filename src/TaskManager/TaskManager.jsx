import React, { useState } from "react";
import AddTask from "./AddTasks/AddTask";

const TaskManager = () => {
    
    const [addTaskIsOpened, setAddTaskIsOpened] = useState(false)
    
    return (
      <div className="tasks-container">
        <button className="btn tasks-container_add-task-button" onClick={() => setAddTaskIsOpened(!addTaskIsOpened)}>
            Добавить задачу
        </button>
        {addTaskIsOpened && <AddTask />}
      </div>  
    )
};

export default TaskManager;