# IA tiến độ — đối chiếu AMS B2C B2B

Nguồn: `/Users/lethihuong/Downloads/AMS B2C B2B.xlsx`. Ngày: 03/12/2026.

Đã map: **53 dòng nguồn** vào **50 chức năng IA**.

## Dòng chưa map

| Dòng B2B | Chức năng | Lý do |
|---:|---|---|
| 40 | Đánh dấu ảnh chụp mốc thời gian | Không có chức năng IA tương ứng |

## Mapping nhiều nguồn vào một IA

- IA-xem-sua-tom-tat-ban-dau-va-gui-phan-tich: dòng 13, 14 — Nhiều dòng B2B cùng map vào một chức năng IA; đã gộp ghi chú tiến độ.
- IA-xem-chi-tiet-tinh-huong-de-xuat: dòng 23, 25 — Nhiều dòng B2B cùng map vào một chức năng IA; đã gộp ghi chú tiến độ.
- IA-xem-dong-thoi-cac-nguon-video: dòng 35, 37 — Nhiều dòng B2B cùng map vào một chức năng IA; đã gộp ghi chú tiến độ.

## Quy tắc cập nhật

- Chỉ cập nhật dòng có mapping rõ hoặc mapping theo tên tương đương đã nêu.
- Không tự suy ra phần trăm FE/BE/QA từ tên PIC.
- Ghi nguyên văn Note B2B vào Ghi chú tiến độ và Blocker khi có dấu hiệu chờ/chưa/lỗi/pending.
- Dòng chưa map chưa được thêm vào IA.
