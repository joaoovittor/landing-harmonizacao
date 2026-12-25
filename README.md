# Lumière — Estética Avançada

Landing page responsiva para a clínica Lumière, com foco em apresentar os procedimentos, transmitir confiança e facilitar o agendamento pelo WhatsApp.

🔗 **[Acesse o projeto online](https://joaoovittor.github.io/landing-harmonizacao/)**

## Funcionalidades

- Navegação fixa e responsiva, com menu animado em telas menores.
- Apresentação da clínica, endereço, horário de atendimento e links para o WhatsApp e Google Maps.
- Cards de quatro procedimentos com modal de detalhes e link de agendamento personalizado.
- Modal institucional com informações sobre a clínica e seus protocolos.
- FAQ em que apenas uma resposta fica aberta por vez.
- Avaliações demonstrativas — substitua por depoimentos autorizados antes de usar em produção.
- Animações de entrada ao rolar a página, respeitando a preferência por movimento reduzido.
- Imagens responsivas em WebP e carregamento tardio para conteúdo fora da área inicial.

## Tecnologias

- HTML semântico.
- CSS responsivo, organizado em módulos e minificado com CleanCSS.
- JavaScript nativo organizado em módulos ES, sem bundler.

## Estrutura

```text
.
├── css/
│   ├── modules/
│   │   ├── base.css
│   │   ├── clinic-about.css
│   │   ├── footer.css
│   │   ├── header.css
│   │   ├── hero-procedures.css
│   │   └── reviews-faq-dialogs.css
│   ├── style.css
│   └── style.min.css
├── img/
│   ├── avatar/
│   └── icons/
├── js/
│   ├── modules/
│   │   ├── clinic-story-dialog.js
│   │   ├── faq.js
│   │   ├── navigation.js
│   │   ├── procedures.js
│   │   └── scroll-reveal.js
│   └── module.js
├── index.html
├── package.json
└── README.md
```

`css/style.css` é o arquivo de entrada dos estilos-fonte e mantém os `@import` na ordem da cascata. O HTML carrega `css/style.min.css`, gerado a partir desses módulos. `js/module.js` importa os módulos de interação usados pela página.

## Requisitos

- Node.js e npm para gerar o CSS minificado.
- Python 3 ou outra ferramenta de servidor HTTP para executar a página localmente.

## Executar localmente

```bash
git clone https://github.com/joaoovittor/landing-harmonizacao.git
cd landing-harmonizacao
npm install
npm run build:css
python -m http.server 8000
```

Abra `http://localhost:8000`. Como a página usa módulos JavaScript, execute-a por um servidor HTTP; abrir `index.html` diretamente via `file://` pode impedir o carregamento dos módulos.

## Atualizar os estilos

1. Edite ou crie arquivos em `css/modules/`.
2. Registre cada arquivo na ordem correta em `css/style.css`.
3. Execute `npm run build:css` para atualizar `css/style.min.css`.

Não edite `css/style.min.css` manualmente: ele é um artefato gerado e é o arquivo carregado pelo HTML.

Para adicionar uma interação, crie ou edite o módulo correspondente em `js/modules/` e importe-o em `js/module.js`. O JavaScript é carregado diretamente pelo navegador e não precisa de etapa de build.

## Identidade visual

- Creme: `#FAF8F5`
- Dourado: `#B88E4A`
- Texto escuro: `#1F1C1A`

## Créditos dos ícones

Os ícones utilizados na interface foram obtidos através do [Flaticon](https://www.flaticon.com/), com atribuição aos respectivos autores:

- [Vector Stall](https://flaticon.com)
- [Swifticons](https://flaticon.com)
- [Magnific](https://www.flaticon.com/authors/magnific)
- [istar_design_bureau](https://flaticon.com)
- [Prosymbols Premium](https://flaticon.com)
- [Karacis](https://flaticon.com)

## Contato

Desenvolvido por **João Vitor**, desenvolvedor Front-End freelancer.

[LinkedIn](https://www.linkedin.com/in/joaoovittor/) · [WhatsApp](https://wa.me/5531984519234)
