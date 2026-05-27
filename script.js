let personagem = [];

for (let i = 0; i < 1; i++) {
    let nome 
    
    while (true) {
        nome = prompt("Escreva o nome do personagem:");
        if (nome.trim() === "") {
           alert("Nome indisponivel!");
        } else {
            break
        }
    }

    let obra;

        while (true) {
            obra = prompt("Escreva o nome da obra do personagem:");
            if (obra.trim() === "") {
                alert("Nome indisponivel!");
            } else {
                break;
            }
        }
        
        let tipo;

        while (true) {
            tipo = prompt("Escreva o tipo da obra:");
            if (tipo.trim() === "") {
                alert("Tipo indisponivel!");
            } else {
                break;
            }
        }

        personagem [i] = {
            nomePersonagem: nome,
            nomeObra: obra,
            tipoObra: tipo
        }
}

let mensagem = "-----------PERSONAGENS ------------\n\n";

for (let i = 0; i < personagem.length; i++) {
    mensagem += "Nome do Personagem: " + personagem[i].nomePersonagem + "\n";
    mensagem += "Nome da Obra: " + personagem[i].nomeObra + "\n";
    mensagem += "Tipo da Obra: " + personagem[i].tipoObra + "\n";
}

alert(mensagem);