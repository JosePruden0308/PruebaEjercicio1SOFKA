import { By, PageElement } from '@serenity-js/web';

export class LoginPage {
    static campoUsuario = () =>
        PageElement.located(By.css('[data-test="username"]')).describedAs('campo usuario');

    static campoContrasena = () =>
        PageElement.located(By.css('[data-test="password"]')).describedAs('campo contraseña');

    static botonLogin = () =>
        PageElement.located(By.css('[data-test="login-button"]')).describedAs('botón Login');
}
