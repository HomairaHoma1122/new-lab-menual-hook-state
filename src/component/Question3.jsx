import { useRef } from "react"

export default function Question3(){

    const inputRef = useRef(null);
    function clicking(){
     inputRef.current.focus();
    }
    return (
        <div>

            <input ref={inputRef} style={{
                border: "1px solid black",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                margin: "auto"
            }} type="text" />
            <button onClick={clicking}>Clicking</button>
        </div>
    )
}