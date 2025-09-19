const API_URL = "http://localhost:5000/lembretes"

document.addEventListener("DOMContentLoaded", () => {
  listarLembretes()

  document.getElementById("lembretes-form").addEventListener("submit", async (e) => {
    e.preventDefault()
    const titulo = document.getElementById("titulo").value
    const data = document.getElementById("data").value
    const descricao = document.getElementById("descricao").value

    const formData = new FormData()
    formData.append("titulo", titulo)
    formData.append("data", data)
    if (descricao) formData.append("descricao", descricao)

    await fetch(API_URL, {
      method: "POST",
      body: formData,
    })

    e.target.reset()
    listarLembretes()
  })
})

async function listarLembretes() {
  const res = await fetch(API_URL)
  const lembretes = await res.json()
  const list = document.getElementById("lembretes-list")
  list.innerHTML = ""

  lembretes.forEach((lembrete) => {
    const postit = document.createElement("div")
    postit.className = "postit-card"
    postit.innerHTML = `
            <div class="postit-actions">
                <button class="action-btn edit-btn" onclick="editarLembretePrompt(${lembrete.id}, '${lembrete.titulo}', '${lembrete.data}', '${lembrete.descricao || ""}')">✏️</button>
                <button class="action-btn delete-btn" onclick="excluirLembrete(${lembrete.id})">🗑️</button>
            </div>
            <h3 class="postit-title">${lembrete.titulo}</h3>
            <p class="postit-date">${lembrete.data}</p>
            <p class="postit-description">${lembrete.descricao || ""}</p>
            <div class="postit-corner"></div>
        `
    list.appendChild(postit)
  })
}

async function excluirLembrete(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" })
  listarLembretes()
}

function editarLembretePrompt(id, titulo, data, descricao) {
  const novoTitulo = prompt("Novo título:", titulo)
  if (novoTitulo === null) return
  const novaData = prompt("Nova Data:", data)
  if (novaData === null) return
  const novaDescricao = prompt("Nova Descrição (opcional):", descricao)

  const formData = new FormData()
  formData.append("titulo", novoTitulo)
  formData.append("data", novaData)
  formData.append("descricao", novaDescricao)

  fetch(`${API_URL}/${id}`, {
    method: "PUT",
    body: formData,
  }).then(listarLembretes)
}