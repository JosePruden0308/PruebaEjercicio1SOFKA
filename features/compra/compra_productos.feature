# language: es
@E2E @Compra
Característica: Flujo de compra en SauceDemo
  Como cliente de la tienda SauceDemo
  Quiero comprar productos agregándolos al carrito
  Para recibir la confirmación de mi pedido

  Antecedentes:
    Dado que "Jose" se autentica en SauceDemo con el usuario "standard_user" y la contraseña "secret_sauce"

  @Exitoso
  Escenario: Compra exitosa de dos productos hasta la confirmación del pedido
    Cuando agrega al carrito los productos
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |
    Y visualiza el carrito de compras
    Entonces debería ver en el carrito los productos
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |
    Cuando completa el formulario de compra con los datos
      | nombre | apellido | codigoPostal |
      | Jose   | Padilla  | 050001       |
    Y finaliza la compra
    Entonces debería ver el mensaje de confirmación "THANK YOU FOR YOUR ORDER"
