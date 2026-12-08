import { Task } from '@serenity-js/core';
import { Click } from '@serenity-js/web';

import { InventarioPage } from '../ui/InventarioPage';

export const AgregarProductos = {
    alCarrito: (productos: string[]) =>
        Task.where(`#actor agrega al carrito los productos ${ productos.join(', ') }`,
            ...productos.map(producto => Click.on(InventarioPage.botonAgregar(producto))),
        ),
};
