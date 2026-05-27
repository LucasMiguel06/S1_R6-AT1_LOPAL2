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
            alert("não digitou um numero!");
        } else {
            break;
        }
    }
    produtos [i] = {
        nomeProduto:nome,
        preçoProduto:preço 
    }
}

let Barato = produtos[0];

for (let i = 0; i < produtos.length; i++) {
    soma += produtos[i].preçoProduto;   
    if (produtos[i].preçoProduto < Barato.preçoProduto) {
        Barato = produtos[i];
    }   
}

let Caro = produtos[0];

for (let i = 0; i < produtos.length; i++) {
    if (produtos[i].preçoProduto > Caro.preçoProduto) {
        Caro = produtos[i];
    }
}


alert(`O produto mais barato é ${Barato.nomeProduto} e custa R$${Barato.preçoProduto.toFixed(2)}`);
alert(`O produto mais caro é ${Caro.nomeProduto} e custa R$${Caro.preçoProduto.toFixed(2)}.`);