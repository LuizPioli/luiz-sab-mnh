const botao = document.querySelector('button');

botao.onclick = function(){
    console.log('Botão Clicado!');
};

botao.onclick = function(){
    console.log('Botão Apertado');
};



//forma 3

botao.addEventListener('click', () => {
    console.log('Clicou!')
});

botao.addEventListener('click', () => {
    conaole.log('Função 1')
})

botao.addEventListener('click', () => {
    console.log('Função 2')
})

//função

function saudacao(){
    console.log('Olá Mundo!');
}

saudacao();

//tipos de função

//1-declaracao

function soma(a, b){
    return a + b;
}

