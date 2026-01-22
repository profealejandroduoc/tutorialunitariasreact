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
interface Props = {
  label: string;
  name: string;
  type: React.HTMLInputTypeAttribute;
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

Debemos manejar los estados de los campos de texto, en el archivo `Login.tsx` agregamos los Hooks y una función para validar el estado del formulario. Recuerda las reglas de los hooks, tambien será necesario importar `import { useState, type FormEvent } from "react";`

```tsx
    const [usr, setUsername] = useState('');
    const [pass, setPassword] = useState('');

    //validación rápida de los textfields   
    const isValid = usr.trim() !== '' && pass.trim() !== '';


    //Manejador del submit
    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isValid) {
            //Lógica de autenticación aquí por mientras consola
            console.log('Formulario enviado:', { usr, pass });
        } else {
            console.log('Completa todos los campos.');
        }
    }
```

Además agregar la funcionalidad a los onchange de los textbox

```tsx
interface Props {
    label: string;
    name: string;
    type?: HTMLInputTypeAttribute;
    value: string;
    placeholder?: string;
    onChange: (e: ChangeEvent<HTMLInputElement>) => void; //Lo oocupamos para recibiur el target del evento y usar State
    'data-testid'?: string;
}
```

Cambia el evento del botoón *onSubmit* por `onSubmit={onSubmit}` y dale algo de funcionalidad al botón usando la constante *isValid* que definimos en dentro de la función  `<button type="submit" disabled={!isValid}>Login</button>`. Ya deberíamos ver en consola el resultado de nuestro formulario

## 5. Creación de un login simulado

Supongamos que nos conectaremos a un servicio de autenticación, para ello simularemos un servicio con datos falsos
*usuario=waco*
*password=123*

```tsx
//Creamos un tipo de respuesta para el login, devuelve dos parámetros dependiendo si es ok o error
export type LoginResult = { ok: true; token: string } | { ok: false; error: string };

//Función asíncrona que simula el login
export async function login(username: string, password: string): Promise<LoginResult> {
    await new Promise((resolve) => setTimeout(resolve, 50)); // simula latencia mínima
    if (username === 'waco' && password === '123') {
        return { ok: true, token: 'tokenPrueba' };
    }
    return { ok: false, error: 'Usuario y/o contraseña incorrectos' };
}
```

Cambiamos el on submit de login para usar la función simulada

```tsx
 const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isValid) {
            //Lógica de autenticación aquí por mientras consola
            //console.log('Formulario enviado:', { usr, pass });
            //setPassword('')
            //setUsername('')

            const loginStatus = await login(usr, pass);
            if (loginStatus.ok) {
                console.log('Login exitoso!!, token:', loginStatus.token);
            } else {
                console.log('Error:', loginStatus.error);
            }

        } else {
            console.log('Por favor, complete todos los campos.');
        }
    }

```

Hasta este punto tenemos una página con algo que probar!!!

## 6. Agregando las pruebas unitarias

Estructura de una prueba unitaria.

Una prueba unitaria (unit test) es un tipo de prueba de software que se centra en verificar el funcionamiento correcto de la unidad más pequeña de código —normalmente una función, un método o un componente individual— de forma aislada del resto del sistema.
Su propósito es detectar errores de forma temprana y asegurar que cada parte del programa haga exactamente lo que se espera que haga.
En React: un componente como `<LoginForm /> o <TextField />`

### Componentes de una prueba unitaria

| Fase                       | Descripción                                                                                       | Ejemplo                                                 |
| -------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| **1️⃣ Arrange (Preparar)** | Se **configura el entorno** y los datos necesarios. Se crean objetos, mocks o valores de entrada. | Crear un objeto `Calculadora` o definir `x = 2, y = 3`. |
| **2️⃣ Act (Actuar)**       | Se **ejecuta la acción** o función que se desea probar.                                           | Llamar a `resultado = suma(x, y)`                       |
| **3️⃣ Assert (Afirmar)**   | Se **verifica** que el resultado obtenido sea el esperado. Si no coincide, la prueba falla.       | `assert resultado == 5`                                 |

Realizaremos un ejemplo para revisar este punto

### Agregando Librerías

Agregamos Vitest

[https://vitest.dev/](https://vitest.dev/)

Agregar librería vitest `npm install -D vitest`

Luego en `package.json` en la sección de scripts agregrar, y un par de tipos de pruebas adicionales

```json
"scripts": {
    "test": "vitest",
    "test:ui":"vitest --ui",
    "coverage":"vitest run --coverage"
  }
```

Crearemos el test para `<TextField/>` pero para eso necesitamos [https://testing-library.com/](https://testing-library.com/)

Cambiamos el archivo de configuración de `vite.config.ts` para utilziar los componentes con testing-library

```ts
//import { defineConfig } from 'vite'
//cambiar para vitest
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    //setupFiles: './test/setup.ts',
  },
})

```

Esto pedirá la dependencia  *MISSING DEPENDENCY  Cannot find dependency 'jsdom'*, pero proceder a instalar

Creamos una prueba para nuestro componente

```tsx
import { describe, test } from "vitest";
import { render } from "@testing-library/react";
import { TextField } from "../../src/components/TextField"; // Adjust the path if needed



describe('TextField pruebas', () => {

    test('Renderizar  ', () => {
        //arrange
        const {resultado} = render(<TextField label="email" name="mail" value="" onChange={(e) => { e.target.value }} />);
    })

})
```

esto no muestra nada, ahora se debe indagar sobre lo renderizado.

agrega la línea `screen.debug()` agregar el import a `import { render, screen } from "@testing-library/react";`.
Esto revisa el resultado y mostrar el html de la página

ahora queremos comprobar si los props funcionaron correctamente

```tsx
test('Probando las props  ', () => {
        //arrange
        //se debe declara como container para capturar el resultado
        const { container } = render(<TextField label="correo" name="mail" value="" onChange={(e) => { e.target.value }} />);

        screen.debug()

        const tf = container.querySelector('input'); // selecciona el input por rol
        expect(tf?.getAttribute('name')).toContain('mail')
        expect(tf?.getAttribute('value')).toBe('')


    });
```

Tambien podemos contar la cantidad de elementos

```tsx
 test('Prueba de elementos html', () => {
        const { container } = render(<TextField label="correo" name="mail" value="" onChange={(e) => { e.target.value }} />);

        const etiqueta = container.getElementsByTagName('label')
        const campostexto = container.getElementsByTagName('input')

        expect(etiqueta?.length).toBe(1)
        expect(campostexto?.length).toBe(1)
    })
```

tambien podemos leer directamente screen

```tsx
    test('Busca que la etiqueta label diga Usuario en el innerHtml', () => {
        render(<TextField label="Usuario" name="mail" value="" onChange={(e) => { e.target.value }} />);
        const label = screen.getByTestId('etiqueta')
    

        expect(label.innerHTML).toBe('Usuario')

    })

```

> [! NOTE]
> En nuestras props dejamos un data-testid, este es un id que no se usa y es solo para pruebas, a la etiqueta del componente agregar el `data-testid='etiqueta`

### Pruebas Snapshot

Crearemos un test para la página Login

```tsx
import { render } from "@testing-library/react"
import { describe, test, expect } from "vitest"
import { Login } from '../../src/pages/Login'

describe('Login tests', () => {

    test('Snapshot de la página', () => {
        const { container } = render(<Login />)
        expect(container).toMatchSnapshot();


    })



})

```

Al guardar automáticamente se crea la carpeta *snapshots* con la representación del html de la página tsx

![Snapshot](/content/snap1.png)

Cualquier cambio en la página marcará error, si necesita actualizar el snapshot presiona *u*. esto actualiza tu snapshot a una nueva versión

### Probar eventos

Podemos lanzar el evento y que no pase nada, porque el botón debe estar deshabilitado

agregamos un nuevo hook al login para comprobar `const [estado, setEstado] = useState('?')` después del if del login estado agregamos un ```

```tsx
const loginStatus = await login(usr, pass);
            if (loginStatus.ok) {
                console.log('Login exitoso, token:', loginStatus.token);
                setEstado('Aceptado')

            } else {
                console.log('Error:', loginStatus.error);

            }
```

Crear prueba

```tsx
test('No debería enviar valores', () => {
        render(<Login />);

        const [btn] = screen.getAllByRole('button') //desestructrurar
        //console.log(btn)

        fireEvent.click(btn);
        screen.debug()
        expect(screen.getByText('?')).toBeDefined();




    })
```

### Usando mock (explicar.... es muy tarde :( )

```tsx
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, test, expect, vi, beforeEach } from "vitest"
import { Login } from '../../src/pages/Login'
import * as AuthService from '../../src/service/login.service';
import { login } from "../../src/service/login.service"


describe('Login tests', () => {

    beforeEach(() => {
        vi.clearAllMocks();
    });


    // test('Snapshot de la página', () => {
    //     const { container } = render(<Login />)
    //     expect(container).toMatchSnapshot();


    // })

    test('No debería enviar valores', () => {
        render(<Login />);

        const [btn] = screen.getAllByRole('button') //desestructrurar
        //console.log(btn)

        fireEvent.click(btn);
        screen.debug()
        expect(screen.getByText('?')).toBeDefined();
    })

    test('Envío por formulario', async () => {
        // Arrange

        const mockLogin = vi.spyOn(AuthService, 'login').mockResolvedValue({ ok: true, token: 'tokenPrueba' });
        render(<Login />);

        // const userInput = screen.getByRole('textbox')
        // const passInput = screen.getByRole('textbox')
        const [userInput, passInput] = screen.getAllByRole('textbox');
        const [btn] = screen.getAllByRole('button') //desestructrurar
        screen.debug()
        // Act
        fireEvent.change(userInput, { target: { value: 'waco' } });
        //console.log(userInput)
        fireEvent.change(passInput, { target: { value: '123' } });
        //console.log(passInput)
        fireEvent.click(btn);

        // Assert
        expect(login).toHaveBeenCalledTimes(1);
        expect(login).toHaveBeenCalledWith('waco', '123');


    });
})



```
