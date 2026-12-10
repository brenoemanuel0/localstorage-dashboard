

const mainDiv = document.getElementById("mainDiv");

const historicodiv = document.getElementById("historico");

const btnfinalizar = document.getElementById("finalizarcompra")

function escrevernatela() {
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    mainDiv.innerHTML = carrinho
        .map(
            (produto) =>
        
        `
        <div class="card">
            <p>produto: ${produto.nome}</p>
            <p>preço:  ${(produto.preco * produto.quantidade).toFixed(2)}</p>
             <p>quantidade: ${produto.quantidade}</p>
             <button class="menos" onclick="menos(${produto.id})">-</button>
             <button class="mais" onclick="mais(${produto.id})">+</button>
            <button class="excluir" onclick="excluir(${produto.id})">X</button>
        </div>`,
        )
        .join("");
}

function menos(id) {
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || []

    const item = carrinho.find(p => p.id === id)

    if (!item) return

    item.quantidade--

    if (item.quantidade <= 0) {
        carrinho = carrinho.filter(p => p.id !== id)
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinho))

    escrevernatela();

    atualizarContador()

}


function mais(id) {
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || []


    const item = carrinho.find(p => p.id === id)

    if (item) {
        item.quantidade++, item.preco == item.preco * item.quantidade
    } else {

        const produto = produtoscopy.find(p => p.id === id)
        carrinho.push({ id, nome: produto.nome, preco: produto.preco, quantidade: 1 })
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinho))
    console.log(carrinho)

    escrevernatela();
    atualizarContador()
}

function excluir(id) {
    let copiaprodutos = JSON.parse(localStorage.getItem("carrinho")) || [];

    let copiaexcluir = copiaprodutos.filter((p) => p.id !== id)

    localStorage.setItem("carrinho", JSON.stringify(copiaexcluir))

    console.log(copiaexcluir)

    escrevernatela()
}

btnfinalizar.addEventListener("click", () => {
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || []

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!")
        return
    }

    let historico = JSON.parse(localStorage.getItem("historico")) || []

    const compra = {
        itens: carrinho.map((item) => ({
            nome: item.nome,
            preco: item.preco,
            quantidade: item.quantidade,
            subtotal: item.preco * item.quantidade
        })),
        total: carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0),
        data: new Date().toLocaleString("pt-BR")
    }

    historico.push(compra)
    localStorage.setItem("historico", JSON.stringify(historico))
    localStorage.setItem("carrinho", JSON.stringify([]))

    alert("compra finalizada com sucesso!")
    escrevernatela()
    escreverhistorico()
})

function escreverhistorico() {
    let historico = JSON.parse(localStorage.getItem("historico")) || []

    historicodiv.innerHTML = historico
        .map((compra, i) => `
            <p>Compra ${i + 1} - ${compra.data}</p>
            <p>${compra.itens.map((item) => `${item.quantidade}x ${item.nome}`).join(", ")}</p>
            <p>Total: R$ ${compra.total.toFixed(2)}</p>
        `)
        .join("")
}

function atualizarContador() {
  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  const total = carrinho.reduce((soma, item) => soma + (item.quantidade || 1), 0);

  document.querySelector("#contador-carrinho").textContent = total;
}

const btnlimparh = document.getElementById("btnlimpahistorico")

btnlimparh.addEventListener("click", () => {
    localStorage.setItem("historico", JSON.stringify([]))

    escreverhistorico()
})

atualizarContador(); 

escrevernatela();
escreverhistorico()

