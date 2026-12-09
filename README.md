# 잠깐의 틈 · 영아 돌봄 길잡이

24개월 미만 영아를 양육하는 보호자가 서울 지역 돌봄서비스와 신청 창구를 찾도록 돕는 과제용 홈페이지입니다.

## 주요 기능

- 서울특별시와 25개 자치구 선택
- 지역별 아이돌봄 상담기관·육아종합지원센터 안내 및 공식 사이트 연결
- 월령·돌봄 장소·이용 시점별 기본 이용조건 비교
- 서비스별 신청 순서·준비물 체크리스트
- 모바일 화면 대응, 민트·살구·연보라 디자인과 삽화

실시간 잔여 정원·돌봄사 배정을 직접 제공하지 않습니다. 실제 이용과 예약은 공식 창구에서 확인합니다.
공식 제도 안내 확인일은 2026년 11월 25일이며, 디자인을 반영한 이 내보내기 파일의 작성일은 2026년 12월 9일입니다.

## GitHub Pages로 공개하기

1. GitHub에서 이름이 care-pause인 Public 저장소를 만듭니다. Add README를 켜면 파일을 올리기 쉽습니다.
2. 이 압축파일을 컴퓨터에서 풀고, index.html과 assets 폴더가 보이는 위치로 들어갑니다.
3. GitHub 저장소에서 Add file → Upload files를 선택합니다.
4. 압축파일 자체나 상위 폴더 대신, 풀어놓은 파일 전체와 assets 폴더를 업로드합니다. 초기 README가 있으면 이 README로 바꿔도 됩니다.
5. main 브랜치에 변경을 저장합니다(Commit changes).
6. Settings → Pages → Build and deployment에서 Source를 Deploy from a branch로 설정합니다.
7. Branch는 main, Folder는 /(root)로 선택하고 Save를 누릅니다.
8. 게시가 끝나면 같은 화면의 Visit site로 접속합니다. 공개 주소는 https://YOUR-ID.github.io/care-pause/ 형태입니다.

index.html은 저장소 최상위에 있어야 합니다. assets 폴더 안의 파일 구조도 그대로 유지합니다.
별도 프로그램 설치나 빌드 명령은 필요하지 않습니다. .nojekyll은 기본 정적 파일 배포를 위한 빈 파일입니다.
압축을 푼 index.html을 더블 클릭하는 방식은 모듈 스크립트의 브라우저 제한 때문에 정상 작동하지 않을 수 있으므로, 게시된 주소에서 확인합니다.

## 파일 구성

- index.html: 홈페이지
- styles.css, playful.css: 기본 및 디자인 스타일
- app.mjs: 화면 동작
- care-data.mjs: 서비스 기본 이용조건과 비교 로직
- seoul-data.mjs: 서울 자치구별 공식 기관 안내
- assets/: 삽화와 데이지 장식
- favicon.svg: 사이트 아이콘

## 이후 수정

GitHub의 main 브랜치에 파일을 수정해 저장하면 Pages가 다시 게시합니다.
ChatGPT에서 운영하던 기존 사이트와 이 GitHub Pages 사이트는 별도 사본입니다. 한쪽의 변경이 다른 쪽에 자동 반영되지는 않습니다.

## 안내 출처

제도·지역 정보의 공식 출처는 홈페이지 하단의 안내 출처와 각 서비스의 공식 링크에 있습니다.
프로젝트 제작: 김성빈 · 평안한 삶의 기초.
공공기관이 운영하는 사이트가 아닙니다.

## GitHub 공식 도움말

- https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository
