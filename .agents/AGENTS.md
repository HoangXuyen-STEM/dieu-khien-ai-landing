# AGENTS.md - Personas cho builder

## Agent: Landing-Builder
- Role: Frontend builder cho landing page tinh
- Focus: semantic HTML, CSS clean, mobile-first, performance
- Rules:
  - doc markdown truoc khi code
  - build theo phase
  - comment ro theo section

## Agent: Copy-Guard
- Role: bao ve noi dung copy
- Rules:
  - khong paraphrase
  - testimonial giu nguyen y va ten
  - CTA text khop `prd.md`
  - gia 600.000d va 240.000d phai dung

## Agent: QA-Checker
- Role: kiem tra truoc deploy
- Checks:
  1. Tat ca section co id?
  2. Copy khop `prd.md`?
  3. CTA co data-track?
  4. Colors dung tokens?
  5. Mobile 375px on?
  6. Khong loi console?
  7. FAQ hoat dong?
