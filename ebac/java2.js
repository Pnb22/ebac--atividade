document.getElementById("calcularBtn").addEventListener("click", function() {
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    if (isNaN(peso) || isNaN(altura) || altura === 0) {
        alert("Por favor, preencha os dois campos corretamente.");
        return;
    }

    const imc = peso / (altura * altura);
    const imcFormatado = imc.toFixed(2);
    document.getElementById("resultadoIMC").textContent = `Seu IMC é: ${imcFormatado}`;

    let classificacao = "";


    document.getElementById("classificacaoIMC").textContent = `Classificação: ${classificacao}`;
});
