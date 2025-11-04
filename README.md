<p align="left">
<img src="https://img.shields.io/badge/Engine-Phaser3-1abc9c?style=for-the-badge">
<img src="https://img.shields.io/badge/Realtime-Socket.IO-ffcc00?style=for-the-badge">
<img src="https://img.shields.io/badge/Made%20By-yunsuper-f06292?style=for-the-badge">
</p>

# 🏡 My Cozy Room - 메타버스 속 나의 작은방

**Phaser 3** 와 [**Socket.IO**](http://socket.io/) 를 활용하여 구현한,
실시간으로 움직이고 채팅할 수 있는 **작은 2D 메타버스 공간**입니다.

브라우저에서 실행되며, 다른 사용자가 접속하면 서로의 캐릭터가 등장하고 대화를 나눌수있습니다.

---

## ✨ 주요 기능

| 기능 | 설명 |
| --- | --- |
| ✅ 실시간 접속 & 플레이어 표시 | [Socket.IO](http://socket.io/) 를 통해 여러 플레이어 동시 접속 가능 |
| ✅ 화면 클릭 이동 | 마우스로 바닥을 클릭하면 캐릭터가 해당 위치로 이동 |
| ✅ WASD / 방향키 이동 | 키보드 기반 자유 이동 지원 |
| ✅ 점프 애니메이션 | Space 키로 자연스러운 sin 곡선 점프 모션 구현 |
| ✅ 한글 채팅 완전 지원 | composition 이벤트 처리로 한글 입력 문제 해결 |
| ✅ 캐릭터 머리 위 말풍선 표시 | 3초 후 자연스럽게 사라지는 UI |

---

## 🖼️ 화면 예시



https://github.com/user-attachments/assets/0752ee75-4b8d-41cd-b7fb-ccab0dcc0543

<img width="370" height="417" alt="스크린샷 2025-11-04 오후 3 13 48" src="https://github.com/user-attachments/assets/ebc0479a-5b1c-4c25-9b28-c3bc192054e9" />



## 🏗️ 기술 스택

| 영역 | 기술 |
| --- | --- |
| Frontend Game Engine | Phaser 3 |
| Networking | [Socket.IO](http://socket.io/) |
| Server Environment | Node.js + Express |
| UI / Fonts | HTML + CSS + Google Fonts (Noto Sans KR) |

### 1) 실행 방법

```jsx
npm install
```

### 2) 서버 실행

```bash
node server.js
```

### 3) 브라우저에서 접속

```
http://localhost:3000
```

## 🧠 핵심 구현 포인트

### 🔹 한글 입력 문제 해결 (`compositionstart`, `compositionend`)

한국어 입력 시 Enter가 조기 전송되는 문제를

IME 입력 상태를 감지하여 해결하였음.

### 🔹 말풍선은 Phaser가 아닌 DOM 으로 구현

→ Phaser의 텍스트 렌더링이 아닌 브라우저 DOM 기반으로

**정확한 한글 출력 + 자연스러운 UI + 성능 최적화** 달성.

### 🔹 점프 애니메이션

`Math.sin()` 기반으로 부드러운 상하 이동.

```jsx
player.y = player.baseY - Math.sin(player.jumpTime) * jumpHeight;
```

## 👩‍💻 제작자
| 이름 | 설명 |
| --- | --- |
| yunsuper | 개발 & 기획 & UI 구성 |
| GPT-5 | 실시간 디버깅, 설계 조언 및 코드 개선 파트너 |
