//criando um objeto
//adicionar esse objeto no localstorage e criar uma key e transformando o json em string
//criando uma copy que recebe os valores do local e verificando se ta td certo
let produtoscopy = JSON.parse(localStorage.getItem("produtos")) || []
console.log(produtoscopy)

//pegando o valor de onde vou escrver
const mainDiv = document.getElementById("mainDiv")

//criando a função para escrever os produtos na tela
function escrevernatela() {
    mainDiv.innerHTML = produtoscopy.map((produto) =>
        `<div class="card">
            <p>produto: ${produto.nome}</p>
            <p>categoria: ${produto.categoria}</p>
            <p>preço: ${produto.preco}</p>
            ${
                produto.promocao ?
                `
                    <del>${(produto.preco)}</del>
                    <h4>${(produto.promocao)}
                    <span>oferta</span>
                `
                :
                `<p>${(produto.preco)}`
            }

            <button class="adicionarcarrionho" onclick = "adccarrinho(${produto.id})">adicionar no carrinho</button>
        </div>`).join("")
}



function adccarrinho(id) {
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || []

    // esse produto já está no carrinho?
    const item = carrinho.find(p => p.id === id)

    if (item) {
        item.quantidade++
    } else {
        // pega os dados do produto no catálogo
        const produto = produtoscopy.find(p => p.id === id)
        carrinho.push({ id, nome: produto.nome, preco: produto.preco, quantidade: 1 })
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinho))
    console.log(carrinho)

    atualizarContador()
}
function atualizarContador() {
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    const total = carrinho.reduce((soma, item) => soma + (item.quantidade || 1), 0);

    document.querySelector("#contador-carrinho").textContent = total;
}

atualizarContador();
//testando a funçao chamando ela
escrevernatela()