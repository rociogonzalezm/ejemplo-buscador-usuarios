import { useState } from 'react'
import './App.css'
import Header from'./Header.jsx'


function App() {
  const [query, setQuery] = useState("")
  console.log(query)

  function callServer(){
    console.log("CLICK")
  }

  return (
    <>
      <Header/>
      <h2 id="buscador">Buscador</h2>
      <input id="query" type="text" onChange={(e)=> setQuery(e.target.value)} placeholder="Texto a buscar" value={query}/>
      <button id="botonsearch" onClick={()=> callServer()}>Buscar</button>
    </>
  )
}

export default App
