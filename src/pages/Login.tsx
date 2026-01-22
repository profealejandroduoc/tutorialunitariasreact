import { useState, type FormEvent } from "react";
import { TextField } from "../components/TextField"
import { login } from "../service/login.service";

export const Login = () => {
    const [usr, setUsername] = useState('');
    const [pass, setPassword] = useState('');

    //Explicar set por defect

    const [estado, setEstado] = useState('?')

    //validación rápida de los textfields   
    const isValid = usr.trim() !== '' && pass.trim() !== '';


    //Manejador del submit
    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isValid) {
            //Lógica de autenticación aquí por mientras consola
            //console.log('Formulario enviado:', { usr, pass });
            //setPassword('')
            //setUsername('')

            const loginStatus = await login(usr, pass);
            if (loginStatus.ok) {
                console.log('Login exitoso, token:', loginStatus.token);
                setEstado('Aceptado')

            } else {
                console.log('Error:', loginStatus.error);

            }

        } else {
            console.log('Por favor, complete todos los campos.');
        }
    }

    return (
        <>
            <h1>App Unitarias Snap</h1>
            <div>
                <p>Esta es una aplicación de ejemplo para pruebas unitarias en React.</p>
            </div>
            <div>
                <form onSubmit={onSubmit}>

                    <TextField label="Usuario" name="username" type="text" value={usr} placeholder="Ingresa tu nombre de usuario"
                        onChange={(e) => setUsername(e.target.value)} />

                    <br />
                    {/* cambiar tipo text para la prueba si no falla luego dejarlo en password */}
                    <TextField label="Password" name="psw" type="text" value={pass} placeholder="Ingresa tu contraseña"
                        onChange={(e) => setPassword(e.target.value)} />

                    <br />

                    <button type="submit" disabled={!isValid}>Login</button>
                </form>
            </div>
            <h1>{estado}</h1>
        </>
    )
}
