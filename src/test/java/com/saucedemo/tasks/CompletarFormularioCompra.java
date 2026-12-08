package com.saucedemo.tasks;

import com.saucedemo.models.DatosComprador;
import com.saucedemo.userinterfaces.CarritoPage;
import com.saucedemo.userinterfaces.CheckoutPage;
import net.serenitybdd.annotations.Step;
import net.serenitybdd.screenplay.Actor;
import net.serenitybdd.screenplay.Task;
import net.serenitybdd.screenplay.Tasks;
import net.serenitybdd.screenplay.playwright.interactions.Click;
import net.serenitybdd.screenplay.playwright.interactions.Enter;
import net.serenitybdd.screenplay.playwright.waits.WaitUntil;

public class CompletarFormularioCompra implements Task {

    private final DatosComprador datos;

    public CompletarFormularioCompra(DatosComprador datos) {
        this.datos = datos;
    }

    public static CompletarFormularioCompra con(DatosComprador datos) {
        return Tasks.instrumented(CompletarFormularioCompra.class, datos);
    }

    @Override
    @Step("{0} completa el formulario de compra con #datos")
    public <T extends Actor> void performAs(T actor) {
        actor.attemptsTo(
                Click.on(CarritoPage.BOTON_CHECKOUT),
                Enter.theValue(datos.nombre()).into(CheckoutPage.CAMPO_NOMBRE),
                Enter.theValue(datos.apellido()).into(CheckoutPage.CAMPO_APELLIDO),
                Enter.theValue(datos.codigoPostal()).into(CheckoutPage.CAMPO_CODIGO_POSTAL),
                Click.on(CheckoutPage.BOTON_CONTINUAR),
                WaitUntil.the(CheckoutPage.TITULO_RESUMEN).hasText("Checkout: Overview")
        );
    }
}
