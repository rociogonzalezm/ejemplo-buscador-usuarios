import { useState } from 'react'
import './App.css'
import Header from'./Header.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <h2 id="buscador"></h2>
      <input id="query"></input>
      <button id="botonsearch"></button>
    </>
  )
}

export default App
