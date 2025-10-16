// alert("Bem Vindo!");

const tiro = new Audio("./music/tiro.m4a");
const coleta = new Audio("./music.ganhouVida.wav");

var altura = 0;
var largura = 0; 
var vidas = 1;
var tempo = 15;
var criaMosquitoTempo = 1500;
var pontos = 0;

var nivel = localStorage.getItem("nivelJogo"); //recupera o valor e salva em uma variavel
// var vida = localStorage.getItem("VidasJogo");

if(nivel == 'normal'){ // nivel de dificuldade
    criaMosquitoTempo = 1500;
}else if(nivel == 'dificil'){
    criaMosquitoTempo = 1000;
}else if(nivel == 'impossivel'){
    criaMosquitoTempo = 750;
}

function ajusteTamanho(){
    altura = window.innerHeight; //ajuste da altura da tela
    largura = window.innerWidth; //ajuste da largura da tela
    console.log(largura,altura);
}

ajusteTamanho()

function positionRandom(){
    if(document.getElementById('mosquito')){
        document.getElementById('mosquito').remove();
        if(vidas > 3){
            window.location.href='gameover.html'
        }else{
            document.getElementById('v' + vidas).src = "img/heart.png"
            vidas++;
        }
    }
    
    var positionX = Math.floor(Math.random() * largura) -90;
    var positionY = Math.floor(Math.random() * altura) -90;
    positionX =  positionX < 0 ? 0 : positionX; //para n desaparecer da tela, caso o resultado da subtração de negativo
    positionY =  positionY < 0 ? 0 : positionY;
    console.log(positionX, positionY);

    //criar o elemento html
    var mosquito = document.createElement('img'); 
    mosquito.src = 'img/panico.png';
    mosquito.className = tamanhoAleatorio() + ' ' + ladoAleatorio();
    mosquito.style.left = positionX + 'px';
    mosquito.style.top = positionY + 'px';
    mosquito.style.position = 'absolute';
    mosquito.id = 'mosquito';
    document.body.appendChild(mosquito);

    /* var coracao = document.createElement('img');
    coracao.src = 'img/heart.png';
    coracao.className = ladoAleatorio();
    coracao.style.left = positionX + 'px';
    coracao.style.top = positionY + 'px';
    coracao.style.position = 'absolute';
    coracao.id = 'vidas';
    document.body.appendChild(coracao); */

    //matar mosquito
    mosquito.onclick = function(){
        // alert('morreu');
        pontos += 1;
        document.getElementById('pontos').innerHTML = pontos;
        tiro.play();
        this.remove();
        /* coracao.onclick = function(){
            vidas += 1;
            coleta.play();
            document.getElementById('vidas').innerHTML = vidas;
            this.remove();
        }  
        
        setTimeout(function(){
            if(document.body.contains(coracao)){
                coracao.remove();
            }
        },4000); */
    } 
}

function tamanhoAleatorio(){
    var classe = Math.floor(Math.random() * 3);
    switch(classe){
        case 0: 
            return 'mosquito1';
        case 1:
            return 'mosquito2';
        case 2: 
            return 'mosquito3';        
    }
}

function ladoAleatorio(){
    var classe = Math.floor(Math.random() * 3);
    switch(classe){
        case 0: 
            return 'ladoA';
        case 1:
            return 'ladoB';     
    }
}

var cronometro = setInterval(function(){
    tempo -= 1;
    if(tempo < 0){
        window.location.href='vitoria.html';
    }else{
        document.getElementById('cronometro').innerHTML = tempo;
    }
},1000)