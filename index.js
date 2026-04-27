let frases =[
    "Gato de Botas ri na cara da morte - Gato de Botas",
    "Como nao posso!? quem encheu uma cabeça de sonhos!? - Kong fu panda",
    "Eu sou o groot - Guardões da galaxia",
    "batatinha frita 1 2 3 - Round 6",
    "I am steve - Minecraft"
];

let cliques = 0; //variavel que conta numeros de cliques

function gerarFrases(){
    //Sorteia um numero entre 0 e a qtd de Frases
    let indice = Math.floor(Math.random() * frases.length);

    //pega a frase escolhida
    let fraseEscolhida = frases[indice];

    //acrescenta o contador
    cliques = cliques + 1;

    //mostra a frase nova
    document.getElementById("frases").innerText = fraseEscolhida; 

    //mostra o contador atualizado
    document.getElementById("contador").innerText = "Frases Geradas: " + cliques; 
}