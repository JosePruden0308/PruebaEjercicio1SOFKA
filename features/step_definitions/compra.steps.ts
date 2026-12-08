import { equals, Ensure, matches } from '@serenity-js/assertions';
import { DataTable } from 'playwright-bdd';

import { DatosComprador } from '../../src/screenplay/models/DatosComprador';
import { ContadorCarrito, MensajeConfirmacion, ProductosEnCarrito } from '../../src/screenplay/questions';
import { AgregarProductos } from '../../src/screenplay/tasks/AgregarProductos';
import { Autenticarse } from '../../src/screenplay/tasks/Autenticarse';
import { CompletarFormularioCompra } from '../../src/screenplay/tasks/CompletarFormularioCompra';
import { FinalizarCompra } from '../../src/screenplay/tasks/FinalizarCompra';
import { VerCarrito } from '../../src/screenplay/tasks/VerCarrito';
import { Given, Then, When } from '../support/fixtures';

Given('que {string} se autentica en SauceDemo con el usuario {string} y la contraseña {string}',
    async ({ actorCalled }, actor: string, usuario: string, contrasena: string) =>
        actorCalled(actor).attemptsTo(
            Autenticarse.conCredenciales(usuario, contrasena),
        ));

When('agrega al carrito los productos', async ({ serenity }, tabla: DataTable) => {
    const productos = tabla.raw().flat();
    await serenity.theActorInTheSpotlight().attemptsTo(
        AgregarProductos.alCarrito(productos),
        Ensure.that(ContadorCarrito.valor(), equals(String(productos.length))),
    );
});

When('visualiza el carrito de compras', async ({ serenity }) =>
    serenity.theActorInTheSpotlight().attemptsTo(
        VerCarrito.deCompras(),
    ));

Then('debería ver en el carrito los productos', async ({ serenity }, tabla: DataTable) =>
    serenity.theActorInTheSpotlight().attemptsTo(
        Ensure.that(ProductosEnCarrito.nombres(), equals(tabla.raw().flat())),
    ));

When('completa el formulario de compra con los datos', async ({ serenity }, tabla: DataTable) => {
    const [ fila ] = tabla.hashes();
    const comprador: DatosComprador = {
        nombre: fila.nombre,
        apellido: fila.apellido,
        codigoPostal: fila.codigoPostal,
    };
    await serenity.theActorInTheSpotlight().attemptsTo(
        CompletarFormularioCompra.con(comprador),
    );
});

When('finaliza la compra', async ({ serenity }) =>
    serenity.theActorInTheSpotlight().attemptsTo(
        FinalizarCompra.ahora(),
    ));

Then('debería ver el mensaje de confirmación {string}', async ({ serenity }, mensajeEsperado: string) => {
    // El sitio muestra "Thank you for your order!"; el enunciado lo expresa en mayúsculas y sin "!"
    const textoEscapado = mensajeEsperado.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    await serenity.theActorInTheSpotlight().attemptsTo(
        Ensure.that(MensajeConfirmacion.delPedido(), matches(new RegExp(`^${ textoEscapado }!?$`, 'i'))),
    );
});
