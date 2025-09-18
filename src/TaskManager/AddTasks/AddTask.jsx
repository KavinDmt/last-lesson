import React from "react";
import LessInput from "../../shared/StateLessInputs/LessInput";
import './AddTask.css';
import FullInput from "../../shared/StateFullinputs/FullInput";

const AddTask = ({ onClose, onAdd, setTask }) => {

    const addNameForOnChangeInput = (Text) => {
        console.log(Text);
    }

    return (
        <div className="add-tasks-container">
            <form className="ass-tasks-container_form_add-task-form" onSubmit={(e) => {
                e.preventDefault();
                console.log(e);
                onAdd(e.target)
            }}>
                <div className="add-task-form_maintaner">
                    <p className='label'>Исполнитель</p>
                    <div className='maintainer-info-container'>
                        <LessInput placeholder="Введите ваше имя" type='text' name={'name'} onShangeProps={addNameForOnChangeInput} classes='maintaner-item' />
                        <LessInput placeholder="Введите ваше фамилия" type='text' name={'surname'} onShangeProps={addNameForOnChangeInput} classes='maintaner-item' />
                        <LessInput placeholder="Введите ваше отчество" type='text' name={'lastname'} onShangeProps={addNameForOnChangeInput} classes='maintaner-item' />
                    </div>
                </div>
                <div>
                    <p className='label'>Введите дату рождения</p>
                    <FullInput name={'date'} localType='date' />
                </div>
                <div>
                    <p className='label'>Описание задачи</p>
                    <FullInput name={'desc'} localType='text-area' placeholder='Введите описание задачи' />
                </div>
                <button className='btn form-btn' type='submit'>Добавить</button>
                <button className='btn form-btn' onClick={() => onClose()}>Отмена</button>
            </form>
        </div>
    )
};

export default AddTask;