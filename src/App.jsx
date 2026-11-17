import { useState } from 'react'
import './App.css'
import Header from './Header.jsx'
import {mock1} from './constants/users.js'
import Resultados from './Resultados.jsx'
import CONFIG from "./config/config.js"

function App() {
  const [query, setQuery] = useState("")
  const [resultado, setResultado] = useState(null)
  const [error, setError] = useState(null)
  console.log(query)


  async function callServer(param){
    console.log("CLICK")
    if(CONFIG.use_server){
            /* MI INTENTO = VÁLIDO
      try{
  
        if (param === "all"){
          const response = await fetch(CONFIG.server_url + "?limit=" + CONFIG.num_items)
          const data = await response.json();
          setResultado(data.users);
        }else{
          const response = await fetch(`${CONFIG.server_url + "/search?q=" + query}`);
          const data = await response.json();
          setResultado(data.users);
        }
      }catch(error){
        console.log(error)
      }
  */
    try{
      let paramsQuery;
      if(param === "all"){
        paramsQuery = "?limit=" + CONFIG.num_items;
      }else{
        paramsQuery = "/search?q=" + query;
      }
      const response = await fetch(`${CONFIG.server_url}${paramsQuery}`);
      const data = await response.json();
      setResultado(data.users);
      }catch(error){
        SetError({descripcion: error.message})
        console.log(error)
      }
    }else{
      setResultado(mock1.users);
    }
    console.log("resultados cargados");
    
  }
  console.log(resultado)

  return (
    <>
      <Header/>
      <h2 id="buscador">Buscador de usuarios</h2>
      {error && <h1>Ha habido un error: {error.description}</h1>}
      <input id="query" type="text" onChange={(e)=> setQuery(e.target.value)} placeholder="Texto a buscar" value={query}/>
      <button id="botonsearch" onClick={()=> callServer()}>Buscar</button>
      <button id="botonall" onClick={()=> callServer("all")}>Ver todos</button>
      {resultado && <Resultados resultado={resultado}/>}
    </>
  )
}

export default App
