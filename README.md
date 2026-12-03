# SoonNote v9.0 — GitHub 업로드용

한국어·영어 등을 지원하는 SoonNote 정적 웹앱(PWA) 저장소입니다. 이 폴더의 내용물을 GitHub 저장소 최상위에 올리면 됩니다. **ZIP 파일 자체만 저장소에 올리지 말고, 압축을 푼 뒤 안의 파일과 폴더를 올려 주세요.**

## 파일 구성

- `index.html` — 앱 본체
- `sw.js` — 오프라인 캐시와 업데이트 처리
- `manifest.webmanifest`, `icons/` — 설치형 웹앱 정보와 아이콘
- `vendor/supabase.min.js` — 동기화 기능용 라이브러리
- `.well-known/assetlinks.json` — Android 앱 링크용 설정 자리
- `README_KO.md`, `README.txt` — 사용·배포 안내
- `TEST_LOG_KO.md` — 실제 실행한 검사와 아직 하지 않은 검사
- `V9_IMPLEMENTATION_PLAN_KO.md`, `V9_TARGETED_TESTS.js` — 개발 계획과 개발용 집중 검사
- `_headers`, `DEPLOYMENT_HEADERS.txt` — 헤더 설정 참고 자료
- `SHA256SUMS.txt` — 런타임 배포 파일 9개의 무결성 목록
- `.nojekyll` — GitHub Pages가 숨김 경로인 `.well-known/`을 그대로 게시하도록 하는 표시 파일

별도 컴파일 단계는 없습니다. 앱 파일의 상대 경로와 대소문자는 그대로 유지하세요.

## GitHub에 올리고 GitHub Pages로 게시하기

1. GitHub에서 새 저장소를 만듭니다.
2. 이 폴더 **안의 전체 내용**을 저장소 최상위에 올립니다. `.nojekyll`과 `.well-known/`도 포함해 주세요.
3. 저장소의 **Settings → Pages**에서 게시 방법을 브랜치로 선택하고, 기본 브랜치(보통 `main`)와 폴더 `/ (root)`를 지정합니다.
4. 게시된 HTTPS 주소를 열어 앱을 확인합니다. 설치형 웹앱으로 시험할 때는 먼저 테스트용 노트만 사용하세요.

GitHub Pages에는 `_headers` 파일의 규칙이 자동 적용되지 않습니다. `index.html` 안의 보안 정책은 적용되지만, `_headers`에 적힌 추가 HTTP 응답 헤더와 캐시 정책은 GitHub Pages에서 설정되지 않습니다. 특히 `frame-ancestors` 같은 응답 헤더까지 적용해야 한다면 Cloudflare Pages 등 헤더 설정을 지원하는 호스팅을 사용하세요.

## GitHub Pages용 조정 사항 및 제한

- 이 저장소 사본의 `manifest.webmanifest`는 `id`를 `./`로 설정했습니다. 저장소 이름이 주소 경로에 붙는 GitHub Pages에서도 설치 앱 식별자가 해당 경로를 따르도록 한 조정입니다. 원래 v9.0 작업본은 그대로 보존되어 있습니다.
- `.well-known/assetlinks.json`의 서명 지문은 아직 자리표시자입니다. 일반 웹앱 사용에는 필요하지 않지만, Android 앱 링크를 실제로 검증하려면 실제 앱 서명 SHA-256 지문으로 바꿔야 합니다. 저장소 경로형 GitHub Pages 주소만으로는 도메인 최상위의 `/.well-known/assetlinks.json` 요구를 충족하지 못할 수 있습니다.
- 동기화 기능은 사용자의 실제 Supabase 프로젝트와 테이블 설정이 있어야 검증할 수 있습니다.
- 현재 확인된 것은 집중 로직 검사 31개와 정적 검사입니다. 실제 브라우저 전체 사용 흐름, 물리 Android 기기, 운영 호스팅 헤더 및 실제 Supabase 동기화는 아직 검사하지 않았습니다. 따라서 이 자료는 GitHub에 올릴 수 있는 v9.0 웹앱 소스이지만, 모든 실환경에서 문제없음이 입증된 것은 아닙니다.
- Vault 분류별 개수는 기기 저장소에 암호화되지 않은 상태로 저장됩니다. 기존 Vault를 업데이트하는 경우 먼저 별도 백업을 권장합니다. 자세한 내용은 `README_KO.md`와 `TEST_LOG_KO.md`를 확인하세요.

## 무결성 확인

저장소 최상위에서 다음 명령을 실행하면 런타임 파일 9개의 체크섬을 확인할 수 있습니다.

```sh
sha256sum -c SHA256SUMS.txt
```
