# PeerPilot 런타임 회귀 체크

작성일: 2026-03-31
대상 URL: http://127.0.0.1:4286

## 확인 항목

- 메인 HTML 응답 여부
- 로컬 서버 포트 정합성
- Reviewer / Author / Feedback 학습 동선 관련 최근 수정 반영 여부
- 업로드 리뷰 엔드포인트 기본 오류 처리 구조 유지 여부

## 확인 결과

1. `GET /` 응답
   - 결과: 200 확인
   - 판단: 로컬 앱 진입 가능

2. 서버 포트
   - 결과: 실제 앱 포트는 4286
   - 판단: 이전 테스트에서 4290을 보던 혼선은 해소됨

3. Reviewer 학습 흐름 요소
   - `Learning Path` 존재
   - `First-pass tip` 존재
   - 역할 설명 카드 존재
   - 판단: 초회 사용자 관점에서 과업 진입성이 좋아짐

4. Feedback 흐름 요소
   - `Why This Screen Matters` 존재
   - `Continue to Author Mode` CTA 존재
   - `Use this page in 60 seconds` 가이드 존재
   - 판단: 피드백 화면이 종착점이 아니라 다음 연습 단계로 기능함

5. Author 흐름 요소
   - 업로드 상태 패널 존재
   - sample/live source 구분 존재
   - `Return to Reviewer Practice` CTA 존재
   - 판단: Author Mode가 Reviewer Mode의 분리된 별도 기능이 아니라 학습 루프 일부로 보임

## 남은 제한

- 브라우저 자동 클릭 도구가 없어 실제 클릭 이벤트를 화면 캡처 기반으로 검증하지는 못함
- OpenAI API 키 부재 시 live manuscript review는 여전히 기술적 제한을 받음

## 현재 판단

학습경험 기준 자연스러움은 초반보다 확실히 개선되었고, 현재 MVP는
`리뷰 작성 -> 피드백 해석 -> 저자 응답 -> 다시 리뷰 관점 복귀`
흐름이 비교적 자연스럽게 읽히는 상태다.
