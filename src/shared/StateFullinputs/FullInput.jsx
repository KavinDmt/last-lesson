import React, { useState } from "react";

const FullInput = ({ localType, placeholder, propsName }) => {

    const [isValid, setIsValid] = useState(false);
    const [disable, setDisable] = useState(false);

    const isValidDateValue = (date) => {
        setDisable(date.split('-')[0] > 2005);
    }

    switch (localType) {
        case 'date':
            return (
                <>
                    {disable &&<label>Вы младше 18 лет, к сожалению задача для вас недоступна</label>}
                    <input name={propsName} type="date" className={isValid ? 'is-not-valid' : 'valid'} onChange={(e) => isValidDateValue(e.target.value)} />
                </>
            );
        case 'password':
            return (
                <input name={propsName} type="password" className={isValid ? 'is-not-valid' : 'valid'} />
            )
         case 'text-area':
            return (
                <textarea name={propsName} placeholder={placeholder} className='textarea'>

                </textarea>
            )    
    }


};

export default FullInput