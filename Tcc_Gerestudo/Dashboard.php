<?php

// Para saber quem está logado
session_start();

if(!isset($_SESSION['id_usuario'])){

    header("Location: HTML/TelaLogin.html");
    exit();

}

$id_usuario = $_SESSION['id_usuario'];

?>