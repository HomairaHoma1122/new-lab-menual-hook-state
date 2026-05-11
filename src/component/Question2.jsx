import { useState } from "react"

export default function Question2(){
    const[value, getValue] = useState("");
    return (
        <div>
            <div style={{margin: "12px auto", border: "1px solid blue", width: "100%", height: "120px"}}>
            <h1 style={{textAlign: "center", color: "green"}}>{value}</h1>
            <input value={value} onChange={(event)=> getValue(event.target.value)} style={{border: "1px solid black", margin: "auto", padding: "7px 20px"}} type="text" />
              </div>
        </div>
    )
}