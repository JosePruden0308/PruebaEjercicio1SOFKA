import { By, PageElement, PageElements } from '@serenity-js/web';

export class CarritoPage {
    static titulo = () =>
        PageElement.located(By.css('[data-test="title"]')).describedAs('título del carrito');

    static nombresProductos = () =>
        PageElements.located(By.css('[data-test="cart-list"] [data-test="inventory-item-name"]'))
            .describedAs('nombres de productos en el carrito');

    static botonCheckout = () =>
        PageElement.located(By.css('[data-test="checkout"]')).describedAs('botón Checkout');
}
