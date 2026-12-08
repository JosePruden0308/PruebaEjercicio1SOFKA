package com.saucedemo.stepdefinitions;

import com.saucedemo.models.DatosComprador;
import com.saucedemo.questions.MensajeConfirmacion;
import com.saucedemo.questions.ProductosEnCarrito;
import com.saucedemo.tasks.AgregarProductos;
import com.saucedemo.tasks.Autenticarse;
import com.saucedemo.tasks.CompletarFormularioCompra;
import com.saucedemo.tasks.FinalizarCompra;
import com.saucedemo.tasks.VerCarrito;
import com.saucedemo.userinterfaces.InventarioPage;
import io.cucumber.java.es.Cuando;
import io.cucumber.java.es.Dado;
import io.cucumber.java.es.Entonces;
import net.serenitybdd.screenplay.playwright.assertions.Ensure;

import java.util.List;
import java.util.Map;
import java.util.regex.Pattern;

import static net.serenitybdd.screenplay.GivenWhenThen.seeThat;
import static net.serenitybdd.screenplay.actors.OnStage.theActorCalled;
import static net.serenitybdd.screenplay.actors.OnStage.theActorInTheSpotlight;
import static org.hamcrest.Matchers.containsInAnyOrder;
import static org.hamcrest.Matchers.matchesPattern;

public class CompraStepDefinitions {

    @Dado("que {string} se autentica en SauceDemo con el usuario {string} y la contraseña {string}")
    public void seAutentica(String actor, String usuario, String contrasena) {
        theActorCalled(actor).attemptsTo(Autenticarse.conCredenciales(usuario, contrasena));
    }

    @Cuando("agrega al carrito los productos")
    public void agregaProductos(List<String> productos) {
        theActorInTheSpotlight().attemptsTo(
                AgregarProductos.alCarrito(productos),
                Ensure.that(InventarioPage.CONTADOR_CARRITO).hasText(String.valueOf(productos.size()))
        );
    }

    @Cuando("visualiza el carrito de compras")
    public void visualizaCarrito() {
        theActorInTheSpotlight().attemptsTo(VerCarrito.deCompras());
    }

    @Entonces("debería ver en el carrito los productos")
    public void deberiaVerProductos(List<String> productosEsperados) {
        theActorInTheSpotlight().should(
                seeThat(ProductosEnCarrito.nombres(), containsInAnyOrder(productosEsperados.toArray(new String[0])))
        );
    }

    @Cuando("completa el formulario de compra con los datos")
    public void completaFormulario(List<Map<String, String>> datos) {
        Map<String, String> fila = datos.get(0);
        DatosComprador comprador = new DatosComprador(fila.get("nombre"), fila.get("apellido"), fila.get("codigoPostal"));
        theActorInTheSpotlight().attemptsTo(CompletarFormularioCompra.con(comprador));
    }

    @Cuando("finaliza la compra")
    public void finalizaCompra() {
        theActorInTheSpotlight().attemptsTo(FinalizarCompra.ahora());
    }

    @Entonces("debería ver el mensaje de confirmación {string}")
    public void deberiaVerConfirmacion(String mensajeEsperado) {
        // El sitio muestra "Thank you for your order!"; el enunciado lo expresa en mayúsculas y sin "!"
        theActorInTheSpotlight().should(
                seeThat(MensajeConfirmacion.delPedido(),
                        matchesPattern(Pattern.compile(Pattern.quote(mensajeEsperado) + "!?", Pattern.CASE_INSENSITIVE)))
        );
    }
}
