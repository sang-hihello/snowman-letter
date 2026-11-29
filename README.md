# 눈사람 마을

내 마을 링크를 보내면, 받은 사람이 눈사람을 꾸며 편지와 함께 세워 주는 롤링페이퍼예요.
화면은 GitHub Pages에, 데이터는 Supabase에 둬요.

## 파일

- `index.html`, `style.css`, `app.js`: 화면
- `config.js`: Supabase 주소와 공개 키를 넣는 곳
- `supabase/schema.sql`: Supabase에 한 번 실행하는 설정 스크립트

## 미리 보기

`index.html`을 브라우저로 열면 미리보기 모드로 동작해요. `config.js`가 비어 있는 동안에는 눈사람이 이 기기에만 저장돼요.

## 배포 순서

1. Supabase 대시보드 > SQL Editor에 `supabase/schema.sql` 전체를 붙여넣고 Run.
2. Supabase 대시보드에서 Project URL과 공개 키(Publishable key 또는 anon public key)를 복사해 `config.js`에 붙여넣기. secret 키, service_role 키, 데이터베이스 비밀번호는 넣지 않아요.
3. GitHub에 공개 저장소를 만들고 `index.html`, `style.css`, `app.js`, `config.js`를 올리기.
4. 저장소 Settings > Pages에서 Branch를 `main`, 폴더를 `/ (root)`로 저장.
5. 1~2분 뒤 `https://<아이디>.github.io/<저장소이름>/` 으로 접속.

## 동작 방식

- 테이블은 외부에서 직접 읽고 쓸 수 없고, `schema.sql`의 함수로만 접근해요.
- 편지 내용은 마을 비밀번호가 맞을 때만 내려와요. 비밀번호는 암호화해서 저장하고, 5번 틀리면 5분 동안 잠겨요.
- 마을을 만든 기기에는 비밀번호가 브라우저에 기억돼서 바로 주인 화면이 열려요.
- 비밀번호 재설정과 눈사람 삭제 기능은 없어요.
