package com.saucedemo.tasks;

import com.saucedemo.userinterfaces.CheckoutPage;
import net.serenitybdd.annotations.Step;
import net.serenitybdd.screenplay.Actor;
import net.serenitybdd.screenplay.Task;
import net.serenitybdd.screenplay.Tasks;
import net.serenitybdd.screenplay.playwright.interactions.Click;
import net.serenitybdd.screenplay.playwright.waits.WaitUntil;

public class FinalizarCompra implements Task {

    public static FinalizarCompra ahora() {
        return Tasks.instrumented(FinalizarCompra.class);
    }

    @Override
    @Step("{0} finaliza la compra")
    public <T extends Actor> void performAs(T actor) {
        actor.attemptsTo(
                Click.on(CheckoutPage.BOTON_FINALIZAR),
                WaitUntil.the(CheckoutPage.MENSAJE_CONFIRMACION).isVisible()
        );
    }
}
