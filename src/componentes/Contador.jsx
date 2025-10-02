import { useState } from "react";

export function Contador(){
    let [contador, setContador] = useState(0)
     

    return(<>
     <div style={{backgroundColor: "lightgray", margin: "20px", padding: "20px", borderRadius: "10px", textAlign: "center"}}>
        <h1>Contador: {contador}</h1>
        <button onClick={() => setContador(contador + 1)}>incrementar +1</button>
        <span style={{ margin: " 10px" }}></span>
        <button onClick={() => setContador(contador - 1)}>decrementar -1</button>
     </div>
    </>)

}