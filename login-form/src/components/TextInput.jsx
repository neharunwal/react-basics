import { useState, useRef } from 'react';
import './TextInput.css';
import './button.css';

export function TextInput() {
    const [showPassword, setShowPassword] = useState('password');
    const passwordRef = useRef(null);

    function ShowPassword () {
        const passwordElem = passwordRef.current;
        
        const newType = showPassword === "password" ?  'text' : 'password';
        setShowPassword(newType);
    }

    return(
        <>
            <input placeholder="Email" /><br/>
            <input placeholder="Password" type={showPassword} ref={passwordRef}/>
            <button
                onClick={ShowPassword}
            >{showPassword === "password" ? "Show" : "Hide"}</button><br/>
        </>
    );
}