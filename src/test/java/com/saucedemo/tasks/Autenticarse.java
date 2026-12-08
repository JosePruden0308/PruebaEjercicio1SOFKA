package com.saucedemo.tasks;

import com.saucedemo.userinterfaces.InventarioPage;
import com.saucedemo.userinterfaces.LoginPage;
import net.serenitybdd.annotations.Step;
import net.serenitybdd.screenplay.Actor;
import net.serenitybdd.screenplay.Task;
import net.serenitybdd.screenplay.Tasks;
import net.serenitybdd.screenplay.playwright.interactions.Click;
import net.serenitybdd.screenplay.playwright.interactions.Enter;
import net.serenitybdd.screenplay.playwright.interactions.Open;
import net.serenitybdd.screenplay.playwright.waits.WaitUntil;

public class Autenticarse implements Task {

    private final String usuario;
    private final String contrasena;

    public Autenticarse(String usuario, String contrasena) {
        this.usuario = usuario;
        this.contrasena = contrasena;
    }

    public static Autenticarse conCredenciales(String usuario, String contrasena) {
        return Tasks.instrumented(Autenticarse.class, usuario, contrasena);
    }

    @Override
    @Step("{0} se autentica en SauceDemo con el usuario #usuario")
    public <T extends Actor> void performAs(T actor) {
        actor.attemptsTo(
                Open.url(LoginPage.URL),
                Enter.theValue(usuario).into(LoginPage.CAMPO_USUARIO),
                Enter.theValue(contrasena).into(LoginPage.CAMPO_CONTRASENA),
                Click.on(LoginPage.BOTON_LOGIN),
                WaitUntil.the(InventarioPage.TITULO).isVisible()
        );
    }
}
