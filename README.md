# XuyenLab Landing Page Build Package

Package nay duoc tao de GitHub Copilot hoac Antigravity build va deploy landing page khoa hoc **Dieu khien AI** theo dung XuyenLab Workflow.

## Muc tieu
- Con nguoi thiet ke.
- AI thuc thi.
- Con nguoi kiem tra.

## Builder duoc ho tro
- GitHub Copilot (Builder)
- Antigravity (Builder lam viec truc tiep tren folder du an)

## Thu tu doc file bat buoc
1. `SETUP.md`
2. `SKILLS.md`
3. `.xlab/plan/discovery.md`
4. `.xlab/plan/prd.md`
5. `.xlab/plan/plan.md`
6. `.xlab/library/brand-dna.md`
7. `.agents/GEMINI.md`
8. `.agents/AGENTS.md`
9. `.xlab/build/feature-backlog.md`
10. version hien tai trong `.xlab/build/v1.0.0-scaffold/`

## Cau truc
- `.xlab/` -> workflow chuan cua XuyenLab
- `.agents/` -> huong dan bo sung cho builder agents
- `src/` -> scaffold toi thieu de builder code tren folder that
- `SETUP.md` -> huong dan scaffold, deploy, quy tac bat buoc
- `SKILLS.md` -> map task -> file -> output

## Deploy de xuat
- GitHub repo moi: `dieu-khien-ai-landing`
- Cloudflare Pages project: `dieu-khien-ai-landing`
- Custom domain de xuat: `ai.xuyenlab.com`

## Lenh mo dau cho builder
Doc `SETUP.md` truoc. Sau do doc `SKILLS.md`, `.xlab/plan/prd.md`, `.xlab/plan/plan.md`, `.xlab/library/brand-dna.md`, `.agents/GEMINI.md`, `.agents/AGENTS.md`. Build theo tung phase trong `plan.md`. Khong duoc bo qua testing checklist. Khong duoc sua copy ngoai `prd.md` neu chua co approve.
