import { useState } from "react"
import Question2 from "./component/Question2";
import Question3 from "./component/Question3";
import Question4 from "./component/Question4";

export default function App(){


  const [text, setText] = useState("Homaira")
  const [count, setCount] = useState(0);
  return (
    <div>
     
      <h1 style={{textAlign: "center", fontSize: "32px"}}>{count}</h1>
      <button onClick={()=> setCount(count + 1)}>Afzaiesh</button>
       <Question2/>
       <Question3/>
       <Question4/>
    </div>
  )
}