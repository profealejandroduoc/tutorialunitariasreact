//Creamos un tipo de respuesta para el login, devuelve dos parámetros dependiendo si es ok o error
export type LoginResult = { ok: true; token: string } | { ok: false; error: string };

//Función asíncrona que simula el login
export async function login(username: string, password: string): Promise<LoginResult> {
    await new Promise((resolve) => setTimeout(resolve, 50)); // simula latencia mínima
    if (username === 'admin' && password === '123') {
        return { ok: true, token: 'tokenPrueba' };
    }
    return { ok: false, error: 'Usuario y/o contraseña incorrectos' };
}