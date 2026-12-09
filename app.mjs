import {services,evaluateService,AGE_LABELS,PLACE_LABELS,NEED_LABELS} from './care-data.mjs';
import {districts,getDistrict,getLocalContact,REGION_SOURCES} from './seoul-data.mjs';
const $=id=>document.getElementById(id);
let selection=null,previousFocus=null,toastTimer,currentDistrictId='';
const prepared=new Map();
const icons={
  home:'<path d="m3 10 9-7 9 7M5 9v11h14V9M9 20v-7h6v7"/>',
  building:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h2m4 0h2M8 11h2m4 0h2M10 21v-6h4v6"/>',
  flower:'<path d="M12 21v-6m0 0C2 15 3 5 9 8c-2-8 8-8 6 0 6-3 7 7-3 7Zm0 6c0-5 7-7 8-3-1 3-5 4-8 3Z"/>',
  check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  phone:'<path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a15 15 0 0 1-8-8l3-2-2-5Z"/>'
};
function icon(name){return `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]||icons.info}</svg>`;}
function escape(text){return String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function renderLocal(){
  const district=getDistrict(currentDistrictId);
  $('local-placeholder').hidden=!!district;
  $('local-grid').hidden=!district;
  $('local-caption').hidden=!district;
  $('local-tip').hidden=!district?.tip;
  if(!district){
    $('local-title').textContent='서울시, 어디에서 돌봄을 찾으세요?';
    $('local-description').textContent='자치구를 고르면 지역 담당기관과 공식 사이트를 보여드려요.';
    $('region-badge').textContent='서울 25개 자치구';
    $('local-grid').replaceChildren();$('region-announcement').textContent='';return;
  }
  const {idolbom,childcare}=district;
  $('local-title').textContent=`서울시 ${district.name}의 돌봄 안내`;
  $('local-description').textContent='지역 상담 창구와 기관 홈페이지에서, 다음 단계를 시작해 보세요.';
  $('region-badge').textContent=`서울특별시 · ${district.name}`;
  $('local-tip').textContent=district.tip||'';
  $('local-grid').innerHTML=`<article class="local-card">
    <div class="local-card-type">${icon('home')}집으로 오는 돌봄</div>
    <h3>${idolbom.name}</h3><p>아이돌봄 이용절차와 돌봄사 연계, 지역의 추가지원 여부를 문의해 보세요. 실제 배정은 별도 확인이 필요해요.</p>
    <a class="local-phone" href="tel:${idolbom.tel}" aria-label="${idolbom.name} 아이돌봄 문의 ${idolbom.phone}">${icon('phone')}아이돌봄 문의 <strong>${idolbom.phone}</strong></a>
    <div class="local-actions"><a class="primary" href="${idolbom.url}" target="_blank" rel="noopener noreferrer">${idolbom.linkLabel}</a><a class="text-button" href="${idolbom.source}" target="_blank" rel="noopener noreferrer">공식 안내 확인</a></div>
  </article><article class="local-card local-card-support">
    <div class="local-card-type">${icon('building')}우리 동네 양육지원</div>
    <h3>${childcare.name}</h3><p>지역의 시간제보육 정보와 양육상담·부모교육 등 안내를 살펴보세요. 센터별 운영사업과 이용대상을 확인해 주세요.</p>
    <p class="local-center-note">시간제보육의 실제 제공기관·시간대 예약은 아이사랑에서 확인해요.</p>
    <div class="local-actions"><a class="primary" href="${childcare.url}" target="_blank" rel="noopener noreferrer">센터 홈페이지</a><a class="text-button" href="${REGION_SOURCES.childcareBooking}" target="_blank" rel="noopener noreferrer">시간제보육 기관 찾기</a></div>
  </article>`;
  $('region-announcement').textContent=`서울특별시 ${district.name}의 아이돌봄 상담 창구와 육아종합지원센터 안내를 표시했어요.`;
}
function card(service, result){
  const district=getDistrict(currentDistrictId),contact=getLocalContact(currentDistrictId,service.place);
  return `<article class="service-card${result.matches?'':' unmatched'}" data-tone="${service.tone}" aria-labelledby="title-${service.id}">
    <div class="card-heading"><span class="card-icon ${service.tone==='green'?'':service.tone}">${icon(service.icon)}</span><span class="type-label">${service.group}</span></div>
    <h3 id="title-${service.id}">${service.name}</h3><p class="card-subtitle">${service.subtitle}</p>
    <p class="card-price">${service.price}<span>${service.priceSuffix}</span></p><p class="price-detail">${service.priceNote}</p>
    <dl class="service-facts"><div><dt>월령</dt><dd>${service.age}</dd></div><div><dt>시간</dt><dd>${service.hours}</dd></div><div><dt>예약</dt><dd>${service.reservation}</dd></div></dl>
    <div class="card-status"><p class="status-title">${icon(result.matches?'check':'info')}${result.title}</p><p class="status-detail">${escape(result.detail)}</p></div>
    <button type="button" class="secondary card-cta" data-service="${service.id}">신청 준비 보기</button>${contact?`<a class="card-local-link" href="${contact.url}" target="_blank" rel="noopener noreferrer">${district.name} ${service.place==='home'?'아이돌봄 안내':'육아지원센터 보기'}</a>`:''}</article>`;
}
function renderResults(announce=false){
  const evaluated=services.map(service=>({service,result:evaluateService(service,selection)}));
  const matched=evaluated.filter(x=>x.result.matches),other=evaluated.filter(x=>!x.result.matches);
  $('service-grid').innerHTML=matched.map(x=>card(x.service,x.result)).join('');
  $('other-grid').innerHTML=other.map(x=>card(x.service,x.result)).join('');
  $('other-services').hidden=!selection||!other.length;
  $('other-grid').hidden=true;$('show-other').setAttribute('aria-expanded','false');$('show-other').textContent=`다른 조건의 서비스 ${other.length}개도 보기`;
  $('result-toolbar').hidden=!selection;
  $('empty-state').hidden=!selection||matched.length>0;
  if(selection){
    const district=getDistrict(currentDistrictId);
    $('chosen-conditions').textContent=[district?`서울시 ${district.name}`:null,AGE_LABELS[selection.age],PLACE_LABELS[selection.place],NEED_LABELS[selection.need]].filter(Boolean).join(' · ');
    $('services-title').textContent=district?`${district.name}에서 알아보는 돌봄`:'내 상황에 맞는 돌봄';
    $('result-description').textContent=matched.length?`선택한 월령·장소·시간에 맞춰 먼저 확인할 서비스 ${matched.length}개예요.`:'선택한 조건에 맞는 기본 서비스를 찾지 못했어요.';
    if(!matched.length){
      const under=selection.age==='under3';
      const phone=district?.idolbom||{tel:'15778136',phone:'1577-8136'};
      $('empty-state').innerHTML=`<h3>${under?'아직 기본 이용연령 전이에요.':'장소나 이용시간을 조금 넓혀 볼까요?'}</h3><p>${under?'아이돌봄은 생후 3개월, 시간제보육은 생후 6개월부터가 기본이에요. 3개월 미만은 아이돌봄 제공기관에 이용 가능 여부를 직접 상담해 주세요.':'기관 돌봄은 생후 6개월부터 평일 낮에 운영해요. 집에서 받는 돌봄도 함께 살펴보거나, 아래에서 다른 조건의 서비스를 확인해 보세요.'}</p>${under?`<a class="secondary" href="tel:${phone.tel}">${district?district.name+' ':''}아이돌봄 문의 ${phone.phone}</a>`:'<button type="button" class="secondary" id="broaden-place">장소 구분 없이 다시 보기</button>'}`;
    }
  }else{$('services-title').textContent='돌봄 서비스를 한눈에';$('result-description').textContent='집에서 받는 돌봄과 기관에 맡기는 돌봄을 비교해 보세요.';}
  if(announce){$('services-title').focus({preventScroll:true});$('services').scrollIntoView({behavior:reducedMotion()?'instant':'smooth',block:'start'});}
}
function reducedMotion(){return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;}
function closeDialog(dialog){if(typeof dialog.close==='function')dialog.close();else{dialog.removeAttribute('open');dialog.dispatchEvent(new Event('close'));}}
$('finder').addEventListener('submit',event=>{
  event.preventDefault();const values=new FormData(event.currentTarget),age=values.get('age');
  if(!getDistrict(values.get('district'))){$('district-error').hidden=false;$('district').setAttribute('aria-invalid','true');$('district').focus();return;}
  if(!Object.hasOwn(AGE_LABELS,age)){$('age-error').hidden=false;document.querySelector('input[name="age"]').focus();return;}
  $('district-error').hidden=true;$('district').removeAttribute('aria-invalid');$('age-error').hidden=true;currentDistrictId=values.get('district');selection={age,place:values.get('place'),need:values.get('need'),district:currentDistrictId};renderLocal();renderResults();$('local-title').focus({preventScroll:true});$('local').scrollIntoView({behavior:reducedMotion()?'instant':'smooth',block:'start'});
});
$('district').addEventListener('change',()=>{currentDistrictId=getDistrict($('district').value)?.id||'';$('district-error').hidden=true;$('district').removeAttribute('aria-invalid');if(selection)selection={...selection,district:currentDistrictId};renderLocal();renderResults();});
$('choose-region').addEventListener('click',()=>{$('finder').scrollIntoView({behavior:reducedMotion()?'instant':'smooth',block:'center'});$('district').focus({preventScroll:true});});
document.querySelectorAll('input[name="age"]').forEach(input=>input.addEventListener('change',()=>{$('age-error').hidden=true;}));
$('change-conditions').addEventListener('click',()=>{$('finder').scrollIntoView({behavior:reducedMotion()?'instant':'smooth',block:'center'});document.querySelector('input[name="age"]:checked')?.focus({preventScroll:true});});
$('show-other').addEventListener('click',()=>{const opening=$('other-grid').hidden;$('other-grid').hidden=!opening;$('show-other').setAttribute('aria-expanded',String(opening));$('show-other').textContent=opening?'다른 조건의 서비스 접기':`다른 조건의 서비스 ${services.filter(x=>!evaluateService(x,selection).matches).length}개도 보기`;});
$('empty-state').addEventListener('click',event=>{if(event.target.closest('#broaden-place')){selection={...selection,place:'any'};document.querySelector('input[name="place"][value="any"]').checked=true;renderResults(true);}});
document.addEventListener('click',event=>{const trigger=event.target.closest('[data-service]');if(trigger)openService(trigger.dataset.service);});
function openService(id){
  const service=services.find(x=>x.id===id);if(!service)return;
  previousFocus=document.activeElement;
  const result=evaluateService(service,selection),checked=prepared.get(id)||new Set(),district=getDistrict(currentDistrictId),contact=getLocalContact(currentDistrictId,service.place);
  const local=contact?`<h3>서울시 ${district.name}에서 알아보기</h3><div class="dialog-local"><strong>${contact.name}</strong><p>${service.place==='home'?'서비스 이용절차와 지역의 돌봄사 연계 상황을 문의해 주세요.':'센터의 지역 보육·양육지원 정보를 확인해 주세요. 실제 시간제보육 기관과 예약은 아이사랑에서 확인해요.'}</p><div><a href="${contact.url}" target="_blank" rel="noopener noreferrer">${service.place==='home'?contact.linkLabel:'센터 홈페이지'}</a>${contact.phone?`<a href="tel:${contact.tel}">아이돌봄 문의 ${contact.phone}</a>`:''}</div></div>`:'';
  const phone=service.place==='home'&&contact?.phone?contact:service;
  $('dialog-content').innerHTML=`<div class="dialog-head"><div><p class="dialog-eyebrow">${service.group} · 신청 준비</p><h2 id="dialog-title">${service.name}</h2></div><button class="close-dialog" id="close-service" type="button" aria-label="서비스 안내 닫기">${icon('close')}</button></div>
    <div class="dialog-main"><p>${service.description}</p>
    ${!result.matches?`<p class="dialog-notice"><strong>선택한 기본조건과 달라요.</strong> ${escape(result.detail)}</p>`:''}
    <dl class="dialog-facts"><div><dt>이용연령</dt><dd>${service.ageFull}</dd></div><div><dt>돌봄 장소</dt><dd>${service.placeFull}</dd></div><div><dt>이용시간</dt><dd>${service.hoursFull}</dd></div><div><dt>실제 이용 가능 여부</dt><dd>${service.availability}</dd></div></dl>
    ${local}
    <h3>비용과 지원조건</h3><p style="font-size:15px;color:var(--muted);line-height:1.85">${service.costFull}</p><p class="dialog-notice">${service.notice}</p>
    <h3>신청 순서</h3><ol class="steps-list">${service.steps.map(([title,body])=>`<li><strong>${title}</strong><span>${body}</span></li>`).join('')}</ol>
    <div class="checklist-heading"><h3>준비물 체크</h3><span id="check-progress">${checked.size}/${service.checklist.length} 확인</span></div>
    <div class="checklist">${service.checklist.map((label,index)=>`<label><input type="checkbox" data-index="${index}"${checked.has(index)?' checked':''}><span>${label}</span></label>`).join('')}</div>
    <p class="checklist-caption">체크 내용은 이 페이지를 열어 둔 동안만 유지돼요.</p><div class="dialog-links">${service.sourceLinks.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`).join('')}</div></div>
    <div class="dialog-foot"><a class="primary" href="${service.url}" target="_blank" rel="noopener noreferrer">${service.action}</a><a class="secondary" href="tel:${phone.tel}">${icon('phone')}${phone.phone}</a></div>`;
  $('close-service').addEventListener('click',()=>closeDialog($('service-dialog')));
  $('dialog-content').querySelectorAll('input[type="checkbox"]').forEach(input=>input.addEventListener('change',()=>{
    const set=prepared.get(id)||new Set(),index=Number(input.dataset.index);input.checked?set.add(index):set.delete(index);prepared.set(id,set);$('check-progress').textContent=`${set.size}/${service.checklist.length} 확인`;
  }));
  const dialog=$('service-dialog');if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');dialog.scrollTop=0;
}
$('service-dialog').addEventListener('click',event=>{if(event.target===$('service-dialog')){const r=event.target.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeDialog(event.target);}});
$('service-dialog').addEventListener('close',()=>previousFocus?.focus());
function toast(message){clearTimeout(toastTimer);$('toast').textContent=message;$('toast').hidden=false;toastTimer=setTimeout(()=>{$('toast').hidden=true;},3400);}
$('share-page').addEventListener('click',async()=>{
  const url=new URL(window.location.href);url.search='';url.hash='';const data={title:'잠깐의 틈 · 영아 돌봄 길잡이',text:'아이 월령과 장소에 맞는 돌봄서비스를 함께 확인해요.',url:url.href};
  if(navigator.share){try{await navigator.share(data);return;}catch(error){if(error.name==='AbortError')return;}}
  try{if(!navigator.clipboard?.writeText)throw new Error('clipboard unavailable');await navigator.clipboard.writeText(url.href);toast('선택정보 없이 페이지 링크를 복사했어요.');}
  catch{$('copy-text').value=url.href;const dialog=$('copy-dialog');if(dialog.showModal)dialog.showModal();else dialog.setAttribute('open','');$('copy-text').focus();$('copy-text').select();}
});
$('close-copy').addEventListener('click',()=>closeDialog($('copy-dialog')));
$('district').insertAdjacentHTML('beforeend',districts.map(district=>`<option value="${district.id}">${district.name}</option>`).join(''));
renderLocal();
renderResults();
