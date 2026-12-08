package com.saucedemo.stepdefinitions;

import io.cucumber.java.Before;
import net.serenitybdd.screenplay.actors.OnStage;
import net.serenitybdd.screenplay.playwright.actors.PlaywrightCast;

public class Hooks {

    @Before(order = 0)
    public void prepararEscenario() {
        OnStage.setTheStage(new PlaywrightCast());
    }
}
