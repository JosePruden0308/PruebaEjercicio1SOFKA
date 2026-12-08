import { equals } from '@serenity-js/assertions';
import { Task, Wait } from '@serenity-js/core';
import { Click, Enter, isVisible, Navigate, Text } from '@serenity-js/web';

import { InventarioPage } from '../ui/InventarioPage';
import { LoginPage } from '../ui/LoginPage';

export const Autenticarse = {
    conCredenciales: (usuario: string, contrasena: string) =>
        Task.where(`#actor se autentica en SauceDemo con el usuario ${ usuario }`,
            Navigate.to('/'),
            Enter.theValue(usuario).into(LoginPage.campoUsuario()),
            Enter.theValue(contrasena).into(LoginPage.campoContrasena()),
            Click.on(LoginPage.botonLogin()),
            Wait.until(InventarioPage.titulo(), isVisible()),
            Wait.until(Text.of(InventarioPage.titulo()), equals('Products')),
        ),
};
