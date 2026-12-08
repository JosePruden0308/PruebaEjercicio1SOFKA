package com.saucedemo.questions;

import com.saucedemo.userinterfaces.CarritoPage;
import net.serenitybdd.screenplay.Question;
import net.serenitybdd.screenplay.playwright.questions.Text;

import java.util.List;

public final class ProductosEnCarrito {

    private ProductosEnCarrito() {
    }

    public static Question<List<String>> nombres() {
        return Question.about("los productos en el carrito")
                .answeredBy(actor -> Text.ofEach(CarritoPage.NOMBRES_PRODUCTOS).answeredBy(actor));
    }
}
