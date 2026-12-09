import { equals } from '@serenity-js/assertions';
import { Task, Wait } from '@serenity-js/core';
import { Click, Enter, Text } from '@serenity-js/web';

import { DatosComprador } from '../models/DatosComprador';
import { CarritoPage } from '../ui/CarritoPage';
import { CheckoutPage } from '../ui/CheckoutPage';

export const CompletarFormularioCompra = {
    con: (datos: DatosComprador) =>
        Task.where(`#actor completa el formulario de compra con ${ datos.nombre } ${ datos.apellido } (${ datos.codigoPostal })`,
            Click.on(CarritoPage.botonCheckout()),
            Enter.theValue(datos.nombre).into(CheckoutPage.campoNombre()),
            Enter.theValue(datos.apellido).into(CheckoutPage.campoApellido()),
            Enter.theValue(datos.codigoPostal).into(CheckoutPage.campoCodigoPostal()),
            Click.on(CheckoutPage.botonContinuar()),
            Wait.until(Text.of(CheckoutPage.tituloResumen()), equals('Checkout: Overview')),
        ),
};
