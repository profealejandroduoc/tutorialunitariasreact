# TUTORIAL PRUEBAS UNITARIAS CON REACT

## 1. Crear el proyecto con Vite + React + SWC + TS

```bash
# 1. Crear el proyecto (comando en una línea)
npm create vite@latest tutorialunitariasreact -- --template react-swc-ts

cd tutorialunitariasreact

# 2. Instalar dependencias de runtime
npm install


# 3. Correr el proyecto
npm run dev

```

Debería aparecer la página por defecto de React

## 2. Create Login page

Para el funcionamiento crearemos nuestra página con un formulario dos textfields y un botón.

Eliminar comoponentes inecesarios y crear nuestra própia entrada

```tsx
const AppUnitarias = () => {
    return (
        <h1>App Unitarias</h1>
    )
}

export default AppUnitarias

```

Separamos el componente en un página de Login para posterior reutilización `pages/Login.tsx`. Debería ser algo así:

```tsx
export const Login = () => {
    return (
        <>
            <h1>App Unitarias</h1>
            <div>
                <p>Esta es una aplicación de ejemplo para pruebas unitarias en React.</p>
            </div>
            <div>
                <form action="">

                    <label htmlFor="username">Username:</label>
                    <input type="text" id="username" name="username" />

                    <br />

                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" name="password" />

                    <br />

                    <button type="submit">Login</button>
                </form>
            </div>
        </>
    )
}
```

No tiene estilo, por ahora, nos interesa la funcionalidad.

Al ver la página podíramos seprar en componentes individuales los input de texto por lo que crearemos un nuevo componente.

## 3. Creación del componente de texto

Crearemos las props del componente `components/TextField.tsx`

```tsx
type TextFieldProps = {
  label: string;
  name: string;
  type?: React.HTMLInputTypeAttribute;
  value: string;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  'data-testid'?: string;
};
```

ahora agregamos el componente en una función

```tsx
export const TextField = ({ label, name, type, value, placeholder, onChange }: Props) => {
    return (
        <div>
            <label htmlFor={label}>{label}</label>
            <input type={type} id={name} name={name} value={value} placeholder={placeholder}
                onChange={onChange}

            />
        </div>
    )
}

```

Cambiamos el `Login.tsx` remaplazando los input por nuestro componente

```tsx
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

                    <TextField label="Username" name="username" type="text" value="" placeholder="Ingresa tu nombre de usuario" onChange={() => { }} />

                    <br />

                    <TextField label="Password" name="password" type="password" value="" placeholder="Ingresa tu contraseña" onChange={() => { }} />

                    <br />

                    <button type="submit">Login</button>
                </form>
            </div>
        </>
    )
}

```

Ya tenemos dieñado nuestro formulario

## 4. Agregando funcionalidad al formulario

Debemos manejar los estados de los campos de texto
