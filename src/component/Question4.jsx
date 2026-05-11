import { useState } from "react"

export default function Question4(){
    const [listTodo, setListTodo] = useState(["Do HomeWork", "reading book", "go Art class"]);
    return (
        <div>
            <input placeholder="Done another duty?" type="text" style={{border: "1px solid blue", 
                 display: "flex",
                 padding: "9px auto",
                justifyContent: "center",
                textAlign: "center",
                alignItems: "center",
                margin: "auto"
            }}
            />
            <button>Save</button>
            <div>{listTodo.map((t,index)=> (
            
              <div key={index}>
                <h1>{t}</h1>
            
              </div>

            ))}</div>
        </div>
    )
}