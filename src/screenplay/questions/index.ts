import { Text } from '@serenity-js/web';

import { CarritoPage } from '../ui/CarritoPage';
import { CheckoutPage } from '../ui/CheckoutPage';
import { InventarioPage } from '../ui/InventarioPage';

export const ProductosEnCarrito = {
    nombres: () => Text.ofAll(CarritoPage.nombresProductos()).describedAs('los productos en el carrito'),
};

export const ContadorCarrito = {
    valor: () => Text.of(InventarioPage.contadorCarrito()).describedAs('el contador del carrito'),
};

export const MensajeConfirmacion = {
    delPedido: () => Text.of(CheckoutPage.mensajeConfirmacion()).describedAs('el mensaje de confirmación del pedido'),
};
