// Frases motivacionais para mostrar junto na saudação
const frases = [
  "Você está fazendo um ótimo trabalho!",
  "Persistência é o caminho para o sucesso.",
  "Cada pequeno passo conta.",
  "Mantenha o foco e avance!",
  "Seu esforço vale a pena.",
  "Dias melhores estão chegando.",
  "Continuar é o que importa.",
];

const mascotes = ["🐣", "🐥", "🦆", "🦉", "🦅"]; // Evolução simbolizada pelo mascote

// Função para escolher uma frase aleatória
function fraseAleatoria() {
  const index = Math.floor(Math.random() * frases.length);
  return frases[index];
}

// Saudação com nome e frase motivacional
function mostrarSaudacao() {
  const saudacaoEl = document.getElementById("saudacao");
  saudacaoEl.textContent = new Date().toLocaleDateString("pt-BR");
  const motivacaoEl = document.getElementById("motivacao");
  motivacaoEl.textContent = fraseAleatoria();
}

// Salvar e carregar progresso das metas
function salvarProgresso() {
  const inputs = document.querySelectorAll(".progresso");
  inputs.forEach(input => {
    const key = `progresso-${input.dataset.area}-${input.dataset.meta}`;
    localStorage.setItem(key, input.value);
  });
  atualizarProgresso();
}

function carregarProgresso() {
  const inputs = document.querySelectorAll(".progresso");
  inputs.forEach(input => {
    const key = `progresso-${input.dataset.area}-${input.dataset.meta}`;
    const value = localStorage.getItem(key);
    if (value !== null) {
      input.value = value;
    }
  });
  atualizarProgresso();
}

function atualizarProgresso() {
  // Calcula médias das áreas pessoal e trabalho
  let somaPessoal = 0, numPessoal = 0;
  let somaTrabalho = 0, numTrabalho = 0;

  document.querySelectorAll(".progresso").forEach(input => {
    const val = Number(input.value) || 0;
    if (input.dataset.area === "pessoal") {
      somaPessoal += val;
      numPessoal++;
    } else {
      somaTrabalho += val;
      numTrabalho++;
    }
  });

  const mediaPessoal = numPessoal ? Math.round(somaPessoal / numPessoal) : 0;
  const mediaTrabalho = numTrabalho ? Math.round(somaTrabalho / numTrabalho) : 0;

  document.getElementById("progresso-pessoal").textContent = mediaPessoal;
  document.getElementById("progresso-trabalho").textContent = mediaTrabalho;

  const total = Math.round((mediaPessoal + mediaTrabalho) / 2);
  document.getElementById("progresso-total").textContent = total;
  salvarConstancia();
  atualizarMascote();
}

// Controle de horas
function salvarHoras() {
  const input = document.getElementById("horas-dia");
  let total = Number(localStorage.getItem("total-horas")) || 0;

  const horasDia = Number(input.value) || 0;
  // Adiciona horas do dia ao total (acumula)
  total += horasDia;
  localStorage.setItem("total-horas", total);
  input.value = 0;
  mostrarTotalHoras();
}

function mostrarTotalHoras() {
  const total = Number(localStorage.getItem("total-horas")) || 0;
  document.getElementById("total-horas").textContent = total;
}

// Mascote com evolução pela constância
function salvarConstancia() {
  // Conta dias que o usuário atualizou progresso
  let dias = Number(localStorage.getItem("dias-constancia")) || 0;
  const ultimaData = localStorage.getItem("ultima-data") || "";

  const hoje = new Date().toISOString().slice(0, 10);

  if (ultimaData !== hoje) {
    dias++;
    localStorage.setItem("dias-constancia", dias);
    localStorage.setItem("ultima-data", hoje);
  }
  document.getElementById("dias-constancia").textContent = dias;
}

function atualizarMascote() {
  const dias = Number(localStorage.getItem("dias-constancia")) || 0;
  let indice = 0;
  if (dias >= 20) indice = 4;
  else if (dias >= 15) indice = 3;
  else if (dias >= 10) indice = 2;
  else if (dias >= 5) indice = 1;
  else indice = 0;
  document.getElementById("mascote").textContent = mascotes[indice];
}

// Agenda virtual básica
function salvarEvento(event) {
  event.preventDefault();
  const dataInput = document.getElementById("data-evento");
  const descInput = document.getElementById("descricao-evento");

  if (!dataInput.value || !descInput.value) return;

  let eventos = JSON.parse(localStorage.getItem("eventos")) || [];
  eventos.push({ data: dataInput.value, descricao: descInput.value});
  localStorage.setItem("eventos", JSON.stringify(eventos));
  dataInput.value = "";
  descInput.value = "";
  listarEventos();
}

function listarEventos() {
  const lista = document.getElementById("lista-eventos");
  lista.innerHTML = "";
  let eventos = JSON.parse(localStorage.getItem("eventos")) || [];
  // Ordenar por data
  eventos.sort((a,b) => a.data.localeCompare(b.data));
  eventos.forEach(ev => {
    let li = document.createElement("li");
    li.textContent = `${ev.data} - ${ev.descricao}`;
    lista.appendChild(li);
  });
}

// Troca de tema claro/escuro
function toggleTema() {
  document.body.classList.toggle("dark");
  if(document.body.classList.contains("dark")) {
    localStorage.setItem("tema", "dark");
  } else {
    localStorage.setItem("tema", "claro");
  }
}

// Carregar tema salvo
function carregarTema() {
  const tema = localStorage.getItem("tema") || "claro";
  if(tema === "dark") {
    document.body.classList.add("dark");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  mostrarSaudacao();
  carregarProgresso();
  mostrarTotalHoras();
  listarEventos();
  carregarTema();
  atualizarMascote();

  document.querySelectorAll(".progresso").forEach(input => {
    input.addEventListener("change", () => {
      salvarProgresso();
    });
  });

  document.getElementById("salvar-horas").addEventListener("click", salvarHoras);
  document.getElementById("form-agenda").addEventListener("submit", salvarEvento);
  document.getElementById("botao-tema").addEventListener("click", toggleTema);
});
