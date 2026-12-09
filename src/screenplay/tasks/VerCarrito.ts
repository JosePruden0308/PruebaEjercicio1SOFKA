import { equals } from '@serenity-js/assertions';
import { Task, Wait } from '@serenity-js/core';
import { Click, Text } from '@serenity-js/web';

import { CarritoPage } from '../ui/CarritoPage';
import { InventarioPage } from '../ui/InventarioPage';

export const VerCarrito = {
    deCompras: () =>
        Task.where('#actor visualiza el carrito de compras',
            Click.on(InventarioPage.iconoCarrito()),
            Wait.until(Text.of(CarritoPage.titulo()), equals('Your Cart')),
        ),
};
