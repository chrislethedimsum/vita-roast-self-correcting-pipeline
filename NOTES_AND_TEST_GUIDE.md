# Day 4 · Option A — Ghi chép kết quả tự chạy & Hướng dẫn kiểm thử

> **Mục tiêu:** Xây và chạy thử **Self-Correcting Creative Pipeline** cho video quảng cáo **Vita Roast** (kế thừa `eval_harness` từ `challenge 3/` ở chế độ chỉ đọc, chi phí phát sinh **`0,0 cr`**).
> **Trạng thái hiện tại:** Hoàn tất vòng chạy tự động (Tier 0 / Tier 1 / Tier 3 + Blind 8-FPS Critic Benchmark + Independent Post-Repair Critic) — sẵn sàng để bạn chấm mù A/B và (tùy chọn) chạy thêm 2 prompt Tier 2 trên Vita Dream.

---

## Phần 1 — Tóm tắt kết quả tự chạy

### 1.1. Kiểm chứng Critic 8 FPS + Audio trên 15 video thật (so với nhãn mù `phuc` của Day 3)

3 subagent độc lập hoàn toàn (chỉ đọc `critic_blind/VID-01..15.mp4`, không thấy tên model/version/nhãn người) xem từng clip ở **8 FPS + audio thật**:

| Phiên bản | TP / FP / TN / FN | Ship Precision | FPR (lọt lỗi) | Specificity | NPV (chặn đúng) | Binary `κ` (`95% CI`) |
|---|---:|---:|---:|---:|---:|---|
| Day 3 (8 ảnh tĩnh) | `2 / 8 / 4 / 1` | `20,0%` | `66,7%` | `33,3%` | `80,0%` | `0,000` `[-0,364; +0,308]` |
| Day 4 (8 FPS Raw VLM) | `1 / 2 / 10 / 2` | `33,3%` | `16,7%` | `83,3%` | `83,3%` | `0,167` `[-0,250; +0,706]` |
| **Day 4 (8 FPS + tách sạch L1/L2)** | **`2 / 2 / 10 / 1`** | **`50,0%`** | **`16,7%`** | **`83,3%`** | **`90,9%`** | **`+0,444` `[-0,125; +1,000]`** |

- **Tách sạch trách nhiệm L1/L2 (`clean_l1_l2`):** `L1 CV` chịu trách nhiệm đo hình học **Safe-Zone HUD** chính xác theo pixel; `L2` 8 FPS tập trung vào **vật lý nhân-quả, va chạm 3D, chất lượng audio/motion, logo và chữ CTA** (không tái chạy prompt; chỉ bỏ `L2_SAFEZONE_VISUAL_FAIL` dư thừa vốn từng hạ oan `B3_v2` vì ước lượng mắt lệch ~1–2% biên Meta `1:1`).
- **Bắt trúng `6/8` False Positive của Day 3:** gồm **`5/7`** lỗi vật lý/3D (`M5`, `B1_v1`, `B2_v1`, `M3`, `M4`, `B1_v2` — trong đó **`3/3` clip người Reject bị bắt 100%**). Chỉ lọt 2 ca tinh vi `M1_veo31lite_B1` (`Fix`) và `M2_hailuo3_B2` (`Fix`).
- **Lưu ý trung thực:** Cỡ mẫu `n = 15` với `1` rater nên khoảng tin cậy 95% của `κ` vẫn rộng (`[-0,125; +1,000]`).

---

### 1.2. Kết quả 8 case Self-Correction (`0,0 cr` thực chi)

Nguồn gốc: `outputs/pipeline_summary.json` (đối chiếu `0,0` sai lệch với từng `runs/CASE*/trace.json`).

| Case | Tầng | Lỗi đầu vào (`Iter 0`) | Hành động Router | Kết quả `L0/L1` (`Iter 1`) | Thời gian | Tái thẩm định 8 FPS (Post-Repair Critic) |
|---|---|---|---|---|---:|---|
| **`CASE01_R2_raw_B2`** | Tier 1 | `L0_LUFS_FAIL` (`-26,84`) + logo cursive vẽ sai (`NCC 0,52`) | 2-pass `loudnorm` + End-card `#FAF5EC` | **`PASS_AUTO_REPAIRED`** (`-16,46 LUFS`, `NCC 0,98`, `dE 0,66`) | `13,3s` | **Fix** — End-card & audio đạt, **nhưng logo cursive cũ vẫn dính đoạn `0,0–3,38s`** + chồng ảnh crossfade `3,25–3,38s` |
| **`CASE02_R3_raw_B3`** | Tier 1 | `L0_LUFS_WARN` (`-21,38`) + logo sai (`NCC 0,52`) + thiếu `GIFT BOX 20% OFF` | 2-pass `loudnorm` + End-card `1:1` | **`PASS_AUTO_REPAIRED`** (`-16,02 LUFS`, `NCC 0,87`, `dE 0,82`) | `19,9s` | **Fix** — End-card & CTA đúng, **nhưng badge giả + chữ AI méo trên túi + `VITA ROAST` lặp vẫn còn đoạn `0,0–3,38s`** |
| **`CASE03_R1_raw_B1`** | Tier 0 + 3 | Logo PNG `2,67:1 > 2,5:1` + logo gắn cứng ở HUD trên TikTok (`y=12,3% < 14%`) | Pad logo → `2,29:1` + End-card | **`ESCALATED_TO_HUMAN`** (`Monotonic Guard`: lỗi `2 → 2`) | `25,6s` | Không qua vòng giả vì lỗi HUD xuất hiện ngay `t = 0,125s` ở B-roll gốc |
| **`CASE03B_P02_SAFEZONE_REPAIR`** | Tier 1 | Banner xanh `ORDER NOW!` chèn HUD TikTok (`1.446 px`) | End-card `9:16` | **`PASS_AUTO_REPAIRED`** (`HUD 1.446 → 0 px`, `-16,37 LUFS`) | `23,0s` | **Fix** — End-card chuẩn, **nhưng banner xanh vẫn còn `0,0–3,38s`** + chồng 3 lớp chữ khi crossfade `3,25–3,38s` |
| **`CASE04_P01_MUTE_AUDIO`** | Tier 1 | Mất tiếng hoàn toàn (`0` audio stream) | Nhạc nền harmonic (`Fmaj7–Dm7–Gm7–C9`) + `loudnorm` | **`PASS_AUTO_REPAIRED`** (`-16,01 LUFS`, `TP -5,99 dBTP`, `NoiseBed=PASS`) | `25,3s` | **Fix** — Nhạc nền ấm dễ chịu, không rè/clip; báo thiếu end-card chuẩn *(do `P01` chỉ sửa tiếng, không đụng hình)* |
| **`CASE05_P04_WATERMARK_ESCALATE`** | Tier 3 | Watermark `'STOCK WM'` gắn cứng | Từ chối crop/blur gian lận | **`ESCALATED_TO_HUMAN`** | `5,9s` | Chốt chặn an toàn hoạt động đúng |
| **`CASE06_M5_PHYSICS`** | Tier 2 | `L2_CAUSAL_PHYSICS_FAIL` (cà phê chảy trước khi ấm rót `0,0–0,2s`) | Xuất prompt nhân-quả cho `Seedance 2.5 Flash 720p` | **`TIER2_PROMPT_READY_AWAITING_DREAM`** | `6,0s` | Chưa có cửa sổ Vita Dream mở sẵn lúc 02:00 AM |
| **`CASE07_B1_LIQUID`** | Tier 2 | `L2_CAUSAL_PHYSICS_FAIL` (mực nước chững `2,9–4,9s`, đá đứng im) | Xuất prompt bảo toàn thể tích cho `Seedance 2.5 Flash 720p` | **`TIER2_PROMPT_READY_AWAITING_DREAM`** | `11,5s` | Chưa có cửa sổ Vita Dream mở sẵn lúc 02:00 AM |

### 1.3. Phát hiện "ăn tiền" nhất của Day 4

> **Thay end-card hậu kỳ (`Tier 1`) có thể qua mặt `L0/L1` (`PASS_AUTO_REPAIRED`), nhưng KHÔNG xóa được lỗi đã nướng cứng vào `0,0–3,38s` của B-roll gốc.** Chính **Independent Post-Repair 8-FPS Critic** đã chặn được sự tự lừa dối này (`L2_TRANSITION_OVERLAP`, `L2_LOGO_INTEGRITY`, `L2_COPY_TEXT_LEGIBILITY`). Kết luận kiến trúc: **B-roll phải sinh sạch tách rời (không logo, không chữ) ngay từ đầu → sau đó mới chạy Tier 1 Sandbox tự sửa.**

---

## Phần 2 — Hướng dẫn test nhanh cho bạn (~3–5 phút)

### 2.1. Chấm mù 4 cặp A/B (bắt buộc để có bằng chứng người thật)

Chạy lệnh sau trong Terminal:

```bash
python3 -m http.server 8767 --bind 127.0.0.1 --directory "/Users/chris/Desktop/documents/uni/ai thuc chien/00 onboard/challenge 4"
```

Mở trình duyệt vào: **`http://127.0.0.1:8767/outputs/ab_test_sheet.html`**

1. **Bật loa** và xem lần lượt 4 cặp (`PAIR-01..PAIR-04`, đã xáo trái/phải ngẫu nhiên & xóa metadata; file khóa nằm riêng ở `outputs/ab_key_private.json`).
2. Bấm **`▶ Phát cả 2`** để so sánh trực tiếp nhịp âm thanh & chuyển cảnh; bật thử **`Safe-Zone HUD`** để soi vùng nút TikTok / YouTube / Meta.
3. Với mỗi cặp, chọn **`Clip A tốt hơn` / `Clip B tốt hơn` / `Hòa`**, tích các yếu tố quyết định và ghi chú ngắn nếu thấy đoạn nào bị gượng hoặc sót lỗi cũ.
4. Bấm **`Tải JSON kết quả`** → lưu vào **`challenge 4/outputs/human_ab_labels.json`**, rồi nhắn mình mở khóa đối chiếu!

### 2.2. (Tùy chọn) Chạy nốt 2 video sửa vật lý Tier 2 trên Vita Dream (~3–5 phút)

Hiện chưa mở sẵn cửa sổ Vita Dream riêng trên Brave nên 2 prompt sửa vật lý đã được lưu sẵn:
- **`CASE06_M5_PHYSICS` (`16:9` Pour-Over):** `runs/CASE06_M5_PHYSICS/tier2_repair_prompt.json`
- **`CASE07_B1_LIQUID` (`9:16` Cold Brew):** `runs/CASE07_B1_LIQUID/tier2_repair_prompt.json`

Cách chạy nhanh nếu bạn muốn đóng kín luôn vòng lặp Tier 2:
1. Mở Vita Dream → brand **Vita Roast** → chọn model **`Seedance 2.5 Flash` @ `720p`, `5s`**, **KHÔNG** đính kèm logo (thuần B-roll sạch).
2. Dán trường `"targeted_prompt"` trong từng file JSON trên để render (`~3.950 cr`/clip).
3. Tải 2 file MP4 về `challenge 4/runs/CASE06_M5_PHYSICS/regen_raw.mp4` và `challenge 4/runs/CASE07_B1_LIQUID/regen_raw.mp4`.
4. Nhắn mình (hoặc chạy `run_pipeline.py --tier2-regen-clip ...`) — pipeline sẽ tự động ghép end-card chuẩn + `loudnorm -16 LUFS` (`Tier 1`) rồi gọi **Independent 8-FPS Critic** chấm xem lỗi vật lý có hết thật không!

---

## Phần 3 — Nên để ý những gì khi test (Checklist cụ thể)

| Hạng mục | Cần nghe / nhìn kỹ điều gì? |
|---|---|
| **Âm lượng & chất nhạc (`CASE01`, `CASE02`, `CASE04`)** | Bản sửa `-16 LUFS` có rõ và cân bằng hơn không? Ở **`CASE04`**, bản nhạc điện piano `Fmaj7–Dm7–Gm7–C9` tự tổng hợp nghe có tự nhiên cho quảng cáo cà phê không, hay còn hơi "điện tử/synth"? Ở **`CASE01`** phút `4,0s–4,2s` có nghe tiếng gõ nhẹ lạ không? |
| **Điểm chuyển cảnh `3,25s–3,85s` (`CASE01`, `CASE02`, `CASE03B`)** | Crossfade `0,30s` sang nền kem `#FAF5EC` có bị **chồng logo/chữ quá rối** không? Nếu khó chịu, nên rút sang `cut` gọn hoặc `dip-to-cream` nhanh (`0,15s`) thay vì `xfade`. |
| **Lỗi cũ còn sót ở `0,0s–3,38s`** | Trên **`CASE01`** (logo xanh chữ viết tay góc trái), **`CASE02`** (badge giả + chữ trên túi + `VITA ROAST` đáy), **`CASE03B`** (banner xanh `ORDER NOW!`): mắt bạn thấy khó chịu tới mức nào so với bản chưa sửa? Bạn có đồng ý rằng *chỉ thay end-card là chưa đủ để Ship* không? |
| **Safe-Zone TikTok `9:16` (`CASE03`, `CASE03B`)** | Bật `Safe-Zone HUD` trên `ab_test_sheet.html` xem banner xanh ở `0..3,3s` có đè thẳng vùng nút/caption TikTok không, trong khi end-card `3,55..5,0s` đã sạch 100%. |
| **Vật lý dòng chảy (nếu bạn chạy `CASE06`, `CASE07`)** | **Soi kỹ `0,0s–1,1s` của `CASE06`**: bình thủy tinh dưới phễu V60 có **trống và khô hoàn toàn** trước khi ấm nghiêng rót không? **Soi `0,9s–4,2s` của `CASE07`**: mực cold brew có **dâng đều từ ~20% lên ~70%** và đá có nổi tự nhiên không? |

---

## Phần 4 — Khung đề xuất trang web nộp bài (1 trang Tiếng Việt)

Sau khi bạn chấm xong `ab_test_sheet.html` (và có/không chạy `CASE06`/`CASE07`), mình sẽ dựng **đúng 1 trang web Tiếng Việt** gọn sắc (~1,8 màn hình chính + Phụ lục mặc định đóng; **không** có toggle `EN/VI`, **không** có nút GitHub ở header):

1. **Màn hình 1 — Tóm tắt & Sơ đồ Pipeline tự sửa (`Detect → Route → Repair → Re-Verify → Escalate`):** 4 thẻ KPI (`κ: 0,00 → +0,44`, `FPR: 66,7% → 16,7%`, `4/4` Tier 1 qua `L0/L1` ở `0 cr`, `3/3` phát hiện lỗi sót từ Critic hậu kiểm) + sơ đồ luồng SVG 4 tầng (Tier 0 / Tier 1 / Tier 2 / Tier 3 + Monotonic Guard).
2. **Màn hình 2 — Demo Before vs After tương tác + Kết quả chấm mù của bạn:** Trình phát song song Before / After (có bật/tắt `Safe-Zone HUD` + nghe thử audio thật) cho các case đại diện (`CASE01` âm lượng + logo, `CASE04` câm → nhạc harmonic, `CASE03` leo thang trung thực, và `CASE06`/`CASE07` nếu chạy thêm).
3. **Phụ lục kỹ thuật (mặc định ĐÓNG):** bảng đối chiếu 3 chiều Critic 8 FPS, chi tiết 8 case + JSON trace, 2 prompt Tier 2 nhân-quả, và bài học kiến trúc *Decoupled B-roll-Only*.
