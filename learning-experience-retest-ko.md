# PeerPilot 학습경험 리테스트 메모

작성일: 2026-03-31
대상: 대학원생 학습경험 페르소나
초점: Reviewer Mode와 Author Mode가 학습 흐름으로 자연스럽게 연결되는지 점검

## 리테스트 관점

- 학생이 지금 어떤 학습 단계에 있는지 바로 이해하는가
- Reviewer Mode에서 Feedback으로, 다시 Author Mode로 넘어가는 흐름이 자연스러운가
- Author Mode가 Reviewer Mode의 연장선으로 느껴지는가
- 역할 전환이 "기능 이동"이 아니라 "학습 경험 확장"으로 느껴지는가

## 수정 전 어색했던 점

1. Reviewer Mode는 리뷰 작성 자체는 가능했지만, 그 다음 왜 Feedback을 보고 왜 Author Mode로 넘어가야 하는지가 약했다.
2. Author Mode는 기능적으로 분리되어 있었지만, 왜 Reviewer Mode 다음 단계인지 학습적으로 설명이 부족했다.
3. Feedback 화면이 분석 결과는 잘 보여주지만, 다음 행동을 강하게 안내하지 못했다.
4. Author Mode의 피드백 패킷 라벨이 학습자 입장에서 다소 기계적이라 맥락 전환이 부자연스러웠다.

## 이번 개선 사항

1. Reviewer Mode 상단에 `Learning Path`를 추가했다.
   학생이 "읽기 -> 주요/사소 이슈 구분 -> 제출 및 비교 -> Author Mode 전환"의 4단계를 한눈에 이해할 수 있다.

2. Author Mode 상단에도 별도 `Learning Path`를 추가했다.
   학생이 "업로드 또는 샘플 시작 -> 코멘트 해석 -> 반박 작성 -> 다시 Reviewer 시점으로 복귀" 흐름을 명확히 볼 수 있다.

3. Feedback 화면에 `Continue to Author Mode` CTA를 추가했다.
   이제 리뷰 제출 뒤 피드백을 본 다음 자연스럽게 저자 관점 학습으로 이어질 수 있다.

4. Author Mode 내부에 `Why this mode follows Reviewer Mode` 설명 카드와 `Return to Reviewer Practice` 버튼을 추가했다.
   학습자가 두 모드를 별개 제품처럼 느끼지 않고, 서로 왕복하며 배우는 구조로 인식할 가능성이 높아졌다.

5. Author Mode 피드백 패킷 라벨을 샘플/실업로드 상황에 따라 더 자연스럽게 바꾸도록 수정했다.
   학생이 지금 보고 있는 것이 샘플 기반인지, 업로드한 원고 기반인지 더 쉽게 해석할 수 있다.

6. 토스트 문구도 학습 흐름 중심으로 바꿨다.
   단순한 완료 메시지 대신 다음 학습 행동을 같이 안내하도록 정리했다.

7. 랜딩과 대시보드에 `Start Here` 성격의 안내를 강화했다.
   처음 들어온 학생이 어떤 모드부터 시작해야 하는지 더 빠르게 판단할 수 있다.

8. Reviewer/Author 각 모드에 `Your role right now`와 `What success looks like` 카드를 추가했다.
   기능 설명이 아니라 역할 기반 학습 설명이 들어가면서 과업의 의미가 더 선명해졌다.

## 리테스트 판단

### 자연스러워진 점

- Reviewer Mode와 Author Mode가 이제 "서로 다른 메뉴"보다 "서로 연결된 연습 단계"로 느껴진다.
- Feedback 화면이 학습의 끝이 아니라 역할 전환 지점으로 작동하기 시작했다.
- Author Mode 안에서 다시 Reviewer Mode로 돌아가 보라는 메시지가 들어가면서, 메타인지적 학습 루프가 더 잘 보인다.
- 랜딩과 대시보드에서 출발점 안내가 강화되어 초회 사용자의 진입 부담이 줄어들었다.
- 각 모드에서 "내가 지금 무엇을 평가하는지"와 "잘했다는 기준이 무엇인지"가 더 명확해졌다.

### 아직 남아 있는 약한 점

1. Dashboard는 여전히 정보가 많아서 초회 사용자에게는 약간 밀도가 높다.
2. 실제 서버가 꺼져 있거나 API 키가 없을 때 Author Mode의 라이브 경험은 여전히 기술적 제약을 받는다.
3. Reviewer 제출 후 Author Mode로 자동 이동시키지는 않았기 때문에, 아주 초보 학습자에게는 아직 한 번 더 클릭이 필요하다.

## 다음 우선 개선안

1. Dashboard를 `지금 해야 할 다음 학습` 중심으로 더 단순화
2. Feedback 화면에 `왜 Author Mode로 가야 하는지` 한 줄 학습 목적 설명 추가
3. Reviewer 제출 직후 `Author Mode로 계속하기`를 더 강한 전환 패널로 노출
4. Author Mode에서 각 코멘트 옆에 `이 코멘트가 왜 어려운지` 학습 힌트 추가
