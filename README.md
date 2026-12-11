# Social Media — Atividade Web Dinâmico

Rede social de exemplo feita com **HTML, CSS e JavaScript puro**, sem frameworks e sem servidor próprio. Os posts, usuários e comentários vêm da API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com/) e as telas são montadas dinamicamente no navegador.

Projeto desenvolvido como atividade da disciplina de Web Dinâmico.

## Funcionalidades

- **Posts:** lista com autor, título, conteúdo e quantidade de comentários
- **Comentários:** abrem e fecham ao clicar no ícone; são carregados apenas no primeiro clique
- **Filtros:** posts por título ou id; usuários por nome, e-mail ou id
- **Paginação:** 5, 10, 20 ou 50 itens por página, com botões Anterior/Próxima
- **Usuários:** lista com e-mail e acesso à página de detalhes
- **Detalhes do usuário:** contato, endereço e empresa
- **Tema claro/escuro:** a escolha fica salva no navegador
- **Aviso offline:** mensagem quando não há conexão ao abrir a página

## Tecnologias

- HTML5 e CSS3 (variáveis CSS para cores, fontes e tema escuro)
- JavaScript com módulos ES (`import` / `export`)
- Fetch API, `async/await` e `Promise.all`
- `localStorage` (tema) e `sessionStorage` (usuário selecionado)
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) como fonte de dados
- Ícones: [Heroicons](https://heroicons.com/) (SVG) e [Material Symbols](https://fonts.google.com/icons)

## Como rodar

O projeto usa módulos ES, que o navegador só carrega por HTTP. Abrir o `index.html` com duplo clique (`file://`) **não funciona**.

1. Clone o repositório:
   ```bash
   git clone https://github.com/pedrolucasods/Atividade-WebDinamico.git
   cd Atividade-WebDinamico
   ```
2. Inicie um servidor local **na raiz do repositório**, por exemplo:
   - VS Code: extensão **Live Server** → "Open with Live Server"
   - Python: `python -m http.server 5500`
   - Node: `npx serve .`
3. Acesse `http://localhost:5500/social_media/posts/index.html` (ajuste a porta se necessário).

> O servidor precisa ser aberto na raiz do repositório, pois o botão "Usuários" da tela de posts usa o caminho `/social_media/users/index.html`.

## Estrutura

```
social_media/
├── api.js              # Classe Api: busca e prepara os dados
├── icons.js            # Cria os ícones SVG (Heroicons) dinamicamente
├── theme.css           # Variáveis de cor e fonte, tema claro e escuro
├── theme.js            # Botão de troca de tema + localStorage
├── posts/
│   ├── index.html      # Tela inicial: lista de posts
│   ├── script.js       # Exibição, filtro, paginação e comentários
│   └── style.css
└── users/
    ├── index.html      # Lista de usuários
    ├── script.js       # Exibição, filtro, paginação e botão Detalhes
    ├── style.css
    └── detalhes/
        ├── index.html  # Ficha completa do usuário
        ├── script.js   # Lê o usuário salvo no sessionStorage
        └── style.css
```

## Como funciona

```
Telas (HTML + CSS)  →  script.js de cada tela  →  classe Api (api.js)  →  JSONPlaceholder
```

1. Ao abrir uma tela, um pequeno script no `<head>` aplica o tema salvo antes da página ser desenhada.
2. O `script.js` da tela cria uma instância de `Api`, que dispara as requisições aos endpoints `/posts`, `/users` e `/comments`.
3. Os métodos `getPosts()` e `getUsers()` esperam os dados com `Promise.all`, juntam as informações (nome do autor, quantidade de comentários ou de posts) e devolvem só a página pedida, calculada com `slice`.
4. O script monta os cards com `createElement` e `textContent` e liga os eventos de filtro, paginação e comentários.
5. Ao clicar em "Detalhes", o usuário é salvo no `sessionStorage` e lido pela página de detalhes.

## Limitações e melhorias futuras

- Os filtros buscam apenas nos itens da página atual, não em todos os dados.
- A JSONPlaceholder é uma API de testes: os dados são fictícios e nada é gravado.
- Cada tela baixa os dados novamente; um cache compartilhado evitaria isso.
- A página de detalhes depende de o usuário ter sido escolhido na lista; abri-la diretamente não exibe dados.

## Autores

- **Eduardo Perucci** ([@edupoko](https://github.com/edupoko)): interface, tema claro/escuro e estilos
- **Pedro Lucas** ([@pedrolucasods](https://github.com/pedrolucasods)): camada de dados, listagens, filtros e paginação

## Licença

Distribuído sob a licença MIT. Veja [LICENSE](LICENSE).
