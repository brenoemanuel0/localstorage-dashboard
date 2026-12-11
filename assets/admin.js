//pegar os valores do input

const nomeproduto = document.getElementById("nomeproduto");
const categoriaproduto = document.getElementById("categoriaproduto");
const precoproduto = document.getElementById("precoproduto");
const btnadicionar = document.getElementById("formadicionar");
//funcao de adicionar produto no local

btnadicionar.addEventListener("submit", (event) => {
  const produtonovo = {
    nome: nomeproduto.value,
    categoria: categoriaproduto.value,
    preco: Number(precoproduto.value),
    id: Date.now(),
    promocao: Number(document.getElementById("promocao").value)
  };


  let copialista = JSON.parse(localStorage.getItem("produtos")) || [];

  copialista.push(produtonovo);

  localStorage.setItem("produtos", JSON.stringify(copialista));
  console.log(copialista);
  escrevernatela();

  event.preventDefault();
});

const mainDiv = document.getElementById("mainDiv");

function escrevernatela() {
  const lista = JSON.parse(localStorage.getItem("produtos")) || [];

  mainDiv.innerHTML = lista
    .map(
      (produto) =>
        `<div class="card">
    <p>produto: ${produto.nome}</p>
        <p>categoria: ${produto.categoria}</p>
        <p>preço: ${produto.preco}</p>
        <button class="btnexcluir" onclick = "excluirproduto(${produto.id})">excluir</button>
        <button class="btneditar" onclick = "editarproduto(${produto.id})">editar</button>
        </div>`,
    )
    .join("");
}

escrevernatela();

function excluirproduto(id) {
  let copiaprodutos = JSON.parse(localStorage.getItem("produtos")) || [];

  let copiaexcluir = copiaprodutos.filter((p) => p.id !== id);

  localStorage.setItem("produtos", JSON.stringify(copiaexcluir));

  console.log(copiaexcluir);

  escrevernatela();
}

function editarproduto(id) {
  const copiaprodutos = JSON.parse(localStorage.getItem("produtos")) || [];

  let item = copiaprodutos.find((p) => p.id === id);

  item.nome = prompt("novo nome: ", item.nome) || item.nome;

  item.preco = prompt("novo preco: ", item.preco) || item.preco;

  item.categoria = prompt("novo categoria: ", item.categoria) || item.categoria;

  localStorage.setItem("produtos", JSON.stringify(copiaprodutos));
  console.log(item);
  escrevernatela();
}

function atualizarContador() {
  const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  const total = carrinho.reduce(
    (soma, item) => soma + (item.quantidade || 1),
    0,
  );

  document.querySelector("#contador-carrinho").textContent = total;
}

atualizarContador();
