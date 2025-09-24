import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <input type="text" name="title" id="title" placeholder="Title" />
        <br />
        <input type="text" name="dec" id="dec" placeholder="Description" />
        <br />
        <button>Add</button>
      </div>
      <div>
        <h1>Title</h1>
        <br />
        <h1>Description</h1>
        <br />
      </div>
    </>
  );
}

export default App;
