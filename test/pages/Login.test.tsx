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


