import { useState } from 'react'
import Contador from './components/Contador'
import Ejercicio2 from './components/Ejercicio2'
import Ejercicio3 from './components/Ejercicio3'
import Ejercicio4 from './components/Ejercicio4'
import Ejercicio5 from './components/Ejercicio5'
import Ejercicio6 from './components/Ejercicio6'
import Ejercicio7 from './components/Ejercicio7'
import Ejercicio8 from './components/Ejercicio8Padre'
import Ejercicio9 from './components/Ejercicio9'
import Ejercicio10 from './components/Ejercicio10'
import Ejercicio11 from './components/Ejercicio11'
import Ejercicio12 from './components/Ejercicio12Padre'
import Ejercicio13 from './components/Ejercicio13Padre'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Contador/>
      <Ejercicio2/>
      <Ejercicio3/>
      <Ejercicio4/>
      <Ejercicio5/>
      <Ejercicio6/>
      <Ejercicio7/>
      <Ejercicio8/>
      <Ejercicio9/>
      <Ejercicio10/>
      <Ejercicio11/>
      <Ejercicio12/>
      <Ejercicio13/>
    </>
  )
}

export default App
