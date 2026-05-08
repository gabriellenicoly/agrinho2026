function atualizaValor(spanId, valor) {
    document.getElementById(spanId).innerText = valor;
}

function calcularResultados() {
    const temperatura = parseInt(document.getElementById('temperatura').value);
    const umidadeAr = parseInt(document.getElementById('umidadeAr').value);
    const umidadeSolo = parseInt(document.getElementById('umidadeSolo').value);
    
    let resultado = "Resultado do Cultivo: ";
    let crescimento = "";

    if (temperatura >= 15 && temperatura <= 30 && umidadeAr >= 40 && umidadeSolo >= 20) {
        resultado += "Sucesso! Suas abóboras cresceram bem.";
        crescimento = "🌱 Abóbora crescendo!";
    } else {
        resultado += "Cuidado! Ajuste as condições para melhorar o cultivo.";
        crescimento = "❌ Abóbora não está saudável.";
    }

    document.getElementById('resultado').innerText = resultado;
    document.getElementById('crescimento').innerText = crescimento;
}
<div id="crescimento" style="font-size: 24px; margin-top: 20px;"></div>