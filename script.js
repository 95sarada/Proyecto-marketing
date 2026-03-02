<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="index.css">
    <title>Recuperar Contraseña</title>
</head>
<body>


<!--Encabezado-->    
<nav class="navbar-container">
    <div class="streetline">
        <img src="../imagenes/Logos_de_web/logo.png" alt="Logo">
    </div>
</nav>

<!--Recuperar contrasela-->
<div class="login-container">
    <h1 class="titulo">Recuperar Contraseña</h1>
    <div class="input-group">
        <label>Telefono movil</label>
        <input type="tel">
    </div>
    <div class="input-group">
        <label>Correo electrónico*</label>
        <input type="email">
    </div>

    <div class="input-group">
        <div class="password-wrapper">
            <input type="password" placeholder="La contraseña debe tener al menos 8 caracteres">
            <i class="fa-regular fa-eye"></i> </div>
    </div>

    <h5>Confirmar contraseña</h5>
    <div class="input-group">
        <div class="password-wrapper">
            <input type="password" placeholder="La contraseña debe tener al menos 8 caracteres">
            <i class="fa-regular fa-eye"></i> </div><!--Falt el ojo, es una funcionalidad con JS-->
    </div>

<a href="index-iniciar-sesion.html" style="text-decoration: none;">
    <button class="btn-login">Confirmar</button>
</a>
</div>

<!--Pie de pagina-->
<footer class="pie_pagina">
    <div class="logos-izquierda">
        <img src="../imagenes/Iconos/redes_sociales/face.png" alt="Logo Izquierda" class="logo-img">
        <img src="../imagenes/Iconos/redes_sociales/insta.png" alt="Logo Izquierda" class="logo-img">
        <img src="../imagenes/Iconos/redes_sociales/linke.png" alt="Logo Izquierda" class="logo-img">
        <img src="../imagenes/Iconos/redes_sociales/tiktok.png" alt="Logo Izquierda" class="logo-img">
    </div>
    <div class="logo-derecha">
        <img src="../imagenes/Logos_de_web/logo.png" alt="Logo Derecha" class="logo-img">
    </div>
</footer>

</body>
</html>