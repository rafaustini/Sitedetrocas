//let
const $ = id => document.getElementById(id);

let usuario = JSON.parse(localStorage.getItem("usuario")) || null;
let itens = JSON.parse(localStorage.getItem("itens")) || [];
let trocas = JSON.parse(localStorage.getItem("trocas")) || [];


function salvar() {
  localStorage.setItem("usuario", JSON.stringify(usuario));
  localStorage.setItem("itens", JSON.stringify(itens));
  localStorage.setItem("trocas", JSON.stringify(trocas));
}


async function cadastrar() {
  let nome = $("nome").value.trim();
  let email = $("email").value.trim();
  let cep = $("cep").value.replace(/\D/g, "");

  if (!nome || !email || cep.length != 8) {
    alert("Preencha todos os campos corretamente.");
    return;
  }

  $("btnCadastrar").disabled = true;

  let bairro = "Não encontrado";
  let cidade = "Não encontrada";
  let uf = "Não encontrado";

  try {
    let resposta = await fetch("https://viacep.com.br/ws/" + cep + "/json/");
    let dados = await resposta.json();

    if (!dados.erro) {
      bairro = dados.bairro || "Não informado";
      cidade = dados.localidade;
      uf = dados.uf;
    } else {
      alert("CEP não encontrado.");
      $("btnCadastrar").disabled = false;
      return;
    }

  } catch (erro) {
    alert("Não foi possível consultar o CEP. Tente novamente.");
    $("btnCadastrar").disabled = false;
    return;
  }

  usuario = { nome, email, cep, bairro, cidade, uf };

  salvar();
  abrir();

  $("btnCadastrar").disabled = false;
}


function abrir() {
  $("login").classList.add("hidden");
  $("site").classList.remove("hidden");
  $("user").textContent = usuario.nome;

  mostrarPerfil();
  render();
}


function mostrarPerfil() {
  $("perfilNome").textContent = usuario.nome;
  $("perfilEmail").textContent = "E-mail: " + usuario.email;
  $("perfilBairro").textContent = "Bairro: " + (usuario.bairro || "Não informado");
  $("perfilCidade").textContent = "Cidade: " + (usuario.cidade || "Não informada");
  $("perfilEstado").textContent = "Estado: " + (usuario.uf || "Não informado");
}

 
//rafa
function tela(id) {
  ["inicio", "itens", "trocas", "perfil"].forEach(x => {
    $(x).classList.add("hidden");
  });

  $(id).classList.remove("hidden");
  render();
}


function addItem() {
  let nome = $("item").value.trim();

  if (!nome) {
    alert("Digite um item.");
    return;
  }

  itens.push({
    id: Date.now(),
    nome: nome,
    cat: $("categoria").value,
    desc: $("descricao").value,
    autor: usuario.nome,
    bairro: usuario.bairro,
    cidade: usuario.cidade,
    uf: usuario.uf
  });

  salvar();

  $("item").value = "";
  $("descricao").value = "";

  render();
  alert("Item adicionado!");
}


function excluirItem(id) {
  if (confirm("Deseja excluir este item?")) {
    itens = itens.filter(x => x.id !== id);
    salvar();
    render();
  }
}


function render() {

  
  $("listaInicio").innerHTML = itens.map((x, i) => `
    <div class="item">
      <b>${x.nome}</b>
      ${x.cat}<br>
      ${x.desc}<br>
       ${x.autor}<br>
       ${x.cidade || "Não informada"} - ${x.uf || ""}
      ${x.bairro ? "<br>Bairro: " + x.bairro : ""}

      ${x.autor !== usuario.nome
        ? `<br><button onclick="trocar(${i})">Enviar proposta</button>`
        : ""}
    </div>
  `).join("") || "<p>Nenhum item disponível.</p>";

 
  $("meusItens").innerHTML = itens
    .filter(x => x.autor === usuario.nome)
    .map(x => `
      <div class="item">
        <b>${x.nome}</b>
        ${x.cat}<br>
        ${x.desc}<br>
        <button onclick="excluirItem(${x.id})">🗑️ Excluir</button>
      </div>
    `).join("") || "<p>Você não possui itens.</p>";

  
  $("listaTrocas").innerHTML = trocas
    .filter(x => x.de === usuario.nome || x.para === usuario.nome)
    .map(x => `
      <div class="troca">
        <b>Proposta de troca</b><br>
        ${x.de} oferece ${x.oferecido}
        por ${x.item}.<br>
        Telefone para contato: ${x.telefone}<br>
        Status: ${x.status}
      </div>
    `).join("") || "<p>Nenhuma proposta enviada.</p>";
}


function trocar(i) {
  let produto = itens[i];

  let meus = itens.filter(x => x.autor === usuario.nome);

  if (meus.length === 0) {
    alert("Cadastre um item seu primeiro.");
    return;
  }

  let oferecido = prompt("O que você oferece em troca?");

  if (!oferecido) return;

  let telefone = prompt("Digite um telefone para contato:");

  if (!telefone) return;

  trocas.push({
    de: usuario.nome,
    para: produto.autor,
    item: produto.nome,
    oferecido: oferecido,
    telefone: telefone,
    status: "Pendente"
  });

  salvar();
  render();

  alert("Proposta enviada!");
}


function tema() {
  document.body.classList.toggle("dark");

  localStorage.setItem(
    "tema",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
}


$("btnCadastrar").addEventListener("click", cadastrar);
$("btnTema").addEventListener("click", tema);


if (localStorage.getItem("tema") === "dark") {
  document.body.classList.add("dark");
}

if (usuario) {
  abrir();
}
