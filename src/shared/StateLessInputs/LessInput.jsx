import React from "react";

const LessInput = ({type, placeholder, label, classes, isDate, onShangeProps, propsName}) => {
    return (
        <input name={propsName} type={type} placeholder={placeholder} className={classes} onChange={(e) => onShangeProps(e.target.value)} />
    ) 
};

export default LessInput;