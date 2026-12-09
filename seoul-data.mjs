export const SEOUL_NAME = '서울특별시';
export const REGION_VERIFIED_DATE = '2026.11.25.';
export const REGION_SOURCES = {
  childcare: 'https://iseoul.seoul.go.kr/portal/info/relateSiteList.do',
  family: 'https://familyseoul.or.kr/branch-info',
  idolbom: 'https://news.seoul.go.kr/welfare/archives/509614',
  idolbomDirectory: 'https://umppa.seoul.go.kr/icare/dolbomMENU2/dolbomMENU2_3/dolbomMENU2_3_2.jsp',
  childcareBooking: 'https://www.childcare.go.kr/?menuno=242'
};

// 기관 홈페이지: 서울시 보육포털·서울시가족센터 공식 기관목록.
// 아이돌봄 담당기관·연락처: 서울특별시 「아이돌봄 서비스」 제공기관 표.
// 홈페이지 자동 수집이 제한되는 기관은 공식 목록에서도 다시 찾을 수 있게 안내한다.
const contactSources = {
  gwanak: REGION_SOURCES.idolbomDirectory,
  guro: 'https://gurofc.familynet.or.kr/center/lay1/program/S295T315C320/center_info/member.do'
};
const rows = [
  ['gangnam','강남구','https://www.gncare.go.kr/','https://www.gangnam.go.kr/office/gngfamily/contents/gngfamily_care/1/view.do?mid=gngfamily_care','02-3414-2830'],
  ['gangdong','강동구','https://www.gdkids.or.kr/','https://gangdong.familynet.or.kr/','02-476-0027'],
  ['gangbuk','강북구','https://childcare.gangbuk.go.kr/','https://gangbuk.familynet.or.kr/','02-987-2567'],
  ['gangseo','강서구','https://www.gskids.or.kr/','https://gsfc.familynet.or.kr/','02-2606-2034'],
  ['gwanak','관악구','https://www.gwanak.go.kr/site/educare/main.do','https://gwanak.familynet.or.kr/','02-883-9395'],
  ['gwangjin','광진구','https://gjcare.go.kr/','https://gwangjin.familynet.or.kr/','02-458-0183'],
  ['guro','구로구','https://guroccic.guro.go.kr/','https://gurofc.familynet.or.kr/','02-830-0456'],
  ['geumcheon','금천구','https://www.happycare.or.kr/','https://geumchfc.familynet.or.kr/','02-803-7747'],
  ['nowon','노원구','https://www.nwccic.or.kr/','https://nowon.familynet.or.kr/','02-979-3501'],
  ['dobong','도봉구','https://www.doccic.go.kr/','https://dobong.familynet.or.kr/','02-995-6800'],
  ['dongdaemun','동대문구','https://www.ddmccic.or.kr/','https://ddmhfc.familynet.or.kr/','02-957-0756'],
  ['dongjak','동작구','https://www.dccic.go.kr/','https://dchfc.familynet.or.kr/','02-6294-3532'],
  ['mapo','마포구','https://www.mcic.or.kr/','https://mapo.familynet.or.kr/','02-3142-5482'],
  ['seodaemun','서대문구','https://www.sdmccic.or.kr/','https://www.sdm.go.kr/welfare/woman/babycare.do?sdmBoardSeq=239','02-322-7554'],
  ['seocho','서초구','https://www.scscc.or.kr/','https://seocho.familynet.or.kr/','02-576-2854'],
  ['seongdong','성동구','https://ccic.sd.go.kr/','https://sdfc.familynet.or.kr/','02-3395-9446'],
  ['seongbuk','성북구','https://www.gongdan.go.kr/childCare/main/main.do','https://sbfc.familynet.or.kr/','02-921-1663'],
  ['songpa','송파구','https://www.spscc.or.kr/','https://songpa.familynet.or.kr/','02-430-3844'],
  ['yangcheon','양천구','https://www.ychccic.or.kr/','https://ychc.familynet.or.kr/','02-2065-0848'],
  ['yeongdeungpo','영등포구','https://www.ydpccic.or.kr/','https://ydpfc.familynet.or.kr/','02-2678-2193'],
  ['yongsan','용산구','https://www.ysccic.or.kr/','https://yongsan.familynet.or.kr/','02-797-9186'],
  ['eunpyeong','은평구','https://www.epmjuccic.co.kr/index.php','https://eunpyeong.familynet.or.kr/','02-376-3752'],
  ['jongno','종로구','https://www.jnccic.or.kr/','https://jongno.familynet.or.kr/','02-764-3523'],
  ['jung','중구','https://www.jgkids.or.kr/','https://sujung.familynet.or.kr/','02-2279-3890'],
  ['jungnang','중랑구','https://www.jccic.or.kr/',REGION_SOURCES.idolbomDirectory,'02-435-4147']
];

export const districts = rows.map(([id,name,childcareUrl,idolbomUrl,phone]) => ({
  id, name,
  childcare: {name:`${name}육아종합지원센터`,url:childcareUrl,source:REGION_SOURCES.childcare},
  idolbom: {
    name: ['seodaemun','jungnang'].includes(id) ? `${name}아이돌봄지원센터` : id==='jung' ? '서울중구가족센터' : `${name}가족센터`,
    phone, tel:phone.replaceAll('-',''), url:idolbomUrl,
    linkLabel:id==='jungnang'?'서울시 제공기관 안내':id==='seodaemun'?'구청 아이돌봄 안내':id==='gangnam'?'가족돌봄 안내':'기관 홈페이지',
    source:contactSources[id]||REGION_SOURCES.idolbom
  },
  tip:id==='gangnam'?'강남구는 가족돌봄 안내에서 강남형 아이돌봄 추가지원도 확인할 수 있어요. 지원조건과 신청절차는 별도로 확인해 주세요.':null
}));

export function getDistrict(id){
  return typeof id==='string' ? districts.find(district=>district.id===id) || null : null;
}

export function getLocalContact(districtId,place){
  const district=getDistrict(districtId);
  if(!district)return null;
  return place==='home'?district.idolbom:place==='center'?district.childcare:null;
}
