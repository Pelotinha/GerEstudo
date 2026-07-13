let tarefas = [];


// ================================
// CARREGAR TAREFAS DO BANCO
// ================================

function carregarTarefas(){

    fetch("../tarefas/listar.php")

    .then(res => res.json())

    .then(dados => {

        tarefas = dados;

        mostrarTarefas();

    })

    .catch(erro => {

        console.log("Erro ao carregar tarefas:", erro);

    });

}




// ================================
// MOSTRAR TAREFAS
// ================================

function mostrarTarefas(){

    let lista = document.getElementById("listaTarefas");

    lista.innerHTML = "";


    tarefas.forEach((tarefa,index)=>{


        lista.innerHTML += `

        <div class="tarefa">


            <div>

                <h3>
                    ${tarefa.titulo}
                </h3>


                <p>
                    ${tarefa.materia} - ${tarefa.tempo} min
                </p>


                <p>
                    Status: ${tarefa.status}
                </p>


            </div>



            <div>


                <button onclick="concluir(${tarefa.id_tarefa})">
                    ✅
                </button>



                <button onclick="editar(${tarefa.id_tarefa})">
                    ✏
                </button>



                <button onclick="excluir(${tarefa.id_tarefa})">
                    ❌
                </button>


            </div>


        </div>

        `


    });


}





// ================================
// ABRIR MODAL
// ================================


function abrirCriar(){

    document.getElementById("modal").style.display="flex";

}




function fecharModal(){

    document.getElementById("modal").style.display="none";

}







// ================================
// CRIAR TAREFA NO BANCO
// ================================


function salvarTarefa(){



    let dados = new FormData();



    dados.append(
        "titulo",
        document.getElementById("titulo").value
    );



    dados.append(
        "materia",
        document.getElementById("materia").value
    );



    dados.append(
        "tempo",
        document.getElementById("tempo").value
    );





    fetch("../tarefas/criar.php",{


        method:"POST",

        body:dados


    })


    .then(res=>res.text())


    .then(resultado=>{


        console.log(resultado);


        carregarTarefas();


        fecharModal();


    })



    .catch(erro=>{

        console.log("Erro ao salvar:",erro);

    });



}








// ================================
// EXCLUIR TAREFA
// ================================


function excluir(id){



    let dados = new FormData();


    dados.append(
        "id_tarefa",
        id
    );



    fetch("../tarefas/excluir.php",{


        method:"POST",

        body:dados


    })


    .then(res=>res.text())


    .then(()=>{


        carregarTarefas();


    });



}







// ================================
// CONCLUIR TAREFA
// ================================


function concluir(id){



    let dados = new FormData();



    dados.append(
        "id_tarefa",
        id
    );



    fetch("../tarefas/concluir.php",{


        method:"POST",

        body:dados


    })


    .then(res=>res.text())


    .then(()=>{


        carregarTarefas();


    });



}








// ================================
// CRONÔMETRO
// ================================


let segundos = 0;

let intervalo;



function iniciarTimer(){


    intervalo=setInterval(()=>{


        segundos++;


        let h=Math.floor(segundos/3600);


        let m=Math.floor(
            (segundos%3600)/60
        );


        let s=segundos%60;



        document.getElementById("timer")
        .innerHTML =
        `${h.toString().padStart(2,"0")}:
        ${m.toString().padStart(2,"0")}:
        ${s.toString().padStart(2,"0")}`;



    },1000);



}





function pararTimer(){


    clearInterval(intervalo);


}






// ================================
// INICIALIZAÇÃO
// ================================


carregarTarefas();
function abrirTarefas(){

    window.location.href="dashboard.html";

}