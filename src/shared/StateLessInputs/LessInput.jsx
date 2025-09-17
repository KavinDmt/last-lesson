import React from "react";

const LessInput = ({type, placeholder, label, classes, isDate, onShangeProps}) => {
    return (
        <input type={type} placeholder={placeholder} className={classes} onChange={() => onShangeProps()} />
    ) 
};

export default LessInput;