const anime = [
    {
        nome: "Naruto",
        genero: "Aventura",
        nota: 8.4,
        idadeIndicada: 10,
        descricao: "Naruto Uzumaki é um jovem ninja que busca reconhecimento e sonha em se tornar Hokage da Vila da Folha.",
        imagem: "Naruto.png",
        curiosidade: "O símbolo de raposa no Naruto representa o espírito da Raposa de Nove Caudas selada dentro dele."
    },
    {
        nome: "Naruto Shippuden",
        genero: "Aventura",
        nota: 8.7,
        idadeIndicada: 12,
        descricao: "Continuação de Naruto, mostrando seu crescimento como ninja e suas batalhas contra inimigos poderosos.",
        imagem: "Naruto Shippuden.png",
        curiosidade: "Shippuden significa 'Crônicas posteriores', referindo-se ao período de crescimento de Naruto."
    },
    {
        nome: "One Piece",
        genero: "Aventura",
        nota: 9.0,
        idadeIndicada: 10,
        descricao: "Monkey D. Luffy e sua tripulação de piratas viajam em busca do tesouro One Piece e aventuras pelo mundo.",
        imagem: "One Piece.png",
        curiosidade: "Eiichiro Oda publica One Piece desde 1997, e o mangá é um dos mais vendidos da história."
    },
    {
        nome: "Mob Psycho 100",
        genero: "Aventura",
        nota: 8.5,
        idadeIndicada: 12,
        descricao: "Um jovem com poderes psíquicos aprende a controlar suas emoções enquanto enfrenta espíritos malignos.",
        imagem: "Mob Psycho 100.png",
        curiosidade: "Criado pelo autor de One Punch Man, Mob Psycho 100 tem um estilo de animação único e expressivo."
    },
    {
        nome: "One Punch Man",
        genero: "Aventura",
        nota: 8.6,
        idadeIndicada: 14,
        descricao: "Saitama é um herói que derrota qualquer inimigo com um soco, enfrentando a monotonia da vida de super-herói.",
        imagem: "One Punch Man.png",
        curiosidade: "O autor Saitama criou a ideia para zombar dos clichês de super-heróis e animes de ação."
    },
    {
        nome: "Jujutsu Kaisen",
        genero: "Aventura",
        nota: 8.5,
        idadeIndicada: 16,
        descricao: "Yuji Itadori se junta a feiticeiros para lutar contra maldições após ingerir um objeto amaldiçoado.",
        imagem: "Jujutsu Kaisen.png",
        curiosidade: "O autor Gege Akutami se inspirou em histórias de horror e folclore japonês."
    },
    {
        nome: "Spy x Family",
        genero: "Aventura",
        nota: 8.2,
        idadeIndicada: 12,
        descricao: "Um espião deve formar uma família falsa para completar sua missão, mas descobre que sua filha e esposa têm segredos.",
        imagem: "Spy x Family.png",
        curiosidade: "O autor mistura espionagem e comédia familiar, criando momentos engraçados e emocionantes."
    },
    {
        nome: "Saint Seiya",
        genero: "Aventura",
        nota: 8.4,
        idadeIndicada: 12,
        descricao: "Cavaleiros de Athena lutam para proteger a deusa da justiça e a paz no mundo.",
        imagem: "Saint Seiya.png",
        curiosidade: "Foi um dos animes que popularizou o gênero de batalhas com armaduras e poderes místicos nos anos 80."
    },
    {
        nome: "Fullmetal Alchemist",
        genero: "Aventura",
        nota: 8.5,
        idadeIndicada: 14,
        descricao: "Dois irmãos alquimistas tentam recuperar seus corpos após um experimento que deu errado, enfrentando conspirações militares.",
        imagem: "Fullmetal Alchemist.png",
        curiosidade: "A obra mistura ciência real e alquimia fictícia, sendo famosa por suas mensagens filosóficas."
    },
    {
        nome: "Death Note",
        genero: "Suspense / Mistério",
        nota: 8.4,
        idadeIndicada: 14,
        descricao: "Light Yagami encontra um caderno que mata qualquer pessoa cujo nome seja escrito nele e cria seu próprio 'novo mundo'.",
        imagem: "Death Note.png",
        curiosidade: "O caderno da morte inspira teorias sobre moralidade e justiça, e gerou enorme debate entre fãs."
    },
    {
        nome: "Dragon Ball",
        genero: "Aventura",
        nota: 8.5,
        idadeIndicada: 10,
        descricao: "Goku cresce treinando artes marciais, fazendo amigos e protegendo o mundo de vilões poderosos.",
        imagem: "Dragon Ball.png",
        curiosidade: "O autor Akira Toriyama se inspirou em Jornada ao Oeste, um clássico da literatura chinesa."
    },
    {
        nome: "Dragon Ball Z",
        genero: "Aventura",
        nota: 8.8,
        idadeIndicada: 12,
        descricao: "Goku e seus amigos enfrentam inimigos cada vez mais fortes para proteger a Terra.",
        imagem: "Dragon Ball Z.png",
        curiosidade: "Introduziu as icônicas transformações Super Saiyajin, que se tornaram referência no mundo dos animes."
    },
    {
        nome: "Dragon Ball Super",
        genero: "Aventura",
        nota: 8.3,
        idadeIndicada: 12,
        descricao: "Goku continua suas aventuras enfrentando novos deuses e inimigos interdimensionais.",
        imagem: "Dragon Ball Super.png",
        curiosidade: "Expandiu o multiverso Dragon Ball com torneios e novos deuses de destruição."
    },
    {
        nome: "My Hero Academia",
        genero: "Aventura",
        nota: 8.2,
        idadeIndicada: 12,
        descricao: "Izuku Midoriya estuda em uma escola de heróis para aprender a controlar seus poderes e se tornar o maior herói.",
        imagem: "My Hero Academia.png",
        curiosidade: "O autor Kohei Horikoshi se inspirou em quadrinhos de super-heróis ocidentais para criar o mundo de heróis."
    },
    {
        nome: "Bleach",
        genero: "Aventura",
        nota: 8.2,
        idadeIndicada: 14,
        descricao: "Ichigo Kurosaki se torna um Ceifeiro de Almas e luta contra espíritos malignos para proteger os vivos e os mortos.",
        imagem: "Bleach.png",
        curiosidade: "O autor Tite Kubo é conhecido pelo estilo de arte estilizado e pelo design de personagens marcante."
    },
    {
        nome: "Hunter x Hunter",
        genero: "Aventura",
        nota: 8.9,
        idadeIndicada: 12,
        descricao: "Gon Freecss embarca em uma jornada para se tornar um caçador, encontrando amigos poderosos e enfrentando desafios perigosos.",
        imagem: "Hunter x Hunter.png",
        curiosidade: "O mangá é famoso por seus longos hiatos, devido à saúde do autor Yoshihiro Togashi."
    }
];
const main = document.querySelector("#container");

// Pergunta a idade do usuário
let idadeUsuario = parseInt(prompt("Qual é a sua idade?"), 10);

// Validação básica
if (isNaN(idadeUsuario) || idadeUsuario < 0) {
    idadeUsuario = 0;
    alert("Idade inválida. Será considerada 0 anos.");
}

// Criação dos cards direto na página, sem modal
anime.forEach((item) => {
    if (idadeUsuario >= item.idadeIndicada) {
        const card = document.createElement("article");
        card.classList.add("anime-card");

        card.innerHTML = `
            <img src="img/${item.imagem}" alt="${item.nome}">
            <h3>${item.nome}</h3>
            <p><strong>Gênero:</strong> ${item.genero}</p>
            <p><strong>Nota:</strong> ${item.nota}</p>
            <p><strong>Idade indicada:</strong> ${item.idadeIndicada}</p>
            <p><strong>Descrição:</strong> ${item.descricao}</p>
            <p><strong>Curiosidade:</strong> ${item.curiosidade}</p>
        `;

        main.appendChild(card);
    }
});