const textarea = document.getElementById('texto');
const btnSalvar = document.getElementById('btnSalvar');
const resultado = document.getElementById('resultado');
const btnAumentar = document.getElementById('btnAumentar');
const btnDiminuir = document.getElementById('btnDiminuir');
const btnNegrito = document.getElementById('btnNegrito');
const btnItalico = document.getElementById('btnItalico');

btnSalvar.addEventListener('click', () => {
    resultado.textContent = textarea.value;
});

btnAumentar.addEventListener('click', () => {
    let tamanhoAtual = window.getComputedStyle(resultado).fontSize;
    let tamanhoNumerico = parseFloat(tamanhoAtual);
    resultado.style.fontSize = (tamanhoNumerico + 1) + 'px';
});

btnDiminuir.addEventListener('click', () => {
    let tamanhoAtual = window.getComputedStyle(resultado).fontSize;
    let tamanhoNumerico = parseFloat(tamanhoAtual);
    resultado.style.fontSize = (tamanhoNumerico - 1) + 'px';
});

btnNegrito.addEventListener('click', () => {
    if (resultado.style.fontWeight === 'bold') {
        resultado.style.fontWeight = 'normal';
    } else {
        resultado.style.fontWeight = 'bold';
    }
});

btnItalico.addEventListener('click', () => {
    if (resultado.style.fontStyle === 'italic') {
        resultado.style.fontStyle = 'normal';
    } else {
        resultado.style.fontStyle = 'italic';
    }
});
