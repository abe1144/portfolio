# Portfolio

Personal site for Abraham Lin, ML engineer. Vite + React, CSS Modules, no UI library.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static files in dist/
npm run lint
```

## Edit content

All content lives in `src/data/`. You never need to touch components to update the site.

| File              | What it holds                                                                    |
| ----------------- | -------------------------------------------------------------------------------- |
| `site.json`       | Name, intro, typing phrases in the hero, links (GitHub, LinkedIn, email, resume) |
| `experience.json` | Work history, newest first                                                       |
| `projects.json`   | Project cards and their pop-out details                                          |

### Add a project

Append one object to `src/data/projects.json`. The grid picks it up automatically.

```json
{
  "id": "my-new-project",
  "eyebrow": "domain · tag · date",
  "title": "One-line pitch",
  "summary": "Shown on the card.",
  "body": "Full write-up shown in the pop-out.",
  "metrics": [
    {
      "label": "headline metric (first one shows on the card)",
      "value": "0.00"
    }
  ],
  "pipeline": [
    { "title": "Stage", "detail": "short detail", "highlight": true }
  ],
  "caption": "what the diagram shows",
  "tags": ["Python"],
  "links": [
    { "label": "Code", "href": "https://github.com/abe1144/my-new-project" }
  ]
}
```

### Resume

Put the PDF at `public/resume.pdf`. The header and contact buttons link to `/resume.pdf`.

## Still to fill in

Search for `[` in `src/data/` to find placeholders: bank name and start date, city, email, and project metrics once the projects ship.
