# Alexander Basilio - Portfolio

My personal portfolio: teaching, research coaching and software projects.

```powershell
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and build to dist/
```

## Adding or changing things

| What | Where |
|---|---|
| **A new project** | `src/data/projects.ts`, screenshots in `public/shots/<id>/` |
| Name, headline, email, links | `src/data/profile.ts` |
| Jobs and education | `src/data/experience.ts` |
| Awards and licensure | `src/data/awards.ts` |
| Teaching page | `src/data/teaching.ts` |
| Skills strip | `src/data/skills.ts`, icons in `public/icons/skills/` |
| FAQ answers | `src/data/faqs.ts` |
| Photo | `public/avatar.webp` (square) and `public/portrait.webp` (tall) |
| Colors | `src/styles/tokens.css` |
| Title and description for search | `index.html` |

The contact form opens the visitor's email app. To receive messages through a
form service instead, set `VITE_CONTACT_ENDPOINT` (see `src/lib/contact.ts`)
and update the privacy page.

When hosting, send every path to `index.html` so links such as `/projects`
open directly.

## Credits

Built from the [Brewed Ops portfolio template](https://github.com/brewed-ops/portfolio-template),
licensed under [PolyForm Noncommercial 1.0.0 with permission for your own portfolio](LICENSE).
Skill logos from [Simple Icons](https://simpleicons.org), other icons from
[Phosphor](https://phosphoricons.com).
