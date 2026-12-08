import { By, PageElement } from '@serenity-js/web';

export class CheckoutPage {
    static campoNombre = () =>
        PageElement.located(By.css('[data-test="firstName"]')).describedAs('campo nombre');

    static campoApellido = () =>
        PageElement.located(By.css('[data-test="lastName"]')).describedAs('campo apellido');

    static campoCodigoPostal = () =>
        PageElement.located(By.css('[data-test="postalCode"]')).describedAs('campo código postal');

    static botonContinuar = () =>
        PageElement.located(By.css('[data-test="continue"]')).describedAs('botón Continue');

    static tituloResumen = () =>
        PageElement.located(By.css('[data-test="title"]')).describedAs('título del resumen de compra');

    static botonFinalizar = () =>
        PageElement.located(By.css('[data-test="finish"]')).describedAs('botón Finish');

    static mensajeConfirmacion = () =>
        PageElement.located(By.css('[data-test="complete-header"]')).describedAs('mensaje de confirmación');
}
