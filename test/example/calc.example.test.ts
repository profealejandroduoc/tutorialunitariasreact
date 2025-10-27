
import { describe, expect, test } from 'vitest';


describe('modulo calc', () => {

    test('sumar dos y devuelve entero', () => {

        //arrange
        const a = 2
        const b = 2

        //act
        const suma = a + b;


        //assert
        expect(suma).toBe(4);
    });

    test('restar dos y devuelve entero', () => {

        //arrange
        const a = 2
        const b = 2

        //act
        const resta = a - b;


        //assert
        expect(resta).toBe(0);
    });

})


