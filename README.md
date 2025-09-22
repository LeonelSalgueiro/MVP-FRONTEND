# MVP - Post-it Virtual - Frontend

Este é o frontend do aplicativo **Post-it Virtual**, uma agenda online para criar, visualizar, editar e excluir lembretes em formato de post-it. Este trabalho foi desenvolvido como critério avaliativo para o primeiro trimestre da pós-graduação em Engenharia de Software da PUC-Rio.

## Funcionalidades

- Adicionar lembretes com título, data e descrição (opcional)
- Visualizar todos os lembretes em um layout de post-its
- Editar e excluir lembretes existentes
- Interface responsiva e intuitiva

## Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript


## Como usar o site

1. Para criar um novo Post-it basta colocar as informações referentes nos campos solicitados e clicar no botão de envio. O Post-it aparecerá na parte inferior aos campos.

2. Para editar um post-it clique no icone de lápis no que deseja editar. Um pop-up abrirá no navegador solicitando as novas informações. Basta corrigir as informações que deseja.

3. PAra excluir um post-it clique no icone de lixeira no que deseja excluir. 


## Como usar o repositório

1. **Clone este repositório:**
   ```sh
   git clone https://github.com/seu-usuario/postit-frontend.git
   cd postit-frontend
   ```

2. **Abra o arquivo `index.html` em seu navegador.**

3. **Certifique-se de que o backend está rodando**  
   O frontend faz requisições para o backend em `http://localhost:5000/lembretes`.  
   O backend está disponível em outro repositório ([https://github.com/LeonelSalgueiro/MVP-BACKEND](#)).

## Estrutura do Projeto

```
index.html
script.js
style.css
assets/
  background picture.png
```

- `index.html`: Estrutura da página
- `style.css`: Estilos visuais
- `script.js`: Lógica de interação com o backend e manipulação da interface
- `assets/`: Imagens e outros recursos


## Melhorias futuras

1. No campo descrição, se digitado um numero grande de caracteres a descrição transborda o Pos-it. Haverá uma correção futura sobre esse erro.

2. Ao editar um novo Post-it, caso coloque um texto no lugar da data o sistema não esta apresentando um erro. Haverá uma correção futura.

3. Os Post-it poderão ser organizados por data no futuro e não por ordem de envio. 

## Observações

- O backend deve estar rodando localmente na porta 5000 para que o frontend funcione corretamente.
- Este projeto é apenas o frontend. O backend (API REST) está em outro repositório.

---

Feito com 💛 por Leonel Salgueiro para organização de tarefas!