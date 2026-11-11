import { useState } from 'react'
import './App.css'
import Header from'./Header.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <h2 id="buscador">Buscador</h2>
      <input id="query" type="text" placeholder="Texto a buscar" value={query}/>
      <button id="botonsearch">Buscar</button>
    </>
  )
}

export default App
