package com.saucedemo.userinterfaces;

import net.serenitybdd.screenplay.playwright.Target;

public final class InventarioPage {

    public static final Target TITULO = Target.the("título de la página de productos").locatedBy("[data-test='title']");
    public static final Target BOTON_AGREGAR_PRODUCTO = Target.the("botón 'Add to cart' del producto {0}")
            .locatedBy("[data-test='inventory-item']:has([data-test='inventory-item-name']:text-is('{0}')) button:text-is('Add to cart')");
    public static final Target CONTADOR_CARRITO = Target.the("contador del carrito").locatedBy("[data-test='shopping-cart-badge']");
    public static final Target ICONO_CARRITO = Target.the("icono del carrito").locatedBy("[data-test='shopping-cart-link']");

    private InventarioPage() {
    }
}
