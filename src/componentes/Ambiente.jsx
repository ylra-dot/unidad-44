import { useState } from "react";

export function Ambiente() {
  const [oscuro, setOscuro] = useState(false);
 const estiloAmbiente = {
    backgroundColor: oscuro ? 'black' : 'white',
    color: oscuro ? 'white' : 'black',
    height: '30vh',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'background-color 0.2s, color 0.2s',
    borderRadius: '8px',
    margin: '20px',
    fontsize: '20px',
  };
  return (
    <div style={estiloAmbiente}>
      <h1>Ambiente:{oscuro ?'oscuro':'claro'}</h1>
      <button onClick={() => setOscuro(!oscuro)}>Cambiar</button>
    </div>
  );
}