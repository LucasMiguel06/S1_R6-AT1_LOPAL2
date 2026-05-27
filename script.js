let numero = [];
for (let i = 0; i < 5; i++) {
let numeroDigitado

while (true) {
numeroDigitado = Number(prompt(`Escreva o ${i + 1}° numero:`))
if (isNaN(numeroDigitado)) {
alert("Escreva um numero valido");

} else {
    break;
}

}

numero[i] = {

    valor: numeroDigitado
}

}

let mensagem = "Numeros digitados:\n\n";
for (let i = 0; i < numero.length; i++){
mensagem += `Numero ${i + 1}: ${numero[i].valor}\n`;

}
alert(mensagem)
