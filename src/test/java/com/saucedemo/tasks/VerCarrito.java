package com.saucedemo.tasks;

import com.saucedemo.userinterfaces.CarritoPage;
import com.saucedemo.userinterfaces.InventarioPage;
import net.serenitybdd.annotations.Step;
import net.serenitybdd.screenplay.Actor;
import net.serenitybdd.screenplay.Task;
import net.serenitybdd.screenplay.Tasks;
import net.serenitybdd.screenplay.playwright.interactions.Click;
import net.serenitybdd.screenplay.playwright.waits.WaitUntil;

public class VerCarrito implements Task {

    public static VerCarrito deCompras() {
        return Tasks.instrumented(VerCarrito.class);
    }

    @Override
    @Step("{0} visualiza el carrito de compras")
    public <T extends Actor> void performAs(T actor) {
        actor.attemptsTo(
                Click.on(InventarioPage.ICONO_CARRITO),
                WaitUntil.the(CarritoPage.TITULO).hasText("Your Cart")
        );
    }
}
