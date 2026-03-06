import { useState } from "react"
import "../styles/form.css"

function Register(){

const [nombre,setNombre] = useState("")
const [correo,setCorreo] = useState("")
const [password,setPassword] = useState("")

const manejarSubmit = (e)=>{
    e.preventDefault()

    console.log(nombre,correo,password)
}

return(

<div className="form-container">

<h2>Registro</h2>

<form onSubmit={manejarSubmit}>

<input
type="text"
placeholder="Nombre"
value={nombre}
onChange={(e)=>setNombre(e.target.value)}
/>

<input
type="email"
placeholder="Correo"
value={correo}
onChange={(e)=>setCorreo(e.target.value)}
/>

<input
type="password"
placeholder="Contraseña"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button>Registrar</button>

</form>

</div>

)

}

export default Register