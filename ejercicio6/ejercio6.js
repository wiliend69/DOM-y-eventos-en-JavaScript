const pesoIMC = document.getElementById('peso');
const estaIMC = document.getElementById('estura');
const boton = document.getElementById('btn');
const resultado = document.getElementById('resultado')

boton.addEventListener('click', () => {
    const peso = parseFloat(pesoIMC.value);
    const estatura = parseFloat(estaIMC.value);

    if (isNaN(peso) || isNaN(estatura) || peso <= 0 || estatura <= 0) {
        resultado.textContent = 'Por favor, ingrese valores válidos para peso y estatura.';
        return;
    }

    const imc = peso / (estatura * estatura);
    let categoria;

    if (imc < 18.5) {
        categoria = 'Bajo peso';
    } else if (imc >= 18.5 && imc < 24.9) {
        categoria = 'Normal';
    } else if (imc >= 25 && imc < 29.9) {
        categoria = 'Sobrepeso';
    } else {
        categoria = 'Obesidad';
    }

    resultado.textContent = `Tu IMC es ${imc.toFixed(2)} y tu categoría es: ${categoria}.`;
});

