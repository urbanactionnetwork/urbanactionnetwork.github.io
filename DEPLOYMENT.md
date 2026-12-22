# 도시연대 첫 화면·공지 관리 운영 전환

이 변경은 기존 GitHub Pages 도메인과 소개·활동·후원 페이지를 유지하면서 첫 화면을 개편하고 공지 관리 서버를 연결합니다.

## 파일과 동작

- `apps/web/app/page.tsx`, `home-design/`: 승인한 현장 사진·녹색 계열의 첫 화면
- `components/route-header.tsx`: 첫 화면에서만 별도 헤더 사용. 기존 다른 페이지는 기존 헤더 유지
- `app/news/cms-config.ts`: 공개 공지 API 및 관리자 서버 주소
- `app/news/newsAPI.ts`: 기존 공지 목록 페이지도 운영 공지 API 사용
- `app/admin/page.tsx`: `/admin/` 접속 시 공지 관리 서버로 연결
- `public/homepage/assets/`: 실제 도시연대 활동 사진 및 기존 인스타그램 게시물 이미지
- `public/data/instagram-feed.json`: 현행 3개 게시물 데이터. 인스타그램 자동 갱신은 활성화하지 않음

기존 `news.json`은 초기 데이터·롤백 자료로 보존합니다. 관리자에서 새로 저장한 글은 저장 서버 DB에서 읽습니다. 이 데이터는 GitHub 소스 파일을 매번 바꾸지 않아도 업데이트됩니다.

## 운영 주소

- 홈페이지: https://www.dosi.or.kr/
- 공지 목록: https://www.dosi.or.kr/news/
- 관리 입구: https://www.dosi.or.kr/admin/
- 관리 서버: https://dosi-notice-admin-production.dosi-1247.chatgpt.site/admin
- 공개 공지 API: https://dosi-notice-admin-production.dosi-1247.chatgpt.site/api/news

관리 화면은 사이트 소유자의 ChatGPT 계정으로 로그인합니다. 권한 없는 사용자의 API 쓰기는 서버에서 차단합니다. 최초 사용 때 '기존 공지 가져오기'를 한 번 실행합니다. 초기 데이터 14개는 이 작업 전에도 공개 공지 API에서 조회할 수 있습니다.

## 배포 전 확인

원본 기본 브랜치의 최신 변경과 충돌 여부를 확인합니다. GitHub Actions의 기존 Deploy 워크플로를 통해 배포합니다. 도메인·DNS·소개·활동 페이지 경로는 바꾸지 않습니다.

- 첫 화면 렌더 및 모바일 메뉴
- 기존 소개·활동 페이지에서 첫 화면으로 돌아왔을 때 새 디자인 표시
- 공지 목록과 첫 화면에서 동일한 운영 API 조회
- `/admin/`에서 올바른 관리 서버 연결
- 관리자 임시저장/게시/휴지통 및 복원
- 인스타그램 3개 게시물 열기

## 롤백

이 변경 커밋을 되돌린 후 기존 Deploy 워크플로로 재배포합니다. 공지 DB는 별도 서버에 보존되며 되돌리기 배포가 공지 내용을 삭제하지 않습니다. 새 디자인 배포 후 관리자에서 작성한 글은 기존 `news.json`에 들어가지 않으므로, 장기간 기존 버전으로 되돌릴 때는 운영 API의 공개 공지 데이터를 내보내 `news.json`에 반영하거나 `newsAPI.ts`의 운영 API 연결은 유지해야 합니다.
