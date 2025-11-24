let cardContainer = document.querySelector(".card-container"); // Seleciona o main como container
let campoBusca = document.querySelector("header input");
let botaoBusca = document.querySelector("header button");
let dados = [];

async function iniciarBusca() {
    // Se os dados ainda não foram carregados, busca-os do arquivo JSON.
    if (dados.length === 0) {
        try {
            let resposta = await fetch("data.json");
            dados = await resposta.json();
            renderizarCards(dados);
        } catch (erro) {
            console.error("Erro ao carregar os dados:", erro);
            return; // Interrompe a execução se houver um erro.
        }

    const termoBusca = campoBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(dadosFiltrados);
}

}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
    for (let dado of dados) {
        let article = document.createElement("article");
        article.innerHTML = `
                <h2>${dado.nome}</h2>
                <p><strong>Ano de criação:</strong> ${dado.ano}</p>
                <p>${dado.descricao}</p>    
                <a href="${dado.link}" target="_blank">Saiba Mais</a>
        `;
        cardContainer.appendChild(article); 
    }
}

function buscar() {
    let termoBusca = campoBusca.value.toLowerCase();

    if (termoBusca.trim() === "") {
        renderizarCards(dados); // Se a busca estiver vazia, mostra todos os cards
        return;
    }

    let dadosFiltrados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBusca) || 
        dado.descricao.toLowerCase().includes(termoBusca)
    );
    renderizarCards(dadosFiltrados);
}

botaoBusca.addEventListener("click", buscar);
campoBusca.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        buscar();
    }
});

iniciarBusca(); // Inicia a aplicação carregando os dados iniciais
