import { useState } from "react";
import Stopwatch from "./stopwatch/Stopwatch";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <Stopwatch></Stopwatch>
    </div>
  );
}

export default App;
