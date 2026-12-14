
//pag adm

const nomeproduto = document.getElementById("nomeproduto")
const categoriaproduto = document.getElementById("categoriaproduto")
const precoproduto = document.getElementById("precoproduto")
const btnadicionar = document.getElementById("formadicionar")
let produtoslocal = JSON.parse(localStorage.getItem("produtos")) || []

let iseditando = null

//funcao de adicionar produto no local

btnadicionar.addEventListener("submit", (event) => {

    event.preventDefault()

    const copialista = JSON.parse(localStorage.getItem("produtos")) || [] // MUDOU

    const produtonovo = {
        nome: nomeproduto.value,
        categoria: categoriaproduto.value,
        preco: precoproduto.value,
        id: Date.now(),
        promocao: Number(document.getElementById("promocao").value)
    }

    let nomesprodutos = copialista.some((produto, i) =>                   // MUDOU
        i !== iseditando &&                                               // NOVO
        produto.nome.trim().toLowerCase() === produtonovo.nome.trim().toLowerCase()
    )

    if (nomesprodutos) {
        return
    }

    if (iseditando === null) {                                            // NOVO
        copialista.push(produtonovo)
    } else {                                                              // NOVO
        produtonovo.id = copialista[iseditando].id                        // mantém o id antigo
        copialista[iseditando] = produtonovo
        iseditando = null
    }

    localStorage.setItem("produtos", JSON.stringify(copialista))
    console.log(copialista)
    btnadicionar.reset()                                                  // NOVO
    escrevernatela()
})

const mainDiv = document.getElementById("mainDiv");


function escrevernatela() {

    const lista = JSON.parse(localStorage.getItem("produtos")) || [];

    mainDiv.innerHTML = lista.map((produto, indice) =>
        `<div class="card">
    <p>produto: ${produto.nome}</p>
        <p>categoria: ${produto.categoria}</p>
        <p>preço: ${produto.preco}</p>

        ${produto.promocao
            ? `<del>R$ ${produto.preco}</del>
               <h4>R$ ${produto.promocao} <span>oferta</span></h4>`
            : `<p>preço: R$ ${produto.preco}</p>`
        }

        <button class="btnexcluir" onclick = "excluirproduto(${produto.id})">excluir</button>
        <button class="btneditar" onclick = "editarproduto(${indice})">editar</button>
        </div>`).join("")
}

escrevernatela()



function excluirproduto(id) {
    let copiaprodutos = JSON.parse(localStorage.getItem("produtos")) || [];

    let copiaexcluir = copiaprodutos.filter((p) => p.id !== id)

    localStorage.setItem("produtos", JSON.stringify(copiaexcluir))

    console.log(copiaexcluir)

    escrevernatela()
}


function editarproduto(indice) {
    
 const produto = (JSON.parse(localStorage.getItem("produtos")) || [])[indice]


    document.getElementById("nomeproduto").value = produto.nome,
    document.getElementById("categoriaproduto").value = produto.categoria,
    document.getElementById("precoproduto").value = produto.preco
    document.getElementById("promocao").value = produto.promocao || ""

    iseditando = indice

    escrevernatela()

}


function atualizarContador() {
    const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    const total = carrinho.reduce((soma, item) => soma + (item.quantidade || 1), 0);

    document.querySelector("#contador-carrinho").textContent = total;
}

atualizarContador();

