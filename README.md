# 먼지파티게임 온라인 테스트

GitHub Pages가 게임 화면을 제공하고 Supabase가 방과 점수를 저장합니다. 플레이 중에는 PC를 켜 둘 필요가 없습니다.

## 1. Supabase에 방 저장소 만들기

사용할 프로젝트에서 **SQL Editor → New query**를 열고 `supabase/setup.sql`의 내용을 실행하세요. 먼지파티게임은 `nunchi_rooms_v1` 테이블을 사용합니다. 프로젝트의 Data API가 활성화되어 있고 public 스키마가 노출 대상으로 설정되어 있어야 합니다. 브라우저에는 테이블 접근 권한을 부여하지 않습니다.

## 2. 게임 함수 배포하기

**Edge Functions → Deploy a new function → Via Editor**에서 이름을 `nunchi-room`으로 지정하세요. 기본 `index.ts` 전체를 저장소의 `supabase/functions/nunchi-room/index.ts`로 교체하고 배포하세요. 이 함수의 설정에서 **Verify JWT** 또는 **Verify JWT with legacy secret**을 끄세요. 게임 자체의 참가 토큰으로 방장과 참가자를 구분합니다. 다른 함수의 설정은 변경할 필요가 없습니다.

Supabase가 함수에 제공하는 서비스 키는 서버에서만 읽습니다. HTML에 넣을 항목은 프로젝트 URL 하나입니다.

## 3. GitHub Pages에 화면 올리기

1. `index.html` 상단의 `https://YOUR_PROJECT_REF.supabase.co` 전체를 Supabase **Project URL**로 교체하세요. 끝에 슬래시가 없는 주소를 사용하세요.
2. 전용 저장소 이름은 `Meonji-Party-Game`를 추천합니다. `index.html`을 저장소 루트에 올리세요.
3. **Settings → Pages → Deploy from a branch**에서 `main`과 `/ (root)`를 선택하고 저장하세요. 배포가 끝나면 상단 주소를 태블릿에서 여세요.

기존 Pages를 함께 사용하는 경우, 기존 홈 화면을 보존하려면 새 하위 폴더 `nunchi/` 안에 이 게임의 `index.html`을 올리고 그 폴더 주소로 접속하세요.

## 4. 세 기기로 확인하기

1. 태블릿에서 닉네임을 입력하고 방을 만드세요. 휴대폰 한 대는 대기실 QR을 기본 카메라로 스캔하고, 나머지 한 대는 게임 주소를 열고 4자리 코드를 입력하세요.
2. **바보 라이어**로 시작해서 세 기기의 카드가 제각각 가려져 있는지 확인하세요. 자기 단어는 두 명이 같고 한 명만 다릅니다. 하단의 선택 카드는 세 사람에게 같은 바보 라이어 단어를 보여줍니다.
3. 한 기기를 새로고침한 뒤 같은 닉네임으로 복귀하는지 확인하세요. 세 표를 제출해 개표와 점수를 확인하세요.
4. 같은 방에서 **나는 누구?**로 바꿔 보세요. 자기 단어만 가려져야 합니다. 3명이면 순위별 점수는 4점, 2점, 1점입니다.

방 상태는 화면을 보는 동안 약 1.6초 간격으로 동기화됩니다. 마지막 게임 동작으로부터 48시간이 지나면 초대가 만료됩니다. 방장이 방을 종료하면 해당 방 데이터가 삭제됩니다.

[GitHub Pages 배포 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Supabase 함수 편집기](https://supabase.com/docs/guides/functions/quickstart-dashboard) · [Supabase 함수 인증](https://supabase.com/docs/guides/functions/auth)

