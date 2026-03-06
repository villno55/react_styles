import { useState } from "react"
import "../styles/form.css"

function Login(){

    const [correo,setCorreo] = useState("")
    const [password,setPassword] = useState("")

    const manejarSubmit = (e) =>{
        e.preventDefault()

        console.log("Correo:",correo)
        console.log("Password:",password)
    }

    return(

        <div className="form-container">

            <h2>Login</h2>

            <form onSubmit={manejarSubmit}>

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

                <button>Ingresar</button>

            </form>

        </div>

    )

}

export default Login