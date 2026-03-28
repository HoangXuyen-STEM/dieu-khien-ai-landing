# Implementation Plan - Dieu khien AI Landing Page

## Folder structure
```text
dieu-khien-ai-landing/
├── .agents/
│   ├── GEMINI.md
│   └── AGENTS.md
├── .xlab/
│   ├── plan/
│   │   ├── discovery.md
│   │   ├── prd.md
│   │   └── plan.md
│   ├── build/
│   │   ├── feature-backlog.md
│   │   ├── release-notes.md
│   │   └── v1.0.0-scaffold/
│   │       ├── design.md
│   │       ├── tasklist.md
│   │       ├── testing-checklist.md
│   │       └── retrospective.md
│   └── library/
│       ├── brand-dna.md
│       ├── security-gates.md
│       └── docs/
├── SETUP.md
├── SKILLS.md
├── README.md
└── src/
    ├── index.html
    ├── css/style.css
    ├── js/main.js
    └── assets/
```

## Phases
### v1.0.0-scaffold
- Tao file structure
- Tao skeleton `index.html`
- Tao CSS variables trong `style.css`
- Tao `main.js` cho nav, anchor, faq, tracking
- QA co ban

### v1.1.0-copy-layout
- Build hero
- Build section 1 -> 10
- Build final CTA
- Dat testimonial blocks
- Dat info cards

### v1.2.0-responsive-polish
- Mobile first styles
- Tablet va desktop refinement
- FAQ accordion
- Smooth scroll
- CTA tracking attrs
- Accessibility review

### v1.3.0-deploy
- Meta, OG, favicon
- Gan link CTA that
- Cloudflare Pages deploy
- Domain mapping
- Final QA 100% PASS

## Deploy strategy de xuat
- Repo: `dieu-khien-ai-landing`
- Branch: `main`
- Cloudflare Pages project: `dieu-khien-ai-landing`
- Custom domain: `ai.xuyenlab.com`
- Neu muon tach thuong hieu khoa hoc, co the dung `dieukhienai.xuyenlab.com`

## Definition of done
- Tat ca copy khop `prd.md`
- Tat ca tokens khop `brand-dna.md`
- Testing checklist PASS 100%
- Deploy thanh cong len Cloudflare Pages
- README co huong dan handoff cho Xuyen
