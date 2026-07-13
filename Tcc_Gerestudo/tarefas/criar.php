<?php
// arquivo para salvar tarefa
session_start();

include "../conexao.php";


$id_usuario=$_SESSION['id_usuario'];


$titulo=$_POST['titulo'];

$materia=$_POST['materia'];

$tempo=$_POST['tempo'];
echo "Titulo: ".$titulo."<br>";
echo "Materia: ".$materia."<br>";
echo "Tempo: ".$tempo."<br>";
echo "Usuario: ".$id_usuario."<br>";

exit();



$sql="
INSERT INTO tarefas
(id_usuario,titulo,materia,tempo)

VALUES
(?,?,?,?)
";


$stmt=$conexao->prepare($sql);


$stmt->bind_param(
"issi",
$id_usuario,
$titulo,
$materia,
$tempo
);


$stmt->execute();


echo "sucesso";


?>