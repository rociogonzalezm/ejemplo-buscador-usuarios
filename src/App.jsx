import { useState } from 'react'
import './App.css'
import Header from './Header.jsx'
import {mock1} from './constants/users.js'
import Resultados from './Resultados.jsx'

function App() {
  const [query, setQuery] = useState("")
  const [resultado, setResultado] = useState(null)
  console.log(query)


  function callServer(){
    console.log("CLICK")
    setResultado(mock1.users)
    console.log("resultados cargados")
  }

  return (
    <>
      <Header/>
      <h2 id="buscador">Buscador</h2>
      <input id="query" type="text" onChange={(e)=> setQuery(e.target.value)} placeholder="Texto a buscar" value={query}/>
      <button id="botonsearch" onClick={()=> callServer()}>Buscar</button>
      {resultado && <Resultados resultado={resultado}/>}
    </>
  )
}

export default App
