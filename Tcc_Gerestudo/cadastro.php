<?php


include("conexao.php");

$nome = $_POST['nome'];
$email = $_POST['email'];
$cpf = $_POST['cpf'];
$senha = password_hash($_POST['senha'], PASSWORD_DEFAULT);

$sql = "INSERT INTO usuario(nome, email, senha, cpf)
VALUES('$nome', '$email', '$senha', '$cpf')";

if($conexao->query($sql) === TRUE){

header("Location: HTML/pagInicial.html");

} else {

    echo "Erro: " . $conexao->error;

}


?>