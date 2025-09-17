import React from "react";
import LessInput from "../../shared/StateLessInputs/LessInput";

const AddTask = () => {
    
    const addNameForOnChangeInput = (Text) => {
        console.log(Text);
    }
    
    return (
        <div className="add-tasks-container">
            <form className="ass-tasks-container_form">
            <LessInput placeholder="Введите ваше имя" type='text' onShangeProps={addNameForOnChangeInput} />
            </form>
        </div>    
    )
};

export default AddTask;