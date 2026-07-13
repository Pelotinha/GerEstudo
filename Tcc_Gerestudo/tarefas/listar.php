<?php

session_start();

include "../conexao.php";


$id_usuario=$_SESSION['id_usuario'];


$sql="
SELECT *
FROM tarefas
WHERE id_usuario=$id_usuario
";


$resultado=$conexao->query($sql);



$tarefas=[];


while($linha=$resultado->fetch_assoc()){


$tarefas[]=$linha;


}



echo json_encode($tarefas);


?>