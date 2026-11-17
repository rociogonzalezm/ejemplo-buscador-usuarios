export default function Formulario (props){
    return(
        <div>
            <input id="query" type="text" onChange={(e)=> props.onCambio(e.target.value)} placeholder="Texto a buscar" value={props.valor}/>
            <button id="botonsearch" onClick={()=> props.llamadaServidor()}>Buscar</button>
        </div>
    )
}