# 🗺️ 반할지도 (Banhalzido)
> **고객의 마음에 '반하고', 합리적인 '반값' 여행 지도를 제안하다.**
지역 여행 지원 서비스를 위한 감성적이고 직관적인 디지털 플랫폼, '반할지도'의 정적 웹 퍼블리싱 저장소입니다. 기획, UI/UX 디자인부터 부트스트랩 5 기반의 프론트엔드 마크업까지 1인 단독 작업으로 진행되었습니다.

<p align="center">
  <img src="./assets/images/logo.svg" alt="반할지도 로고" width="320px">
</p>

---

## 🎨 Brand Identity & Design Direction
'반할지도' 브랜드는 두 가지 핵심 의미를 담아 고객에게 다가갑니다.
1. **반하다** : 고객의 마음을 사로잡는 감성적인 여행
2. **반값 지도** : 합리적인 여행 가이드를 제안하는 직관적인 서비스

### 👁️ Design Direction
* **High-End Minimal & Clean**: 복잡한 장식을 배제하고, 시안 본연의 레이아웃 흐름과 여백을 살린 깔끔하고 고급스러운 미니멀리즘 추구
* **Emotional & Intuitive Visual**: 파스텔톤과 감성적인 무드의 고품질 이미지를 조화롭게 배치하여, 신뢰감과 합리적인 혜택(반값)이라는 메시지를 직관적으로 전달
* **Typography**: `Pretendard` 웹폰트를 적용하여 전 영역에서 높은 가독성과 정갈한 UI 완성도 확보

---

## 🛠️ Tech Stacks & Tech Spec
정적인 환경에서 최상의 퍼포먼스와 인터랙션을 구현하기 위해 부트스트랩 5와 핵심 플러그인을 조합하여 사용했습니다. 효율적인 유지보수를 위해 외부 플러그인(Vendors)과 커스텀 소스코드를 완전히 분리하여 설계했습니다.

<img src="https://img.shields.io/badge/html5-E34F26?style=for-the-badge&logo=html5&logoColor=white"> <img src="https://img.shields.io/badge/css3-1572B6?style=for-the-badge&logo=css3&logoColor=white"> <img src="https://img.shields.io/badge/bootstrap 5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white"> <img src="https://img.shields.io/badge/javascript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">

### ⚡ Key Features
* **Bootstrap 5 Grid System** : 미디어쿼리를 최소화하고 100% 반응형 레이아웃을 구현하기 위해 부트스트랩의 강력한 그리드(`.row`, `.col-*`) 시스템 적극 도입
* **Swiper (v11)** : 메인 페이지 내 '추천 반값 여행' 섹션의 반응형 슬라이더 및 인디케이터 구동
* **GSAP (GreenSock)** : 히어로 배너의 감성적인 텍스트 모션 및 스크롤에 반응하는 세련된 UI 시각 효과 연출
* **Static Page Web** : 서버 의존성이 없는 순수 정적(Static) 마크업 구조로 빠른 로딩 속도 확보

---

## 📂 Project Structure
외부 라이브러리 플러그인(`vendors/`)과 작업자가 직접 다루는 커스텀 소스코드 파일(`style.css`, `main.js`)을 명확히 분리하여 가독성을 높인 구조입니다.

```text
banhalzido/
├── index.html              # 메인 페이지 (시안 레이아웃 전체 구현)
├── pages/                  # 정적 서브 페이지 폴더
│   ├── travel-list.html    # 추천 반값 여행 리스트
│   ├── guide.html          # 대한민국 반값여행 신청 가이드
│   └── review.html         # '나도 가고 싶다' 여행 후기 커뮤니티
│
├── assets/                 # 정적 리소스 폴더
│   ├── css/
│   │   ├── font.css           # 프리텐다드(Pretendard) 폰트 페이스 설정
│   │   └── style.css          # ★ [커스텀] 메인 레이아웃 및 부트스트랩 오버라이딩 스타일
│   │
│   ├── js/
│   │   └── main.js            # ★ [커스텀] GSAP 모션 인터랙션 정의 & Swiper 슬라이더 초기화
│   │
│   ├── fonts/
│   │   └── Pretendard/        # 프리텐다드 경량화 웹폰트 파일 (.woff2 / .woff)
│   │
│   ├── images/
│   │   ├── logo.svg           # 브랜드 공식 SVG 로고 (README 노출용)
│   │   ├── common/            # 아이콘, GNB/푸터 등 공통 컴포넌트용 그래픽
│   │   ├── main/              # 메인 비주얼 배너 및 섹션별 카드 배경 이미지
│   │   └── sub/               # 서브 콘텐츠 전용 이미지
│   │
│   └── vendors/            # 📦 외부 라이브러리 및 플러그인 모음 (수정 금지)
│       ├── bootstrap/
│       │   ├── bootstrap.min.css
│       │   └── bootstrap.bundle.min.js
│       ├── gsap/
│       │   └── gsap.min.js
│       └── swiper/
│           ├── swiper-bundle.min.css
│           └── swiper-bundle.min.js
│
└── README.md               # 프로젝트 가이드라인 (현재 파일)

```

---

🚦 Current Status

⬜ 기획 및 와이어프레임 설계 완료


⬜ UI/UX 상세 디자인 및 그래픽 에셋(SVG 로고) 제작 완료

🟥 메인 페이지 퍼블리싱 진행 중 (Bootstrap 그리드 마크업 및 Swiper, GSAP 인터랙션 정밀 구현 단계)

⬜ 서브 페이지(여행 리스트, 신청 가이드, 후기) 순차 마크업 예정

⬜ 전체 크로스 브라우징 및 반응형 검수 예정


---

🔗 Links

Design Resource: Figma 상세 디자인 및 프로토타입 링크

Live Demo: GitHub Pages 배포 링크


---

📝 Git Convention

[Feat],새로운 기능 이나 페이지 마크업 추가

[Design],CSS 스타일 수정 및 UI 디자인 요소 변경

[Fix],"버그, 마크업 오류, CSS 깨짐 현상 수정"

[Refactor],코드 개선 (기능 변화 없이 구조만 정돈)

[Docs],README.md 등 문서 수정 및 추가

[Chore],"플러그인 라이브러리 추가, 폴더 구조 변경 등 기타 작업"



