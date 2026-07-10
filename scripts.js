/*
Lista de tarefas 
    [x] Saber quando o botão for clicado
    [x] Pegar o texto dentro do Input
    [x] Coloacr esse texto na tela  
    [x] Deletar a tarefa da tela (Quando eu clicar no x)
*/ 

function adicinarTarefa(){
    let ValordoInput = document.querySelector("input").value

   let li = document.createElement("li")
   li.innerHTML = ValordoInput +  '<span onclick="deletarTarefa(this)">❌</span>'

    document.querySelector("ul").appendChild(li)

document.querySelector("input").value = ""

}

function deletarTarefa(li){
    li.parentElement.remove()
}
