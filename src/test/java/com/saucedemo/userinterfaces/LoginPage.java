package com.saucedemo.userinterfaces;

import net.serenitybdd.screenplay.playwright.Target;

public final class LoginPage {

    public static final String URL = "https://www.saucedemo.com/";

    public static final Target CAMPO_USUARIO = Target.the("campo usuario").locatedBy("[data-test='username']");
    public static final Target CAMPO_CONTRASENA = Target.the("campo contraseña").locatedBy("[data-test='password']");
    public static final Target BOTON_LOGIN = Target.the("botón Login").locatedBy("[data-test='login-button']");

    private LoginPage() {
    }
}
