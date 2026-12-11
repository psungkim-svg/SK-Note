# SoonNote v8.7.3

| | |
|---|---|
| 이전 | 710 KB (v8.6.4.19) |
| v8.7 원본 | 659 KB (`index.html`, 주석 그대로) |
| **v8.7.3 배포** | **521 KB** (`index.min.html`) · gzip 150 KB |

## v8.7.3에서 고친 것 (2차 지적 4가지)
1. **사진 간격** — 실제로 보는 '사진 세트' 화면 기준 35px → 68px
2. **폴더 위/아래 여백** — min-height 때문에 아래만 넓던 것 → 위 13px / 아래 13px 동일
3. **하위 폴더 복사본** — 부모 안에서만 보이고 바깥 목록에는 안 나옴
4. **복구 키** — 설정 → DATA(백업) 의 Restore 바로 아래로 이동, 상태 표시 + 발급

## 새 기능 (v8.7)
1. **Vault 복구 키** — 비밀번호 설정 시 `SOON-XXXX-XXXX` 1회 발급, 서버·기기 미저장
2. **Vault만 초기화** — 5회 실패 후 "잊으셨나요?" → Vault만 지우고 일반 노트 보존
3. **경로형 하위폴더** — `업무/회의`, 기존 백업 100% 호환

## 업로드
- `index.min.html` → 서버에 `index.html` 이름으로 올리면 됩니다 (원본을 올려도 동작)
- `sw.js`, `manifest.webmanifest`, `icons/`, `vendor/` 함께
- `_headers`는 Cloudflare/Netlify용. sha256은 `tools/build.py` 출력값으로 교체

## 확인
```bash
sha256sum -c SHA256SUMS.txt      # 16/16 OK
python3 tools/build.py           # 배포본 재생성 + CSP 재계산
```
