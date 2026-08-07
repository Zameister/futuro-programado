# Futuro Programado

Site de apresentação do projeto de extensão universitária Futuro Programado,
dividido em três frentes: Gamificação, Horta Irrigada e Ensino de Programação.

## Estrutura

```
index.html                 home
gamificacao.html            frente de gamificação
horta-irrigada.html         frente de horta irrigada
ensino-programacao.html     frente de ensino de programação
sobre.html                  sobre o projeto

css/                        estilos específicos de cada página
js/                         scripts específicos de cada página
img/                        fotos usadas em cada página (uma pasta por frente)

shared/
  css/
    variables.css           paleta de cores, tipografia, espaçamento
    base.css                reset e estilos base
    header-footer.css       estilos do cabeçalho e rodapé
    components.css          seção, marcador numerado, linha de conteúdo, fotos
  js/
    site.js                 injeta header/footer e comportamentos comuns
  partials/
    header.html
    footer.html
  img/
    favicon.svg
```

Site estático puro (HTML/CSS/JS), sem framework e sem build step. Deploy no
Netlify aponta direto para a raiz do repositório, sem comando de build.

## Rodando localmente

O header e o footer são carregados via `fetch()` a partir de
`shared/partials/`. Isso não funciona abrindo o arquivo `.html` direto no
navegador (protocolo `file://`), então é preciso servir a pasta por um
servidor local. Algumas opções:

```bash
python -m http.server 5500
```

```bash
npx serve
```

Depois é só acessar `http://localhost:5500` (ou a porta indicada).

## Paleta

Verde-escuro e branco, definidos em `shared/css/variables.css`. As seções
alternam entre as duas superfícies usando a classe `.surface-dark` (hero,
nota de encerramento e rodapé) — o restante do conteúdo usa o branco como
padrão.
