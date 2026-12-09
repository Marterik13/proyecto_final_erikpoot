$(document).ready(function () {
  // Menú desplegable que empuja al contenido
  $(".boton_menu").click(function () {
    $(".nav_menu").stop(true, true).slideToggle(250);
  });

  $(".nav_menu a").click(function () {
    if (window.innerWidth <= 768) {
      $(".nav_menu").slideUp(200);
    }
  });

  $(window).resize(function () {
    if (window.innerWidth > 768) {
      $(".nav_menu").removeAttr("style");
    }
  });

  // Acordeón con jQuery
  $(".acordeon_titulo").click(function () {
    var titulo = $(this);
    var contenido = titulo.next();
    contenido.slideToggle();
    titulo.find(".icono").toggleClass("rotar");
  });

  // Ventana modal por botón
  $("#boton_modal").click(function (e) {
    e.preventDefault();
    $("#fondo_promo").addClass("mostrar");
  });

  $("#cerrarmodal, .btn_cerrar_y_reservar").click(function () {
    $("#fondo_promo").removeClass("mostrar");
  });

  $("#fondo_promo").click(function (e) {
    if (e.target === this) {
      $("#fondo_promo").removeClass("mostrar");
    }
  });

  $(document).keydown(function (e) {
    if (e.key === "Escape") {
      $("#fondo_promo").removeClass("mostrar");
    }
  });

  // Validación del formulario de contacto
  $("#formulario_contacto").submit(function (evento) {
    evento.preventDefault();

    var nombre = $("#campo_nombre").val().trim();
    var correo = $("#campo_correo").val().trim();
    var telefono = $("#campo_telefono").val().trim();
    var mensaje = $("#campo_mensaje").val().trim();

    if (nombre == "" || correo == "" || telefono == "" || mensaje == "") {
      $("#mensaje_formulario").text("Por favor completa todos los campos.").attr("class", "mensaje_error");
      return;
    }

    if (correo.indexOf("@") == -1 || correo.indexOf(".") == -1) {
      $("#mensaje_formulario").text("Ingresa un correo electrónico válido.").attr("class", "mensaje_error");
      return;
    }

    $("#mensaje_formulario").text("¡Gracias " + nombre + "! Tu reservación fue enviada.").attr("class", "mensaje_exito");
    this.reset();
  });
});