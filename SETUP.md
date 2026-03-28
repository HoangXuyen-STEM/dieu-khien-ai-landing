# SETUP.md - Dieu khien AI Landing Page

## Muc tieu
Build mot landing page tinh, toi uu toc do, phu hop Cloudflare Pages, de ban khoa hoc **Dieu khien AI**.

## Nguyen ly bat buoc
1. KHONG xoa file `.md` nao o root hoac trong `.xlab/`
2. KHONG hardcode mau sac ngoai design tokens
3. KHONG paraphrase copy neu khong co phe duyet
4. KHONG dung framework nang neu chua duoc phe duyet
5. KHONG chuyen phase neu testing checklist chua 100% PASS
6. Tat ca section phai co `id` cho anchor va tracking
7. Builder phai bao cao ro file nao da sua sau moi phase

## Tech stack de xuat
| Layer | Cong nghe | Ly do |
|---|---|---|
| Markup | Semantic HTML5 | SEO, don gian, de review |
| Styling | CSS Variables + modern layout | Bam sat Brand DNA |
| Interaction | Vanilla JS | Nhe, khong can build step |
| Hosting | Cloudflare Pages | Hop voi tai nguyen hien co |
| Source control | GitHub Pro | De review va rollback |

## Scaffold folder
```bash
mkdir dieu-khien-ai-landing && cd dieu-khien-ai-landing
mkdir -p .agents .xlab/plan .xlab/build/v1.0.0-scaffold .xlab/library/docs src/css src/js src/assets
cp -r <build-package>/* .
```

## Quy tac code
- Uu tien mobile-first
- Uu tien semantic HTML
- CSS tach theo section va utility nho
- JavaScript chi dung cho nav, accordion, tracking, smooth scroll
- Khong dung inline style
- Khong dung `!important`
- Alt text bat buoc cho moi anh

## Antigravity mode
Antigravity duoc gia dinh la builder lam viec truc tiep tren folder du an.
No phai:
- doc cac file markdown truoc khi code
- build theo phase
- sua truc tiep file trong folder
- bao cao diff logic sau moi phase
- dung lai neu gap mau thuan giua copy va layout

## Copilot mode
Copilot duoc gia dinh la builder trong VS Code.
No phai:
- mo va doc cac file markdown trong root va `.xlab/`
- tao ma theo `prd.md` va `plan.md`
- khong tu y them feature ngoai backlog

## Deploy Cloudflare Pages
### Cach 1 - qua GitHub
1. Push repo len GitHub
2. Vao Cloudflare Pages -> Create project -> Connect to Git
3. Chon repo `dieu-khien-ai-landing`
4. Build command: de trong
5. Build output directory: `src`
6. Deploy

### Cach 2 - dung Wrangler
```bash
npm install -g wrangler
npx wrangler pages deploy src --project-name dieu-khien-ai-landing
```

## Domain de xuat
- Primary: `ai.xuyenlab.com`
- Backup: `hocai.xuyenlab.com`

## Pre-deploy checklist
- [ ] Copy 100% khop `prd.md`
- [ ] Tat ca CTA dung link dich
- [ ] Mobile 375px khong bi tran ngang
- [ ] Khong co loi console
- [ ] Meta title + description da co
- [ ] OG tags da co
- [ ] Testing checklist PASS 100%
