export const VERIFIED_DATE = '2026.11.25.';
export const AGE_LABELS = {under3:'0~2개월', '3to5':'3~5개월', '6to23':'6~23개월'};
export const PLACE_LABELS = {any:'장소 무관', home:'집에서', center:'기관에서'};
export const NEED_LABELS = {day:'평일 낮', today:'오늘 급하게', evening:'저녁·주말', regular:'정기적인 돌봄'};
export const SOURCE = {
  idolbom:'https://www.idolbom.go.kr/front/biz/srvcGuide',
  idolbomPrepare:'https://www.idolbom.go.kr/front/srvcUtztnGuide/beforeApply',
  idolbomApply:'https://www.idolbom.go.kr/front/srvcUtztnGuide/srvcApply',
  idolbomFunding:'https://www.idolbom.go.kr/front/srvcUtztnGuide/govApply',
  childcare:'https://www.childcare.go.kr/?menuno=202',
  childcareFaq:'https://www.childcare.go.kr/?menuno=488',
  childcareApply:'https://www.childcare.go.kr/?menuno=242',
  childcareRegister:'https://www.childcare.go.kr/?menuno=617',
  kicece:'https://www.kicece.or.kr/kcpi/business/parttimechildcare.do'
};
export const services = [
  {
    id:'home-hourly',name:'시간제 아이돌봄',subtitle:'돌봄사가 우리 집으로 찾아와요',group:'가정 방문형',place:'home',minMonths:3,icon:'home',tone:'green',
    age:'생후 3개월 이상',ageFull:'생후 3개월 이상~만 12세 이하',placeFull:'아이가 거주하는 가정',
    hours:'1회 2시간부터',hoursFull:'기본 1회 2시간 이상, 이후 최소 30분 단위로 추가',
    price:'12,790원',priceSuffix:'/ 시간',priceNote:'2026년 기본형 · 평일 주간 · 정부지원 전',
    costFull:'평일 주간 기본형은 시간당 12,790원이에요. 정부지원 판정에 따라 실제 본인부담이 달라져요. 야간·휴일 할증과 추가 비용은 공식 요금표에서 확인해 주세요.',
    reservation:'희망 시간 신청 후 돌봄사 연계 확인',availability:'공식 신청창구에서 돌봄사 배정 확인',
    description:'이동 준비 없이 집에서 아이를 돌봐주는 서비스예요. 기관에 아이를 데려가기 어려울 때 먼저 살펴볼 수 있어요.',
    notice:'이용 신청과 정부지원 판정은 별개예요. 정부지원은 소득·양육공백 등 요건을 심사하며, 전액 본인부담으로도 신청할 수 있어요. 신청해도 돌봄사가 바로 배정되는 것은 아니에요.',
    steps:[
      ['정부지원 여부 확인','지원을 원하면 공식 안내의 소득·양육공백 기준을 확인하고 주민센터 또는 복지로에서 신청해요.'],
      ['회원가입과 결제 준비','공식 아이돌봄 사이트에서 회원가입 후 국민행복카드 등록과 예치금 등 필요한 결제 준비를 확인해요.'],
      ['희망 시간 신청과 연계 확인','원하는 시간의 서비스를 신청하고, 돌봄사 연계 결과와 실제 이용요금·취소 규정을 확인해요.']
    ],
    checklist:['공식 사이트 회원가입·가족 정보 등록 확인','국민행복카드·예치금 등 결제 준비 확인','정부지원 희망 시 판정·증빙서류 확인','희망 시간·이용요금·돌봄사 연계 결과 확인'],
    action:'공식 신청 안내 열기',url:SOURCE.idolbomApply,phone:'1577-8136',tel:'15778136',
    sourceLinks:[['서비스 유형·요금',SOURCE.idolbom],['신청 전 사전 준비',SOURCE.idolbomPrepare],['정부지원 기준',SOURCE.idolbomFunding]]
  },
  {
    id:'center-independent',name:'시간제보육 독립반',subtitle:'별도 보육 공간에서 잠깐 맡겨요',group:'기관 이용형',place:'center',minMonths:6,icon:'building',tone:'lavender',
    age:'생후 6개월 이상',ageFull:'생후 6개월 이상~36개월 미만',placeFull:'지정 어린이집·육아종합지원센터 등의 독립 보육실',
    hours:'평일 09:00~18:00',hoursFull:'평일 09:00~18:00, 주말·공휴일 제외. 시간 단위 예약',
    price:'2,000원',priceSuffix:'/ 시간',priceNote:'정부지원 적용 시 본인부담 · 미지원 시 5,000원',
    costFull:'정부지원 적용 시 시간당 2,000원을 부담해요. 독립반·통합반을 합쳐 월 60시간을 지원하며, 미지원 시간은 시간당 5,000원이에요. 어린이집·유치원 미이용과 부모급여(현금) 또는 양육수당 수급 등 지원조건을 확인해 주세요.',
    reservation:'사전 예약 · 조건에 따라 당일 예약',availability:'아이사랑에서 기관·시간대별 잔여 정원 확인',
    description:'정규 보육반과 분리된 공간에서 전담 교사가 돌보는 시간제 서비스예요. 필요한 시간만 예약할 수 있어요.',
    notice:'당일 예약은 이용 당일 14시까지이면서 이용 시작 1시간 전까지 신청해야 해요. 운영일과 잔여 정원에 따라 실제 이용 가능 여부가 달라져요.',
    steps:[
      ['아이사랑 회원가입·아동등록','아이사랑에서 본인인증과 시간제보육 아동등록을 해요. 시스템 이용이 어려우면 관리기관에 등록 방법을 문의해요.'],
      ['제공기관과 시간 선택','아이사랑 기관찾기에서 독립반과 가능한 시간대를 확인해요. 사전 예약은 이용일 14일 전부터 전날까지예요.'],
      ['서류와 아이 물품 준비','첫 이용 시 신청서·운영규정서약서·신분증·가족관계증명서 등을 확인해요. 기관 안내에 따라 기저귀·침구·간식과 결제카드를 챙겨요.']
    ],
    checklist:['아이사랑 본인인증·시간제보육 아동등록','이용기관·예약시간·남은 정원 확인','첫 이용 서류·국민행복카드 등 결제 준비 확인','기저귀·침구·간식 등 기관별 준비물 확인'],
    action:'공식 기관·예약 찾기',url:SOURCE.childcareApply,phone:'1661-9361',tel:'16619361',
    sourceLinks:[['아이사랑 이용안내',SOURCE.childcare],['예약·자주하는 질문',SOURCE.childcareFaq],['시간제보육 사업안내',SOURCE.kicece]]
  },
  {
    id:'center-integrated',name:'시간제보육 통합반',subtitle:'어린이집 정규반에서 함께 지내요',group:'기관 이용형',place:'center',minMonths:6,icon:'flower',tone:'peach',
    age:'생후 6개월 이상',ageFull:'생후 6개월 이상~2세반 영아. 기관별 운영 반 확인',placeFull:'지정 어린이집의 정규 보육반',
    hours:'평일 09:00~16:00',hoursFull:'평일 09:00~16:00, 주말·공휴일 제외. 예약 단위는 기관 확인',
    price:'2,000원',priceSuffix:'/ 시간',priceNote:'정부지원 적용 시 본인부담 · 미지원 시 5,000원',
    costFull:'정부지원 적용 시 시간당 2,000원, 미지원 시간은 시간당 5,000원이에요. 독립반과 합산 월 60시간을 지원해요. 어린이집·유치원 미이용과 부모급여(현금) 또는 양육수당 수급 등 지원조건을 확인해 주세요. 급·간식 등 추가 비용은 기관에 문의해요.',
    reservation:'이용 전날까지 온라인 사전 예약',availability:'아이사랑에서 운영 반·잔여 정원 확인',
    description:'어린이집 정규 보육반의 아동과 함께 지내는 서비스예요. 아이 월령에 맞는 반이 운영되는지 기관별로 확인해 주세요.',
    notice:'통합반은 당일 예약과 전화 예약을 할 수 없어요. 온라인으로 아동을 등록하고 이용 전날까지 예약해야 하며, 기관별 운영 반과 정원을 확인해야 해요.',
    steps:[
      ['온라인 본인인증·아동등록','아이사랑 홈페이지 또는 앱에서 직접 본인인증과 시간제보육 아동등록을 해요.'],
      ['통합반 운영기관 사전 예약','아이 월령에 맞는 반과 시간을 찾아 이용 전날까지 온라인으로 예약해요. 당일 예약은 안 돼요.'],
      ['첫 방문 서류·준비물 확인','신청서·운영규정서약서·신분증·가족관계증명서와 결제카드, 아이 준비물을 확인해요. 급·간식 이용 여부도 기관과 상의해요.']
    ],
    checklist:['아이사랑에서 직접 본인인증·아동등록','월령에 맞는 통합반 운영·잔여 정원 확인','이용 전날까지 온라인 예약 완료','첫 방문 서류·결제카드·준비물·급간식 확인'],
    action:'공식 기관·예약 찾기',url:SOURCE.childcareApply,phone:'1661-9361',tel:'16619361',
    sourceLinks:[['아이사랑 이용안내',SOURCE.childcare],['예약·반 운영 안내',SOURCE.childcareFaq],['시간제보육 사업안내',SOURCE.kicece]]
  }
];

export function evaluateService(service, selection){
  if(!selection) return {matches:true,reasons:[],title:'공식 신청창구 안내',detail:service.availability};
  const min = {under3:0,'3to5':3,'6to23':6}[selection.age];
  if(!Object.hasOwn(AGE_LABELS,selection.age) || !Object.hasOwn(PLACE_LABELS,selection.place) || !Object.hasOwn(NEED_LABELS,selection.need)){
    return {matches:false,reasons:['월령과 돌봄 조건을 다시 선택해 주세요.'],title:'조건 확인 필요',detail:'월령과 돌봄 조건을 먼저 선택해 주세요.'};
  }
  const reasons=[];
  if(min<service.minMonths) reasons.push(service.minMonths===3?'기본 이용연령은 생후 3개월부터예요.':'기본 이용연령은 생후 6개월부터예요.');
  if(selection.place!=='any' && selection.place!==service.place) reasons.push(service.place==='home'?'집에서 받는 돌봄 서비스예요.':'기관에 아이를 맡기는 서비스예요.');
  if(selection.need==='evening' && service.place==='center')reasons.push('평일 낮에 운영하며 주말·공휴일은 제외돼요.');
  if(selection.need==='today' && service.id==='center-integrated')reasons.push('통합반은 당일 예약이 안 돼요.');
  const matches=reasons.length===0;
  let detail=service.availability;
  if(selection.need==='today' && service.id==='center-independent')detail='당일 14시·이용 1시간 전까지 신청. 운영일·잔여 정원 확인';
  if(selection.need==='today' && service.id==='home-hourly')detail='당일 이용은 배정 가능한 돌봄사가 있는지 먼저 확인해 주세요.';
  return {matches,reasons,title:matches?'선택한 기본조건에 맞아요':'선택한 조건과 달라요',detail:matches?detail:reasons.join(' ')};
}
