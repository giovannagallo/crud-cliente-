// ====== CONFIGURAÇÃO ======
const BASE_URL = "http://localhost:8080/api/clientes"; // ajuste conforme sua API real

// ====== FUNÇÕES AUXILIARES ======
function setVal(selector, value) {
  const el = document.querySelector(selector);
  if (el) el.value = value ?? "";
}

function mostrarCliente(cliente) {
  setVal("#txtid", cliente?.id);
  setVal("#txtnome", cliente?.nome);
  setVal("#txtsobrenome", cliente?.sobrenome);
  setVal("#txtemail", cliente?.email);
  setVal("#txttelefone", cliente?.telefone);
  setVal("#txtcpf", cliente?.cpf);
  setVal("#txtendereco", cliente?.endereco);
  setVal("#txtcidade", cliente?.cidade);
  setVal("#txtestado", cliente?.estado);
  setVal("#txtcep", cliente?.cep);
}

function getClienteForm() {
  return {
    id: document.querySelector("#txtid")?.value,
    nome: document.querySelector("#txtnome")?.value,
    sobrenome: document.querySelector("#txtsobrenome")?.value,
    email: document.querySelector("#txtemail")?.value,
    telefone: document.querySelector("#txttelefone")?.value,
    cpf: document.querySelector("#txtcpf")?.value,
    endereco: document.querySelector("#txtendereco")?.value,
    cidade: document.querySelector("#txtcidade")?.value,
    estado: document.querySelector("#txtestado")?.value,
    cep: document.querySelector("#txtcep")?.value
  };
}

// ====== CRUD ======

// CREATE
async function cadastrarCliente() {
  try {
    const cliente = getClienteForm();
    const resp = await fetch(`${BASE_URL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cliente)
    });
    if (resp.ok) {
      alert("✅ Cliente cadastrado com sucesso!");
    } else {
      alert(`Erro ao cadastrar cliente (${resp.status})`);
    }
  } catch (error) {
    console.error(error);
    alert("Falha ao conectar com o servidor.");
  }
}

// READ
async function consultarCliente() {
  const id = document.querySelector("#idcliente")?.value?.trim();
  if (!id) return alert("Digite um ID válido para consultar.");

  try {
    const resp = await fetch(`${BASE_URL}/${id}`);
    if (resp.ok) {
      const cliente = await resp.json();
      mostrarCliente(cliente);
    } else if (resp.status === 404) {
      alert("Cliente não encontrado.");
    } else {
      alert(`Erro ao consultar cliente (${resp.status})`);
    }
  } catch (error) {
    console.error(error);
    alert("Falha na conexão com o servidor.");
  }
}

// UPDATE
async function atualizarCliente() {
  const id = document.querySelector("#idcliente")?.value?.trim();
  if (!id) return alert("Digite o ID do cliente para atualizar.");

  try {
    const cliente = getClienteForm();
    const resp = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cliente)
    });
    if (resp.ok) {
      alert("✅ Cliente atualizado com sucesso!");
    } else {
      alert(`Erro ao atualizar cliente (${resp.status})`);
    }
  } catch (error) {
    console.error(error);
    alert("Falha na conexão com o servidor.");
  }
}

// DELETE
async function deletarCliente() {
  const id = document.querySelector("#idcliente")?.value?.trim();
  if (!id) return alert("Digite o ID do cliente para deletar.");
  if (!confirm("Deseja realmente excluir este cliente?")) return;

  try {
    const resp = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
    if (resp.status === 200 || resp.status === 204) {
      alert("🗑️ Cliente deletado com sucesso!");
    } else {
      alert(`Erro ao deletar cliente (${resp.status})`);
    }
  } catch (error) {
    console.error(error);
    alert("Falha ao conectar com o servidor.");
  }
}