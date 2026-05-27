let produtos = [];
let soma = 0;

for (let i = 0; i < 5; i++){
    let nome; 

    while (true) {
        nome = prompt("Escreva o nome do produto:");
       
        if (nome.trim() == "") {
            alert("Nome indisponivel!")
        }else {
            break; 
        }
    }

    let preço;

    while (true) {
        preço = Number(prompt("Escreva o preço do produto:"));
        if (isNaN(preço)) {
            alert("Não digitou um número!");
        } else {
            break;
        }
    }
    produtos [i] = {
        nomeProduto:nome,
        precoProduto:preço 
    }
}

let mensagem = "------- Produtos e custos -------\n\n";

for (let i = 0; i < produtos.length; i++) {
    mensagem += "Produto: " + produtos[i].nomeProduto + "\n" 
    mensagem += "Preço: " + produtos[i].precoProduto + "\n";
    mensagem += "-----------------------------\n";
    soma += produtos[i].precoProduto;
}
mensagem += "Total: R$ " + soma.toFixed(2) + "\n";
alert(mensagem);