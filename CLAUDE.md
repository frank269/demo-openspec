# spec-demo (repo mẫu, mô phỏng quy trình TLND)
Monorepo nhỏ: `be/` (API todo, Node), `fe/` (giao diện), `openspec/` (spec và change).

## Quy trình bắt buộc
- Mọi thay đổi **hành vi** (API, giao diện, quy tắc) là một change OpenSpec: `/openspec-propose` -> `/openspec-apply-change` -> `/openspec-verify-change` -> PR -> `/openspec-archive-change` (sau khi người merge).
- Một change = một nhánh = một PR. Không push thẳng `main`, không `--no-verify`, không tự merge.
- Sửa lỗi thuần test/tài liệu, dưới 20 dòng, không đổi hành vi: không cần change, nhưng phải nói rõ trong mô tả PR.
- Gate trước khi đẩy: `make verify` (chạy `npm test` và `openspec validate --strict`).
- Không thêm dependency ngoài `@fission-ai/openspec`.

## Lệnh
- `make setup` cài deps. `make test`, `make spec`, `make verify`.
- Backend chạy: `node be/server.js` (cổng 3000). FE là tệp tĩnh `fe/index.html`.
