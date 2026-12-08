# Portfolio — Lucas Paglia

Personal site built with Angular 22. It has three interchangeable visual templates and bilingual content (Portuguese and English).

## Running the project

```bash
npm install
npm start          # http://localhost:4200
npm run build      # writes dist/lucaspaglia-portfolio/browser
```

## Templates

There are three complete landing pages. Switch them from the floating panel in the bottom-right corner.

| Template    | Visual identity                                                      |
| ----------- | -------------------------------------------------------------------- |
| `editorial` | Light, serif type, 1px rules, magazine rhythm                        |
| `terminal`  | Dark background, teal/violet accents, code window, timeline          |
| `glass`     | Gradients, frosted glass cards, bento grid                           |

Every visit starts on `editorial` and in English. The panel choice lasts for the session only; nothing is stored in the browser. The defaults live in `DEFAULT_THEME` (`theme.service.ts`) and `DEFAULT_LANG` (`language.service.ts`).

A template and a language can also be pinned in the URL, which is useful for sharing a link that is already configured:

```
?theme=editorial&lang=en
```

## Where to edit the content

All resume copy — experience, education, skills, contact — lives in one file, with both languages side by side:

```
src/app/core/data/profile.ts
```

Interface copy (menu, section titles, buttons) lives in:

```
src/app/core/i18n/ui.ts
```

No layout hardcodes that copy. All three templates read these two files, so a resume update shows up in every template.

## Structure

```
src/
  app/
    core/
      data/profile.ts               resume content (pt/en)
      i18n/ui.ts                    interface copy (pt/en)
      services/theme.service.ts     active template (editorial by default)
      services/language.service.ts  active language and date formatting
    shared/
      theme-layout-base.ts          data shared by the layouts
      site-controls/                template and language switcher
    themes/
      terminal/  editorial/  glass/
public/
  img/                              company logos, technology marks, avatar
  files/cv-lucas-paglia.pdf         resume download
```

## Notes

- The photo is `public/img/avatar.png`. All three templates crop it into a circle. To replace it, use a square image with the same file name.
- `public/img/og-image.png` is the preview shown when the link is shared.
- Years of experience are calculated from `CAREER_START_YEAR` in `profile.ts`, so they do not go stale.
