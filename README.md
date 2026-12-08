# Portfólio — Lucas Paglia

Site pessoal em Angular 22, com três templates visuais intercambiáveis e conteúdo
bilíngue (português e inglês).

## Rodando o projeto

```bash
npm install
npm start          # http://localhost:4200
npm run build      # gera dist/lucaspaglia-portfolio
```

## Templates

Há três landing pages completas. A troca é feita pelo painel flutuante no canto
inferior direito.

| Template    | Identidade visual                                                |
| ----------- | ---------------------------------------------------------------- |
| `editorial` | Claro, tipografia serifada, réguas de 1px, ritmo de revista      |
| `terminal`  | Fundo escuro, acentos em teal/violeta, janela de código, timeline |
| `glass`     | Gradientes, cards de vidro fosco, grid bento                     |

Toda visita começa no `editorial` e em inglês — a escolha feita no painel vale
apenas para a sessão, nada é guardado no navegador. Os padrões ficam em
`DEFAULT_THEME` (`theme.service.ts`) e `DEFAULT_LANG` (`language.service.ts`).

Também é possível fixar um template e um idioma pela URL, útil para enviar um
link já configurado:

```
?theme=editorial&lang=en
```

## Onde editar o conteúdo

Todo o texto do currículo — experiências, formação, skills, contato — mora em um
único arquivo, sempre com as duas versões de idioma:

```
src/app/core/data/profile.ts
```

Os textos de interface (menu, títulos de seção, botões) ficam em:

```
src/app/core/i18n/ui.ts
```

Nenhum layout tem texto fixo: os três consomem esses dois arquivos, então uma
atualização no CV aparece automaticamente nos três templates.

## Estrutura

```
src/
  app/
    core/
      data/profile.ts            conteúdo do CV (pt/en)
      i18n/ui.ts                 textos de interface (pt/en)
      services/theme.service.ts  template ativo (editorial por padrão)
      services/language.service.ts  idioma ativo + formatação de datas
    shared/
      theme-layout-base.ts       dados compartilhados pelos layouts
      site-controls/             painel de troca de template e idioma
    themes/
      terminal/  editorial/  glass/
public/
  img/                           logos das empresas, tecnologias, avatar
  files/cv-lucas-paglia.pdf      currículo para download
```

## Notas

- A foto fica em `public/img/avatar.png` e é exibida com recorte circular nos três
  templates; para trocar, use uma imagem quadrada com o mesmo nome de arquivo.
- `public/img/og-image.png` é a prévia usada quando o link é compartilhado.
- Os anos de experiência são calculados a partir de `CAREER_START_YEAR` em
  `profile.ts`, então não ficam desatualizados.
