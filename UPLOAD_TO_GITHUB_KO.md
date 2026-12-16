# GitHub에 v8.8.15 올리는 방법

1. 휴대폰에 기존 백업이 있는지 확인해 주세요. Vault 초기화나 앱 데이터 삭제는 하지 마세요.
2. `SoonNote-v8.8.15-Vault-Folder-Drag.zip`의 압축을 풉니다.
3. 기존 SoonNote GitHub 저장소의 최상위 위치에 ZIP 안의 파일과 폴더를 올리고, 같은 이름의 파일은 교체합니다. `site` 같은 바깥 폴더를 한 겹 더 만들지 말고 ZIP 안의 구조를 유지합니다.
4. GitHub Pages 반영 후 앱을 인터넷에 연결한 채 완전히 닫았다가 다시 엽니다.
5. Vault 노트 화면에서 Vault Folder 옆 ⋮ 메뉴를 열어 바둑판·목록·제목+내용 보기와 정렬 옵션을 확인하고, 오른쪽 아래 + 버튼도 확인할 수 있습니다. 삭제가 저장된 뒤 표시되는 **Undo**를 10초 안에 누르면 되돌립니다. 휴지통에서 영구 삭제한 항목은 되돌릴 수 없습니다.

이번 업데이트는 SQL 실행이나 Vault 초기화가 필요하지 않습니다. 실제 휴대폰 터치 테스트는 아직 하지 않았습니다.

개발용 빌드는 아래 명령으로 생성합니다. `build.py`가 CSP 해시와 앱/서비스 워커 버전 불일치를 검사하고, 검사를 통과하지 못하면 빌드를 중단합니다.

```sh
python tools/build.py
python tools/patch_index.py
python tools/make_sums.py
```
