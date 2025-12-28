import React, { useContext } from 'react';
import { themeContext } from "../App";

const ChildC = () => {
    // const user = useContext(userContext);
    const { theme, setTheme } = useContext(themeContext)

    const func = () => {
        if (theme === "light") {
            setTheme("dark")
        }
        else{
            setTheme("light")
        }
    }


    return (
        <div>
            <button onClick={func}>
                Change Theme
            </button>
        </div>
    );
};

export default ChildC;
