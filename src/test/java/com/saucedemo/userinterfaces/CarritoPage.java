package com.saucedemo.userinterfaces;

import net.serenitybdd.screenplay.playwright.Target;

public final class CarritoPage {

    public static final Target TITULO = Target.the("título del carrito").locatedBy("[data-test='title']");
    public static final Target NOMBRES_PRODUCTOS = Target.the("nombres de productos en el carrito")
            .locatedBy("[data-test='cart-list'] [data-test='inventory-item-name']");
    public static final Target BOTON_CHECKOUT = Target.the("botón Checkout").locatedBy("[data-test='checkout']");

    private CarritoPage() {
    }
}
