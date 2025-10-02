import './App.css'
import { Contador } from './componentes/Contador'
import { Ambiente } from './componentes/Ambiente'

export function App() {
  //Estructuracion 
  const animales = ['perro', 'gato', 'pez', 'loro', 'tortuga']  
  //Desestructturacion
  const [animal1, animal2, animal3, animal4, animal5] = animales
  console.log(animal1)
  console.log(animal2)
  console.log(animal3) 
  console.log(animal4)
  console.log(animal5)

  return (
    <>
    <h1>Uso de useState</h1>
    <div><Contador /></div>
    <div><Ambiente/></div>
   
    </>
  )
}



export default App
