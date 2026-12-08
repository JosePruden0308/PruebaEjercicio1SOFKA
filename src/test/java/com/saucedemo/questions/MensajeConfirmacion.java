package com.saucedemo.questions;

import com.saucedemo.userinterfaces.CheckoutPage;
import net.serenitybdd.screenplay.Question;
import net.serenitybdd.screenplay.playwright.questions.Text;

public final class MensajeConfirmacion {

    private MensajeConfirmacion() {
    }

    public static Question<String> delPedido() {
        return Question.about("el mensaje de confirmación del pedido")
                .answeredBy(actor -> Text.of(CheckoutPage.MENSAJE_CONFIRMACION).answeredBy(actor).trim());
    }
}
