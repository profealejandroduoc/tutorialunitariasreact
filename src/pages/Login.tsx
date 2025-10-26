import { TextField } from "../components/TextField"

export const Login = () => {
    return (
        <>
            <h1>App Unitarias</h1>
            <div>
                <p>Esta es una aplicación de ejemplo para pruebas unitarias en React.</p>
            </div>
            <div>
                <form action="">

                    <TextField label="Usuario" name="username" type="text" value="" placeholder="Ingresa tu nombre de usuario" onChange={() => { }} />

                    <br />

                    <TextField label="Contraseña" name="password" type="password" value="" placeholder="Ingresa tu contraseña" onChange={() => { }} />

                    <br />

                    <button type="submit">Login</button>
                </form>
            </div>
        </>
    )
}
