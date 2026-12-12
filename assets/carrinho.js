//pag carrinho


const mainDiv = document.getElementById("mainDiv")
const historicodiv = document.getElementById("historico")
const btnfinalizar = document.getElementById("finalizarcompra")
const btnlimparh = document.getElementById("btnlimpahistorico")

function lercarrinho() {
    return JSON.parse(localStorage.getItem("carrinho")) || []
}

function salvarcarrinho(carrinho) {
    localStorage.setItem("carrinho", JSON.stringify(carrinho))
    escrevernatela()
    atualizarContador()
}

// usa a promoção quando tiver
function precoFinal(produto) {
    return Number(produto.promocao || produto.preco)
}

function escrevernatela() {
    mainDiv.innerHTML = lercarrinho().map((produto) => `
        <div class="card">
            <p>produto: ${produto.nome}</p>
            ${produto.promocao
                ? `<del>R$ ${produto.preco}</del>
                   <h4>R$ ${produto.promocao} <span>oferta</span></h4>`
                : `<p>preço: R$ ${produto.preco}</p>`
            }
            <p>quantidade: ${produto.quantidade}</p>
            <p>subtotal: R$ ${(precoFinal(produto) * produto.quantidade).toFixed(2)}</p>
            <button class="menos" onclick="menos(${produto.id})">-</button>
            <button class="mais" onclick="mais(${produto.id})">+</button>
            <button class="excluir" onclick="excluir(${produto.id})">X</button>
        </div>
    `).join("")
}

function menos(id) {
    let carrinho = lercarrinho()
    const item = carrinho.find(p => p.id === id)
    if (!item) return

    item.quantidade--
    if (item.quantidade <= 0) {
        carrinho = carrinho.filter(p => p.id !== id)
    }
    salvarcarrinho(carrinho)
}

function mais(id) {
    const carrinho = lercarrinho()
    const item = carrinho.find(p => p.id === id)
    if (!item) return

    item.quantidade++
    salvarcarrinho(carrinho)
}

function excluir(id) {
    salvarcarrinho(lercarrinho().filter(p => p.id !== id))
}

function escreverhistorico() {
    const historico = JSON.parse(localStorage.getItem("historico")) || []

    historicodiv.innerHTML = historico.map((compra, i) => `
        <p>Compra ${i + 1} - ${compra.data}</p>
        <p>${compra.itens.map((item) => `${item.quantidade}x ${item.nome}`).join(", ")}</p>
        <p>Total: R$ ${compra.total.toFixed(2)}</p>
    `).join("")
}



btnfinalizar.addEventListener("click", () => {
    const carrinho = lercarrinho()

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!")
        return
    }

    const historico = JSON.parse(localStorage.getItem("historico")) || []

    historico.push({
        itens: carrinho.map((item) => ({
            nome: item.nome,
            preco: precoFinal(item),
            quantidade: item.quantidade,
            subtotal: precoFinal(item) * item.quantidade
        })),
        total: carrinho.reduce((soma, item) => soma + precoFinal(item) * item.quantidade, 0),
        data: new Date().toLocaleString("pt-BR")
    })

    localStorage.setItem("historico", JSON.stringify(historico))
    salvarcarrinho([])
    escreverhistorico()
    alert("compra finalizada com sucesso!")
})

btnlimparh.addEventListener("click", () => {
    localStorage.setItem("historico", JSON.stringify([]))
    escreverhistorico()
})


escrevernatela()
escreverhistorico()