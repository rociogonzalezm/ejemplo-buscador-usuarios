export default function Resultados({resultado}){
    return(
    <div>
        console.log("resultado")
        <ul id="resultados">
            {resultado.map((i)=>{
                return(
                    <li key={i.id}>
                        <p>Nombre : <b>{i.firstName}</b></p>
                        <p>Correo : {i.email}</p>
                        <p>Img : <img src={i.image} alt={"imagen del usuario " + i.firstName}/></p>
                    </li>
                )
            })}
        </ul>
    </div>
    );
}