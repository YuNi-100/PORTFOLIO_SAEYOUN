window.PORTFOLIO_PROJECTS = [
  {
    "id": "p3",
    "type": "team",
    "title": "PENTAGON · 스팀 게임 10년 변화",
    "tags": [
      "MBC 프로젝트 03",
      "데이터 검수",
      "AI 영상 공동 제작"
    ],
    "graphic": "p3",
    "art": "<strong>PENTAGON.</strong><small>STEAM · 2017—2026</small>",
    "desc": "게임 선택권을 경제적 접근성 중심으로 조사하고 AI 데이터 영상 제작을 진행.",
    "detail": "본인 담당: 가격·추가 과금·무과금 조건·구매 전 정보와 실제 이용 조건 수집·정제·검수, 영상 공동 제작. 분석·시각화·웹 개발은 팀의 별도 담당이며 최종 결과는 아직 진행 중. 팀 README의 2026-12-21 기준 로컬 구현 승인 기록 및 공개 승인 대기 상태를 별도로 표시합니다. 2026년은 부분 연도이며 현재 가격·리뷰 관측값의 과거 시계열 해석은 하지 않습니다.",
    "status": "팀 · 로컬 구현 기록 / 공개 승인 대기",
    "links": [
      [
        "GitHub develop",
        "https://github.com/pentagon-mbc-p3-2026/pentagon-project-03/tree/develop"
      ]
    ]
  },
  {
    "id": "p2",
    "type": "team",
    "title": "BTS TRIO · RAG Data Galaxy",
    "tags": [
      "MBC 프로젝트 02",
      "프론트엔드",
      "데이터 시각화"
    ],
    "graphic": "bts",
    "art": "<strong>BTS TRIO.</strong><small>RAG · DATA GALAXY</small>",
    "desc": "BTS 활동 데이터를 검색하고 근거를 확인하는 RAG 기반 서비스. 프론트엔드·시각화·화면설계·README 기여.",
    "detail": "본인 PR로 확인된 업무: 화면설계서/기능 정의서 통합, 모바일 메뉴 잘림 수정, ERA WINDOW 미니 플레이어·앨범 목록 정리, 탐사 레이더 클릭·검색 개선, 주요 성과 국가·기간 필터 및 근거 연결, 메인·리포트 UI와 최종 README. AI 엔진·자동 수집은 공동 시스템으로 구분.",
    "status": "팀 · 배포 기록",
    "links": [
      [
        "GitHub",
        "https://github.com/BTS-Trio/bts-trio"
      ]
    ],
    "cover": "assets/bts-home.jpg",
    "coverNote": "Cloud Run 홈 화면"
  },
  {
    "id": "p1",
    "type": "team",
    "title": "From Data to News · 서울시장 선거",
    "tags": [
      "MBC 프로젝트 01",
      "프론트엔드",
      "16분 모의방송"
    ],
    "graphic": "news",
    "art": "<strong>FROM DATA<br>TO NEWS.</strong><small>ELECTION REPLAY · NEWSROOM</small>",
    "desc": "2026 서울시장 모의 개표방송 및 데이터 기반 뉴스 제작 프로젝트.",
    "detail": "교육용 가상 개표방송이며 실제 당선·개표 결과가 아님. 개인 작업으로 확인된 후보·초상·방송 인트로 동기화, 화면 배경·배너·레이아웃, 큐시트와 편집을 구분했습니다. 팀 시스템은 개표 재생·기사 생성·검토 승인 흐름을 시연하며 현재 README 기준 통합본 PR #9이 main에 병합된 기록을 확인했습니다.",
    "status": "팀 · 교육용 시연",
    "links": [
      [
        "GitHub",
        "https://github.com/BTS-Trio/2026-Mayor-of-Seoul"
      ]
    ],
    "cover": "assets/election-dashboard.webp",
    "coverNote": "교육용 모의 개표 화면"
  },
  {
    "id": "studio",
    "type": "web",
    "title": "AI Video Studio V0.3",
    "tags": [
      "Python",
      "PySide6",
      "FFmpeg",
      "자동 자막",
      "타임라인"
    ],
    "graphic": "studio",
    "art": "<strong>AI VIDEO<br>STUDIO.</strong><small>AUTOMATIC CAPTIONS · TIMELINE</small>",
    "desc": "영상 편집의 반복 작업을 줄이는 Windows 기반 AI 자막·컷 편집 도구.",
    "detail": "한국어 다크 모드 편집 인터페이스부터 프로젝트 관리, 자동 자막·무음 컷, 타임라인, MP4 출력까지 단계별 개발. 실제 소스, V0.3 README 및 테스트 기록이 남아 있으며, 자막 인식 결과는 편집자가 최종 검토합니다.",
    "status": "개인 · 구현 기록",
    "links": [
      [
        "GitHub",
        "https://github.com/YuNi-100/AI-Video-Studio"
      ]
    ],
    "coverNote": "V0.3 실제 편집 화면",
    "cover": "assets/studio-v03-editor.png",
    "highlights": [
      "미디어 보관함, 프로젝트 전환 및 편집본 분리",
      "대사 검색·장면 태그·구간 재인식 후보 비교와 자막 수정",
      "컷 복사·붙여넣기, 재생 위치 및 출력 옵션 검증"
    ],
    "detailImages": [
      {
        "src": "assets/studio-subtitle-review.png",
        "caption": "V0.3 자막 재검토 기능 화면"
      }
    ]
  },
  {
    "id": "futsal",
    "type": "web",
    "title": "WGH 풋살 경기 관리 플랫폼",
    "subtitle": "풋살 매치 웹 프로젝트",
    "tags": [
      "FastAPI",
      "PostgreSQL",
      "Vercel",
      "AI 피드백"
    ],
    "graphic": "soccer",
    "art": "<div class=\"mock\"><b>⚽</b><div>WE GO HIGH<small>FUTSAL MATCH PROJECT</small></div></div>",
    "desc": "팀 경기·선수·일정·영상 기록과 AI 피드백을 한곳에서 연결하는 풋살 웹서비스.",
    "detail": "기획서, 화면 설계, 기능정의서, DB/ERD, FastAPI·PostgreSQL 구조, YouTube 영상 관리 및 Gemini 분석·기사 초안 기능, 테스트와 배포 기록을 GitHub에 정리했습니다. 실제 운영 데이터와 분석 성능은 서비스의 현재 접근 권한·검증 범위에 따릅니다.",
    "links": [
      [
        "GitHub",
        "https://github.com/YuNi-100/futsal_match"
      ]
    ],
    "status": "개인 · 배포 기록"
  },
  {
    "id": "production-ai",
    "type": "ai",
    "title": "AI 영상 프로덕션 플랫폼",
    "tags": [
      "영상 제작 자동화",
      "AI 에이전트",
      "협업·승인",
      "품질 검수",
      "서비스 기획"
    ],
    "graphic": "studio",
    "art": "<strong>AI PRODUCTION<br>STUDIO.</strong><small>WORKFLOW · REVIEW · APPROVAL</small>",
    "desc": "영상팀의 반복 작업과 협업 과정을 하나의 웹서비스로 연결하는 AI 프로덕션 에이전트 기획.",
    "detail": "2026년 12월 1일 영상협업프로덕션 프로젝트의 웹서비스 기획 기록을 기반으로 구성했습니다. 편집자를 대체하는 것이 아니라 제작 과정 전체의 자료 관리, 자동화, 검수 및 승인을 지원하는 방향입니다. React·FastAPI 등은 제안 구조이며, 실제 웹서비스 소스 및 실행 완료는 확인되지 않았습니다.",
    "status": "개인 · 서비스 기획 단계",
    "highlights": [
      "소스 관리 → AI 분석 → 편집 구성 → 후반 작업 → 품질 검수 → 담당자 승인 → 출력",
      "제작 프로젝트 및 미디어 라이브러리 관리, 재사용 가능한 워크플로우",
      "AI 제작 감독, 작업 이력 기록 및 실패 단계 재실행 기획"
    ],
    "links": []
  },
  {
    "id": "ae-ai-learning",
    "type": "ai",
    "title": "After Effects 전문가 AI 연구",
    "tags": [
      "After Effects",
      "Qwen2.5-3B",
      "LoRA",
      "Unsloth",
      "JSONL"
    ],
    "graphic": "studio",
    "art": "<strong>AFTER EFFECTS<br>AI LAB.</strong><small>DATASET · QLORA · RESEARCH</small>",
    "desc": "After Effects 전문 지식 기반 AI 모델을 만들기 위한 학습 데이터 및 설정 준비.",
    "detail": "After Effects 한국어 질의응답 100건의 JSONL 파일과 Qwen2.5-3B·LoRA/QLoRA 학습 설정 YAML, 사용 안내서를 확인했습니다. 8GB VRAM 환경을 고려해 학습 조건을 설계했으며 실제 모델 학습 성공 및 성능 향상은 검증되지 않았습니다.",
    "status": "개인 · 데이터셋·학습 설정 준비",
    "highlights": [
      "기본 기능, 키프레임·애니메이션, 이펙트·모션그래픽, 오류 해결, 렌더링 관련 학습 데이터",
      "JSONL 100건의 messages 구조 확인",
      "로컬 환경과 GPU 메모리를 고려한 학습 및 검증 계획"
    ],
    "links": []
  },
  {
    "id": "p3-video",
    "type": "video",
    "title": "PENTAGON · 사이버펑크 데이터 영상",
    "tags": [
      "MBC 프로젝트 03",
      "Dreamina",
      "Premiere Pro",
      "AI 영상",
      "데이터 시각화 합성"
    ],
    "status": "팀 · 제작 중",
    "graphic": "p3",
    "desc": "게임 선택권을 도시 전광판·키오스크·보행자 시점으로 시각화하는 AI 데이터 뉴스 영상.",
    "detail": "영상은 팀원과 공동 제작. 컷 연출·카메라 연결·프롬프트·전광판 수치 보정 및 S05 키오스크 이미지 시안을 진행. 완성·최종 기사 수치 일치 여부는 최종 검수 단계에서 확인.",
    "links": [],
    "cover": "assets/pentagon-film-frame.png",
    "coverNote": "실제 AI 영상 작업 장면"
  },
  {
    "id": "yuni-illustration-fight",
    "type": "video",
    "title": "일러스트 느낌 격투 영상 (연습용)",
    "channel": "YuNi",
    "tags": [
      "YuNi",
      "일러스트풍",
      "격투",
      "영상 연습"
    ],
    "status": "개인 · 영상 제작 연습",
    "graphic": "video",
    "desc": "일러스트풍 격투 장면을 제작한 6초 분량의 영상 연습 결과물.",
    "detail": "YuNi 채널 공개 연습 영상. 제작 도구와 세부 제작 과정은 확인 전으로 별도 기재하지 않았습니다.",
    "cover": "https://img.youtube.com/vi/LbKvLpr2gOg/hqdefault.jpg",
    "videos": [
      {
        "id": "LbKvLpr2gOg",
        "title": "일러스트 느낌 격투 영상 (연습용)",
        "duration": "0:06"
      }
    ]
  },
  {
    "id": "yuni-character",
    "type": "video",
    "title": "캐릭터 생성",
    "channel": "YuNi",
    "tags": [
      "YuNi",
      "캐릭터",
      "영상 연습"
    ],
    "status": "개인 · 영상 제작 연습",
    "graphic": "video",
    "desc": "캐릭터 생성을 주제로 공개한 6초 분량의 연습 영상.",
    "detail": "YuNi 채널 공개 연습 영상. 제작 도구와 세부 제작 과정은 확인 전으로 별도 기재하지 않았습니다.",
    "cover": "https://img.youtube.com/vi/EYI2Lk5bv7s/hqdefault.jpg",
    "videos": [
      {
        "id": "EYI2Lk5bv7s",
        "title": "캐릭터 생성",
        "duration": "0:06"
      }
    ]
  },
  {
    "id": "yuni-fight-short",
    "type": "video",
    "title": "중국풍 여자, 남자 격투 영상 (연습용)",
    "channel": "YuNi",
    "tags": [
      "YuNi",
      "중국풍",
      "격투",
      "Shorts",
      "세로 영상"
    ],
    "status": "개인 · 영상 제작 연습",
    "graphic": "video",
    "desc": "중국풍 캐릭터의 격투 장면을 담은 세로형 쇼츠 연습 영상.",
    "detail": "YuNi 채널 공개 연습 영상. 제작 도구와 세부 제작 과정은 확인 전으로 별도 기재하지 않았습니다.",
    "cover": "https://img.youtube.com/vi/gGZPulpb-s8/hqdefault.jpg",
    "videos": [
      {
        "id": "gGZPulpb-s8",
        "title": "중국풍 여자, 남자 격투 영상 (연습용)",
        "portrait": true,
        "format": "shorts"
      }
    ]
  },
  {
    "id": "p1-broadcast-video",
    "type": "video",
    "title": "서울시장 모의개표방송 영상 편집",
    "tags": [
      "MBC 프로젝트 01",
      "방송 큐시트",
      "Premiere Pro",
      "모의개표"
    ],
    "status": "팀 · 영상 제작 기록",
    "graphic": "news",
    "cover": "assets/election-dashboard.webp",
    "coverNote": "모의개표 시스템 화면",
    "desc": "16분 모의 개표방송을 위한 화면 구성과 큐시트·오프닝·편집 작업.",
    "detail": "교육용 가상 개표방송입니다. 개인 영상 작업과 팀 시스템은 구분합니다. 최종 프로그램 전체 재생/방영은 확인되지 않았으며, 큐시트와 편집 프로젝트 파일이 제작 근거입니다.",
    "links": []
  },
  {
    "id": "carrier",
    "type": "video",
    "title": "캐리어는 알고 있다",
    "tags": [
      "AI 시네마틱",
      "숏폼",
      "스토리텔링"
    ],
    "graphic": "expo",
    "art": "<strong>기억 끝에서,<br>다시 출발.</strong><small>AI CINEMATIC SHORT</small>",
    "desc": "여행과 기억을 담은 AI 시네마틱 스토리의 기획·영상 작업.",
    "detail": "시나리오·스토리보드와 생성형 영상 제작 과정을 정리한 개인 작업입니다.",
    "status": "개인 · AI 영상 제작 기록",
    "links": []
  },
  {
    "id": "tear",
    "type": "video",
    "title": "BTS — TEAR 타이포그래피",
    "tags": [
      "After Effects",
      "타이포그래피",
      "00:46"
    ],
    "graphic": "bts",
    "art": "<strong>TEAR.</strong><small>KINETIC TYPOGRAPHY</small>",
    "desc": "가사의 감정과 리듬을 글자의 크기·방향·움직임으로 표현.",
    "detail": "BTS TEAR의 가사 해석을 바탕으로 설계한 타이포그래피 작업입니다. After Effects와 Illustrator를 사용했습니다. 이후 복구본과 장면 추출 이미지, 시간표를 활용해 장면별 타이밍 및 타이포그래피 구성도 다시 검토했습니다.",
    "links": [],
    "cover": "https://img.youtube.com/vi/tjyVoBI23D4/hqdefault.jpg",
    "status": "개인 · 기존 작업물",
    "videos": [
      {
        "id": "tjyVoBI23D4",
        "title": "BTS — TEAR 타이포그래피"
      }
    ],
    "highlights": [
      "원본 장면의 움직임·색감·타이밍 분석",
      "복구본과 프레임 자료를 활용한 연습 구간 검토"
    ],
    "detailImages": [
      {
        "src": "assets/tear-scene-study.jpg",
        "caption": "복구 영상 장면 분석 모음"
      }
    ]
  },
  {
    "id": "expo",
    "type": "video",
    "title": "부산엑스포 유치기원 영상",
    "tags": [
      "After Effects",
      "Illustrator",
      "2023"
    ],
    "graphic": "expo",
    "art": "<strong>EXPO, EXPLAINED.</strong><small>MOTION GRAPHIC · 01:38</small>",
    "desc": "일상적인 대화에서 출발해 엑스포의 의미를 전달한 모션그래픽.",
    "detail": "엑스포라는 개념을 자연스럽게 이해할 수 있도록 대화 형식으로 기획했습니다. 기존 포트폴리오에 담긴 2023년 작업입니다.",
    "links": [],
    "cover": "https://img.youtube.com/vi/N34C3-Y12yY/hqdefault.jpg",
    "status": "개인 · 기존 작업물",
    "videos": [
      {
        "id": "N34C3-Y12yY",
        "title": "부산엑스포 유치기원 영상"
      }
    ]
  },
  {
    "id": "mv",
    "type": "video",
    "title": "사랑하게 될 거야 — 팬 MV",
    "tags": [
      "Premiere Pro",
      "After Effects",
      "팬 편집"
    ],
    "image": "https://img.youtube.com/vi/IMEsm5bpJQA/hqdefault.jpg",
    "desc": "서로 다른 드라마의 장면을 하나의 이야기로 재구성한 영상 편집.",
    "detail": "기존 드라마 소스를 활용한 팬 편집 작품입니다. 장면 선정과 컷 편집, 서사 재구성을 중심으로 제작했으며 원본 촬영 작품과 구분해 소개합니다.",
    "links": [],
    "cover": "https://img.youtube.com/vi/IMEsm5bpJQA/hqdefault.jpg",
    "status": "개인 · 팬 편집",
    "videos": [
      {
        "id": "IMEsm5bpJQA",
        "title": "사랑하게 될 거야 — 팬 MV"
      }
    ]
  },
  {
    "id": "shorts",
    "type": "video",
    "title": "공연 영상 Shorts 편집",
    "tags": [
      "세로 영상",
      "레이아웃",
      "공연 편집"
    ],
    "image": "https://img.youtube.com/vi/wZJ84NgW-Bo/hqdefault.jpg",
    "desc": "공연 영상에 세로 프레임과 곡 정보를 더한 짧은 편집 작업.",
    "detail": "JAYPARK 몸매, TREASURE 직진 공연 소스를 활용한 세로 영상 작업입니다. 원본 영상 위에 그래픽 프레임과 곡 정보를 배치했습니다.",
    "links": [],
    "cover": "https://img.youtube.com/vi/wZJ84NgW-Bo/hqdefault.jpg",
    "status": "개인 · 팬 편집",
    "videos": [
      {
        "id": "wZJ84NgW-Bo",
        "title": "JAYPARK 몸매",
        "portrait": true
      },
      {
        "id": "0BuACdde65g",
        "title": "TREASURE 직진",
        "portrait": true
      }
    ]
  },
  {
    "id": "lol",
    "type": "ai",
    "title": "아시안게임 롤 소개 오프닝",
    "tags": [
      "AI 활용",
      "스토리보드",
      "영상 기획",
      "YuNi"
    ],
    "graphic": "lol",
    "art": "<strong>LEAGUE<br>OF STORIES.</strong><small>ASIAN GAMES · OPENING</small>",
    "desc": "게임과 스포츠를 소개하는 오프닝 영상의 기획과 장면 설계.",
    "detail": "메인 기획서부터 레퍼런스·무드보드, 장면별 상세 기획, 사운드·편집·AI 활용과 회고로 구성한 프로젝트입니다.",
    "links": [],
    "status": "개인 · 기존 작업물",
    "cover": "https://img.youtube.com/vi/TQF9ugXkigg/hqdefault.jpg",
    "videos": [
      {
        "id": "TQF9ugXkigg",
        "title": "아시안게임 롤 (실습용)",
        "duration": "1:01"
      }
    ],
    "channel": "YuNi"
  },
  {
    "id": "bts",
    "type": "ai",
    "title": "BTS × GRAMMY",
    "tags": [
      "AI Visual Story",
      "콘텐츠 기획",
      "YuNi"
    ],
    "graphic": "bts",
    "art": "<strong>BTS ×<br>GRAMMY.</strong><small>AI VISUAL STORY</small>",
    "desc": "AI를 활용한 비주얼 스토리 기획과 장면별 구성.",
    "detail": "메인 기획, 장면별 상세 기획, 최종 결과물과 회고를 정리한 AI Visual Story 프로젝트입니다.",
    "links": [],
    "status": "개인 · 기존 작업물",
    "cover": "https://img.youtube.com/vi/kkLh9n92Csg/hqdefault.jpg",
    "videos": [
      {
        "id": "kkLh9n92Csg",
        "title": "Ai 활용제작 1분 뉴스 (실습용)",
        "duration": "1:32"
      }
    ],
    "channel": "YuNi"
  },
  {
    "id": "wgh-ai-video",
    "type": "ai",
    "title": "WGH AI 영상 분석 · 하이라이트 UI",
    "tags": [
      "FastAPI",
      "Gemini",
      "YouTube",
      "영상 피드백"
    ],
    "status": "개인 · 개발 기록",
    "graphic": "studio",
    "desc": "전체 경기 영상·AI 하이라이트·분석 결과를 구분하고 관리자 요청에 따른 AI 피드백 흐름을 구성.",
    "detail": "실제 저장된 영상 페이지와 백엔드에 전체 경기 YouTube, 하이라이트 탭, 분석 목록 및 Gemini 피드백 구조가 확인됩니다. 초기 UI의 하이라이트와 분석 목록은 비어 있었으므로 완성 분석 결과가 제공된다고 주장하지 않습니다.",
    "links": [
      [
        "서비스 저장소",
        "https://github.com/YuNi-100/futsal_match"
      ]
    ]
  },
  {
    "id": "wgh-video-archive",
    "type": "video",
    "title": "WGH 풋살 경기 영상 기록",
    "tags": [
      "경기 촬영",
      "영상 기록",
      "YouTube",
      "콘텐츠 관리"
    ],
    "status": "개인 · 영상 기록",
    "graphic": "soccer",
    "desc": "직접 촬영한 팀 경기 영상의 업로드·분류·웹 공유와 경기 정보 연결.",
    "detail": "풋살 영상의 보관과 공유 불편을 해결하기 위한 활동 기록입니다. 팀원 초상과 개인·팀 기록, 영상 채널 링크는 공개본에 포함하지 않았습니다.",
    "links": []
  },
  {
    "id": "wghqa",
    "type": "web",
    "title": "위고하이 풋살 데이터 Q&A",
    "tags": [
      "데이터 분석",
      "챗봇",
      "Supabase"
    ],
    "graphic": "soccer",
    "art": "<strong>WGH Q&A.</strong><small>FUTSAL · EVIDENCE-BASED DATA</small>",
    "desc": "경기·선수·일정·영상 기록에서 근거와 집계 단위를 확인하는 풋살 챗봇.",
    "detail": "운영 DB 읽기 전용 조회, 조건 분석과 차트, 집계 원본 확인, 근거 ID 대조 실습을 포함. 실제 데이터는 갱신에 따라 달라짐.",
    "status": "개인 · 배포",
    "links": [
      [
        "GitHub",
        "https://github.com/YuNi-100/wgh-futsal-qa"
      ]
    ]
  },
  {
    "id": "mochive",
    "type": "web",
    "title": "Mochive · 작은 취향의 아카이브",
    "tags": [
      "FastAPI",
      "컬렉션",
      "상품 조사"
    ],
    "graphic": "mochive",
    "art": "<strong>MOCHIVE.</strong><small>COLLECT · RECORD · EXPLORE</small>",
    "desc": "블라인드박스 인형 탐색과 개인 컬렉션 기록을 위한 연구 프로젝트.",
    "detail": "17개 연구 상품, 로컬 서버 및 브라우저 저장 방식의 배포판을 포함. 실거래 시세 검증 및 외부 AI 검색은 미연결.",
    "status": "개인 · 비공개 배포",
    "links": [
      [
        "GitHub",
        "https://github.com/YuNi-100/doll-project"
      ]
    ]
  },
  {
    "id": "apartment",
    "type": "data",
    "title": "서울 아파트 실거래 분석",
    "tags": [
      "Power BI",
      "Colab",
      "공공데이터"
    ],
    "graphic": "bus",
    "art": "<strong>SEOUL<br>HOUSING.</strong><small>2025 · DATA VISUALIZATION</small>",
    "desc": "2025년 서울 아파트 매매 실거래의 가격 분포, 월별·자치구별 5억 원 이하 거래를 분석.",
    "detail": "6차 과제. 분석 노트북, CSV, 기사 그래프 3종, Power BI 보고서와 필터 비교를 저장소에 정리. 출처와 집계 기준을 README에 명시.",
    "status": "수업 · 분석 결과물",
    "links": [
      [
        "GitHub",
        "https://github.com/YuNi-100/data-visualization"
      ]
    ]
  },
  {
    "id": "olist-dashboard",
    "type": "data",
    "title": "Olist 데이터 분석 대시보드",
    "tags": [
      "Streamlit",
      "Colab",
      "RAG"
    ],
    "graphic": "studio",
    "art": "<strong>OLIST<br>DASHBOARD.</strong><small>ANALYSIS · PREDICTION · Q&A</small>",
    "desc": "브라질 이커머스 주문·상품·리뷰·판매자 분석, 모델 및 근거 기반 Q&A 실습.",
    "detail": "수업 프로젝트. 대시보드 코드와 실행 안내는 GitHub에 정리되어 있으며 전체 실행에는 별도 원본 데이터·모델과 Q&A API 설정이 필요.",
    "status": "수업 · 구현 기록",
    "links": [
      [
        "GitHub",
        "https://github.com/YuNi-100/olist-dashboard"
      ]
    ]
  },
  {
    "id": "olist-viz",
    "type": "data",
    "title": "Olist 주문 데이터 시각화",
    "tags": [
      "Python",
      "Pandas",
      "데이터 시각화"
    ],
    "graphic": "expo",
    "art": "<strong>OLIST<br>INSIGHTS.</strong><small>ORDERS · REVIEWS · DELIVERY</small>",
    "desc": "월별 주문 추이, 배송 지연과 저평점의 관계, 주문 금액 분포를 분석.",
    "detail": "수업 실습. 중복·결측치 점검과 집계 기준을 문서화하고 분석 결과 그래프 3종을 저장. 관찰된 관계와 인과관계를 구분.",
    "status": "수업 · 분석 결과물",
    "links": [
      [
        "GitHub",
        "https://github.com/YuNi-100/olist-visualization-practice"
      ]
    ]
  },
  {
    "id": "fact-python",
    "type": "data",
    "title": "AI-Powered Python 자동 팩트체킹",
    "tags": [
      "Python",
      "RAG",
      "팩트체크"
    ],
    "graphic": "news",
    "art": "<strong>FACT<br>CHECK.</strong><small>MUSIC DATA · OLIST Q&A</small>",
    "desc": "음악 데이터에서 사실을 추출하고 RAG 답변과 사실표 근거를 대조.",
    "detail": "5차 과제. Billboard·Spotify 자료의 행·열, 결측값 및 평균 지표 검사와 Olist 챗봇의 답변 검증.",
    "status": "수업 · 분석 결과물",
    "links": [
      [
        "GitHub",
        "https://github.com/YuNi-100/AI-Powered_Python"
      ]
    ]
  },
  {
    "id": "bigdata",
    "type": "data",
    "title": "데이터 저널리즘 코딩 실습",
    "tags": [
      "Python",
      "Jupyter",
      "시각화"
    ],
    "graphic": "bus",
    "art": "<strong>BIG DATA<br>LABS.</strong><small>PYTHON · NOTEBOOKS</small>",
    "desc": "수업 원본을 바탕으로 데이터 분석 환경, 시각화 기초 및 차트 문법을 학습.",
    "detail": "실습 결과가 아닌 학습 코드·환경 재현 기록도 포함. 수업 원본과 개인 실습 범위를 구분.",
    "status": "수업 · 학습 기록",
    "links": [
      [
        "GitHub",
        "https://github.com/YuNi-100/BigData_journal"
      ]
    ]
  },
  {
    "id": "economy",
    "type": "journal",
    "title": "경제통계 방송기사 실습",
    "tags": [
      "경제통계",
      "기사 작성",
      "해설·리포트"
    ],
    "graphic": "news",
    "art": "<strong>ECONOMY<br>IN NEWS.</strong><small>RATES · FX · GDP</small>",
    "desc": "금리·환율·GDP·경제심리지수·지니계수 관련 기사/데이터 시각화 및 방송 구성 실습.",
    "detail": "실습 정리 파일로 단신·해설·리포트와 그래프 구성 작업을 확인. 추가 수치는 원출처와 검증 상태를 확인해야 함.",
    "status": "수업 · 실습 기록",
    "links": []
  },
  {
    "id": "youth",
    "type": "journal",
    "title": "청년고용률 기사 비교",
    "tags": [
      "기사 비교",
      "근거 확인",
      "표 정리"
    ],
    "graphic": "news",
    "art": "<strong>ONE DATA,<br>TWO STORIES.</strong><small>NEWS COMPARISON</small>",
    "desc": "청년고용률을 다룬 기사 2개의 구성과 핵심 내용을 비교한 실습.",
    "detail": "뉴시스·뉴스핌 기사 비교표와 요약 결과를 저장한 수업 작업.",
    "status": "수업 · 비교표",
    "links": []
  },
  {
    "id": "newsfact",
    "type": "journal",
    "title": "가상뉴스 팩트체크",
    "tags": [
      "검증표",
      "사실·의견 구분",
      "저널리즘"
    ],
    "graphic": "news",
    "art": "<strong>VERIFY<br>THE CLAIM.</strong><small>FACT-CHECK PRACTICE</small>",
    "desc": "주장 유형·근거·판정 및 확인 한계를 정리한 가상뉴스 검증 실습.",
    "detail": "가상 사례는 실제 보도 사실과 구분하며, 구체 근거가 없는 추측과 의견은 유보하는 기준을 적용.",
    "status": "수업 · 검증표",
    "links": []
  },
  {
    "id": "trip",
    "type": "ai",
    "title": "여행의 온도 · 예능 기획",
    "tags": [
      "MECE",
      "세그멘테이션",
      "타깃 분석"
    ],
    "graphic": "mochive",
    "art": "<strong>여행의<br>온도.</strong><small>CONTENT STRATEGY · MBTI</small>",
    "desc": "여행 관심과 MBTI 관심을 바탕으로 예능 핵심 시청자·틈새 수요를 설계.",
    "detail": "수업 기획 실습. 세그멘테이션, 포지셔닝, 시청자 참여 전략과 미래 방향을 시안으로 정리했으며 실제 프로그램 제작·방영은 아님.",
    "status": "수업 · 기획 시안",
    "links": []
  },
  {
    "id": "explore",
    "type": "web",
    "title": "CSV 기반 Explore Gallery",
    "tags": [
      "HTML",
      "JavaScript",
      "UX"
    ],
    "graphic": "studio",
    "art": "<strong>EXPLORE<br>GALLERY.</strong><small>SEARCH · FILTER · COLLECTION</small>",
    "desc": "CSV 이미지와 영상 목록을 검색·필터·정렬하는 독립형 갤러리.",
    "detail": "Masonry 레이아웃, 상세 보기, 프롬프트 복사와 브라우저 좋아요 저장을 제공하는 개인 실습.",
    "status": "개인 · 구현 기록",
    "links": [
      [
        "GitHub",
        "https://github.com/YuNi-100/my-explore"
      ]
    ]
  },
  {
    "id": "portfolio-old",
    "type": "web",
    "title": "기존 과제물 웹 포트폴리오",
    "tags": [
      "HTML",
      "CSS",
      "Vercel"
    ],
    "graphic": "expo",
    "art": "<strong>MY<br>PORTFOLIO.</strong><small>EARLY WEB PROJECT</small>",
    "desc": "자기소개, API·SQL 과제, AI 영상 기획 결과물 등을 연결한 첫 웹 포트폴리오.",
    "detail": "2026년 10월 배포 기록이 확인된 이전 사이트. 현재 운영 결과는 별도 접속 확인 필요.",
    "status": "개인 · 배포 기록",
    "links": [
      [
        "GitHub",
        "https://github.com/YuNi-100/WebPage"
      ]
    ]
  },
  {
    "id": "portfolio-current",
    "type": "web",
    "title": "SEYUN. · 포트폴리오 홈 디자인",
    "tags": [
      "UI/UX",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "graphic": "mochive",
    "art": "<strong>SEYUN.</strong><small>PORTFOLIO DESIGN · VIDEO AI WEB</small>",
    "desc": "밝은 민트·소프트 블루 톤으로 설계한 채용용 개인 포트폴리오.",
    "detail": "2026년 10월 디자인 시안과 실제 저장소를 대조해 민트·라벤더의 밝은 레이아웃을 다시 구현. 작업 기록과 기존 시안 비교 가능.",
    "status": "개인 · 업데이트",
    "links": [
      [
        "원본 GitHub",
        "https://github.com/YuNi-100/PORTFOLIO_SAEYOUN"
      ]
    ]
  },
  {
    "id": "web-practice",
    "type": "web",
    "title": "웹 개발 · API 기초 학습 자료",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript",
      "API"
    ],
    "graphic": "bus",
    "art": "<strong>WEB<br>FOUNDATIONS.</strong><small>LEARNING REPOSITORIES</small>",
    "desc": "개인 GitHub에 보관된 웹·API와 프로젝트 실습 저장소 모음.",
    "detail": "저장소 존재만 확인된 항목은 완성 서비스로 주장하지 않으며, 세부 과제와 실행 결과는 각 저장소에서 확인.",
    "status": "학습 · 저장소 기록",
    "links": [
      [
        "Html_Css_Java",
        "https://github.com/YuNi-100/Html_Css_Java"
      ],
      [
        "API-test",
        "https://github.com/YuNi-100/API-test"
      ]
    ]
  },
  {
    "id": "wgh-club",
    "type": "web",
    "title": "WGH 클럽 홈페이지 · 경기센터",
    "tags": [
      "클럽 홈페이지",
      "검색·필터",
      "일정",
      "데모"
    ],
    "status": "개인 · 프로토타입",
    "graphic": "soccer",
    "desc": "경기 결과·일정·선수·득점·영상·하이라이트를 연결한 클럽형 홈페이지.",
    "detail": "기존 WGH 저장소 기반의 클럽 소개/매치센터 화면을 제작했습니다. 당시 ChatGPT Sites 배포판은 예시 데이터 기반이며 MySQL 및 AI 분석은 연결하지 않은 프로토타입입니다.",
    "links": []
  },
  {
    "id": "p3-data",
    "type": "data",
    "title": "PENTAGON · 경제적 접근성 데이터 검수",
    "tags": [
      "Steam",
      "CSV",
      "정제",
      "데이터 사전",
      "추가 과금"
    ],
    "status": "팀 · 수집·검수 기록",
    "graphic": "p3",
    "desc": "가격·추가 과금·무과금·구매 전 정보와 실제 이용 조건을 수집·정제·검수.",
    "detail": "사용자 담당 범위로 데이터 수집 통합, 컬럼 등록부, 확인 보류 항목 관리 및 공유용 자료 정리를 수행했습니다. 팀의 최종 분석 수치를 개인 분석 성과로 귀속하지 않습니다.",
    "links": []
  },
  {
    "id": "opal",
    "type": "ai",
    "title": "FK CUP 뉴스 콘텐츠 자동화",
    "tags": [
      "Opal",
      "워크플로",
      "자동화 실험"
    ],
    "graphic": "news",
    "art": "<strong>NEWS,<br>REIMAGINED.</strong><small>FK CUP · OPAL EXPERIMENT</small>",
    "desc": "뉴스 콘텐츠 생성을 연결하는 Opal 워크플로 실험.",
    "detail": "2026 FK CUP 뉴스 콘텐츠 자동 생성기 제작 실험입니다. 워크플로 및 세부 자료는 공개본에 포함하지 않습니다.",
    "links": [],
    "status": "개인 · 기존 작업물"
  },
  {
    "id": "bus",
    "type": "web",
    "title": "버스 도착 정보",
    "tags": [
      "공공 API",
      "JavaScript",
      "웹 과제"
    ],
    "graphic": "bus",
    "art": "<strong>BUS, ON TIME.</strong><small>LIVE DATA · OPEN API</small>",
    "desc": "공공데이터 API를 활용해 버스 도착 정보를 조회하는 웹 과제.",
    "detail": "실행 페이지와 GitHub 저장소에서 과제 결과 및 소스를 확인할 수 있습니다.",
    "links": [
      [
        "웹사이트",
        "https://bus-info-project.vercel.app/"
      ],
      [
        "GitHub",
        "https://github.com/YuNi-100/project_20260914/tree/main/bus_"
      ]
    ],
    "status": "개인 · 기존 작업물"
  },
  {
    "id": "weather",
    "type": "web",
    "title": "날씨 조회 & SQL 연동",
    "tags": [
      "날씨 API",
      "SQL",
      "Node.js"
    ],
    "graphic": "weather",
    "art": "<strong>☀  WEATHER</strong><small>FORECAST MEETS DATA</small>",
    "desc": "날씨 API 조회와 SQL 데이터 연동을 다룬 웹 과제.",
    "detail": "API 호출과 데이터베이스 연동을 학습한 프로젝트입니다. 실행 결과와 소스를 함께 연결했습니다.",
    "links": [
      [
        "웹사이트",
        "https://weathersql.vercel.app/"
      ],
      [
        "GitHub",
        "https://github.com/YuNi-100/project_20260914/tree/main/0929_weather"
      ]
    ],
    "status": "개인 · 기존 작업물"
  }
];
