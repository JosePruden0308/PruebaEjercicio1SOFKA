import { Task, Wait } from '@serenity-js/core';
import { Click, isVisible } from '@serenity-js/web';

import { CheckoutPage } from '../ui/CheckoutPage';

export const FinalizarCompra = {
    ahora: () =>
        Task.where('#actor finaliza la compra',
            Click.on(CheckoutPage.botonFinalizar()),
            Wait.until(CheckoutPage.mensajeConfirmacion(), isVisible()),
        ),
};
