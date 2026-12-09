import { equals } from '@serenity-js/assertions';
import { By, PageElement, PageElements, Text } from '@serenity-js/web';

export class InventarioPage {
    static titulo = () =>
        PageElement.located(By.css('[data-test="title"]')).describedAs('título de la página de productos');

    static producto = (nombre: string) =>
        PageElements.located(By.css('[data-test="inventory-item"]'))
            .describedAs('productos del inventario')
            .where(Text.of(PageElement.located(By.css('[data-test="inventory-item-name"]'))), equals(nombre))
            .first()
            .describedAs(`producto "${ nombre }"`);

    static botonAgregar = (nombre: string) =>
        PageElement.located(By.css('button[data-test^="add-to-cart"]'))
            .of(InventarioPage.producto(nombre))
            .describedAs(`botón "Add to cart" de "${ nombre }"`);

    static contadorCarrito = () =>
        PageElement.located(By.css('[data-test="shopping-cart-badge"]')).describedAs('contador del carrito');

    static iconoCarrito = () =>
        PageElement.located(By.css('[data-test="shopping-cart-link"]')).describedAs('icono del carrito');
}
