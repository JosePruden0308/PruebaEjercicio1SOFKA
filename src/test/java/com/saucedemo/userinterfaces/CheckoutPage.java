package com.saucedemo.userinterfaces;

import net.serenitybdd.screenplay.playwright.Target;

public final class CheckoutPage {

    public static final Target CAMPO_NOMBRE = Target.the("campo nombre").locatedBy("[data-test='firstName']");
    public static final Target CAMPO_APELLIDO = Target.the("campo apellido").locatedBy("[data-test='lastName']");
    public static final Target CAMPO_CODIGO_POSTAL = Target.the("campo código postal").locatedBy("[data-test='postalCode']");
    public static final Target BOTON_CONTINUAR = Target.the("botón Continue").locatedBy("[data-test='continue']");

    public static final Target TITULO_RESUMEN = Target.the("título del resumen de compra").locatedBy("[data-test='title']");
    public static final Target BOTON_FINALIZAR = Target.the("botón Finish").locatedBy("[data-test='finish']");

    public static final Target MENSAJE_CONFIRMACION = Target.the("mensaje de confirmación").locatedBy("[data-test='complete-header']");

    private CheckoutPage() {
    }
}
