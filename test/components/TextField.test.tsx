import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { TextField } from "../../src/components/TextField";



describe('TextField pruebas', () => {

    test('Probando las props  ', () => {
        //arrange
        //se debe declara como container para capturar el resultado
        const { container } = render(<TextField label="correo" name="mail" value="" onChange={(e) => { e.target.value; }} type={"number"} />);

        screen.debug()

        const tf = container.querySelector('input'); // selecciona el input por rol
        expect(tf?.getAttribute('name')).toContain('mail')
        expect(tf?.getAttribute('value')).toBe('')


    });

    test('Prueba de elementos html', () => {
        const { container } = render(<TextField label="correo" name="mail" value="" onChange={(e) => { e.target.value; }} type={"number"} />);

        const etiqueta = container.getElementsByTagName('label')
        const campostexto = container.getElementsByTagName('input')

        expect(etiqueta?.length).toBe(1)
        expect(campostexto?.length).toBe(1)
    })

    test('Busca que la etiqueta label diga Usuario en el innerHtml', () => {
        render(<TextField label="Usuario" name="mail" value="" onChange={(e) => { e.target.value; }} type={"number"} />);
        const label = screen.getByTestId('etiqueta')

        expect(label.innerHTML).toBe('Usuario')

    })






})


