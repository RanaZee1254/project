/* eslint-disable react-hooks/immutability */
import { useState } from "react";

function App(){
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState("light");
  if (theme==="light"){
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
  }
  else{
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
  }

  return(
    <div>
      <h1>Hello</h1>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>
      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle Theme
      </button>
    </div>
  )
}
export default App;