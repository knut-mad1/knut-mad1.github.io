# M.A.D 홈페이지 (GitHub Pages)

국립한국교통대학교 자동차공학과 자작차 동아리 **M.A.D (Mobile Autonomous Driving)** 홈페이지입니다.
주소: https://knut-mad1.github.io

KNUT Racing 홈페이지 템플릿의 구성을 가져와 내용과 색을 MAD에 맞게 바꿨습니다.
상단 버튼으로 한국어와 영어를 바꿔 볼 수 있습니다.

---

## 1. 파일 구조

```text
knut-mad1.github.io/
├── index.html            # 홈페이지 본문 (한국어)
├── .nojekyll             # GitHub Pages가 파일을 그대로 쓰도록 하는 빈 파일 (지우지 않음)
├── css/styles.css        # 색, 글꼴, 배치
├── js/app.js             # 사진 넘기기, 스크롤 효과, 한국어/영어 전환
├── data/i18n-en.js       # 영어 번역표 (한국어 문장 → 영어)
└── assets/images/        # 로고, 사진
```

## 2. 처음 올리는 방법

1. GitHub에서 조직(Organization)을 만든다. 오른쪽 위 `+` → `New organization` → Free 요금제 → 이름 `knut-mad1`
2. 조직 안에서 새 저장소를 만든다. 저장소 이름은 반드시 `knut-mad1.github.io`, 공개(Public)로 둔다.
3. 저장소 화면의 `Add file` → `Upload files`에 이 폴더 **안의** 파일과 폴더를 모두 끌어다 놓고 `Commit changes`를 누른다.
   - 폴더째 올리면 주소가 `knut-mad1.github.io/폴더이름/`이 되므로, `index.html`이 저장소 맨 위에 오게 올린다.
   - `.nojekyll`처럼 점으로 시작하는 파일은 탐색기에서 안 보일 수 있다. 안 보이면 저장소에서 `Add file` → `Create new file`로 `.nojekyll`이라는 빈 파일을 만든다.
4. `Settings` → `Pages` → Source를 `Deploy from a branch`, Branch를 `main` / `/ (root)`로 두고 저장한다.
5. 1~2분 뒤 https://knut-mad1.github.io 에 접속해 확인한다. `Actions` 탭에서 배포 진행 상황을 볼 수 있다.

## 3. 내용 고치는 방법

### 글
- 한국어 글은 `index.html`에서 바로 고친다.
- 영어 글은 `data/i18n-en.js`에 있다. 왼쪽(키)이 `index.html`의 한국어 문장, 오른쪽이 영어다.
- **한국어 문장을 고치면 번역표의 키도 똑같이 고쳐야** 영어 화면에 반영된다. 키가 다르면 그 부분만 영어 화면에서도 한국어로 남는다.

### 사진
- 새 사진을 `assets/images/`에 올리고 `index.html`의 `./assets/images/파일이름.jpg`를 바꾼다.
- 긴 변 1600px 이하 JPG를 권장한다. 원본(수 MB~수십 MB)을 그대로 올리면 페이지가 느려진다.
- 팀원 사진을 넣을 때는 본인 동의를 받는다.

### 수상 경력 추가
- `index.html`의 수상 표(`id="awards"`)에 `<tr>` 한 줄을 복사해 맨 위에 붙이고 내용을 바꾼다.
- 맨 위 수치 띠의 수상 횟수(`13<small>회</small>`)도 함께 바꾸고, 번역표의 키(`13<small>회</small>`)도 맞춘다.

### 후원사 로고
- `id="sponsors"`의 `<div class="logo">회사명</div>`를 아래처럼 바꾼다.
  `<a class="logo" href="회사 홈페이지" target="_blank" rel="noopener"><img src="./assets/images/로고파일.png" alt="회사명"></a>`

### 언어
- 처음 들어왔을 때 언어: 주소 끝 `?lang=ko` 또는 `?lang=en` → 방문자가 마지막으로 고른 언어 → 브라우저 언어.
- 예: 영어로 바로 열리는 링크 `https://knut-mad1.github.io/?lang=en`

## 4. 참고
- 빌드 과정이나 서버가 필요 없는 정적 사이트다. 글꼴은 Google Fonts(Chakra Petch, Noto Sans KR)에서 불러온다.
- 2027 모집은 마감되어 지원서 버튼을 뺐다(이전 지원서 주소: https://m.site.naver.com/2l9b0). 다음 모집 때 `id="recruit"` 섹션 문구와 버튼, 히어로 버튼, 2027 활동 칸을 함께 바꾼다.

## 5. 검색 노출 (구글·네이버)
- `index.html`의 `<title>`, `description`, 구조화 데이터(`application/ld+json`)에 "KNUT MAD", "MAD", "M.A.D"를 넣어 두었다.
- `robots.txt`와 `sitemap.xml`은 검색 로봇에게 수집할 페이지를 알려 주는 파일이다. 내용을 크게 바꾸면 `sitemap.xml`의 `lastmod` 날짜를 고친다.
- 구글: [Google Search Console](https://search.google.com/search-console)에서 `URL 접두어`로 `https://knut-mad1.github.io/`를 등록한다. 소유 확인용 HTML 파일을 받아 저장소 맨 위에 올리고 확인 → `Sitemaps` 메뉴에 `sitemap.xml` 제출 → `URL 검사`에서 색인 생성 요청.
- 네이버: [네이버 서치어드바이저](https://searchadvisor.naver.com)에서 사이트를 등록하고 같은 방식으로 소유 확인 파일을 올린 뒤 사이트맵을 제출한다.
