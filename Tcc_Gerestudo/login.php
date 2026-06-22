<?php

include("conexao.php");

$email = $_POST['email'];
$senha = $_POST['senha'];

$stmt = $conexao->prepare(
    "SELECT * FROM usuario WHERE email = ?"
);

if(!$stmt){
    die("Erro no prepare: " . $conexao->error);
}

$stmt->bind_param("s", $email);
$stmt->execute();

$resultado = $stmt->get_result();

if($resultado->num_rows > 0){

    $usuario = $resultado->fetch_assoc();

    if(password_verify($senha, $usuario['senha'])){

        header("Location: HTML/Cópia de pagCriarRotina.html");
        exit();

    }else{

        header("Location: HTML/TelaLogin.html?erro=1");
        exit();

    }

}else{

    header("Location: HTML/TelaLogin.html?erro=1");
    exit();

}

?>