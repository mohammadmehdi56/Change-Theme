import './App.css';
import { createContext, useState } from "react";
import ChildA from './components/ChildA';

// step 1:create Context
// const userContext = createContext();
const themeContext = createContext()
//step 2 wrap all the child inside the provider
//step 3 passvalue
//step 4 consumer ka ander jaake consume karlo  

function App() {
  // const [user, setUser] = useState({ name: "love" });
  const [theme, setTheme] = useState("light")
  return (

    <themeContext.Provider value={{ theme, setTheme }}>
      <div id="Container" style={{ backgroundColor: theme === "light" ? "beige" : "black" }}>
        <ChildA />
      </div>
    </themeContext.Provider>

    // <userContext.Provider value={user}>
    //   <ChildA />
    // </userContext.Provider>
  )
}

export default App;
// export { userContext };
export { themeContext }
