// 지원 언어 (새 언어: 여기 + 아래 WF_T 사전 + DB languages 표 + 렌더러 LABELS에 추가)
const WF_LANGS = { ko: '한국어', en: 'English' };
// 언어: 저장된 선택 > 기기 언어(ko면 한국어) > 영어
const WF_T = {
 ko: {
  kicker:'WORLD FLOW · 장 마감 브리핑',
  h1:'세상이 왜 이렇게 흘러가는지,<br>매일 한 편의 이야기로',
  lead:'미국 장이 끝나면 금리, 달러, 원자재, 인구, 정책 이야기를 하나로 엮어서 보내드려요. 어려운 용어는 쉽게 풀어 드려요.',
  p1:'📮 매일 저녁 6시쯤(미국 서부 시간) 메일로 도착해요', p2:'⏱ 3분이면 읽을 수 있어요', p3:'✉️ 언제든 한 번에 그만 받을 수 있어요', p4:'📊 매일 130개가 넘는 경제 지표·시장 데이터와 그날의 주요 뉴스를 읽고 써요',
  homeTitle:'매일 저녁 3분, 앞으로 3개월 경제 흐름 브리핑',
  signupTitle:'뉴스레터 구독하기', signupSub:'무료 회원 가입 · 로그인', storyHook:'유튜브 볼수록 헷갈렸다면? <a href="#story">이 브리핑이 다른 점 →</a>',
  agree:'<a href="terms.html" target="_blank">이용약관</a>과 <a href="privacy.html" target="_blank">개인정보 처리방침</a>에 동의하고, 브리핑 메일을 받는 데 동의해요.',
  google:'Google로 계속하기', or:'또는 이메일로', emailLabel:'이메일 주소', sendCode:'인증코드 받기',
  codeTitle:'메일의 버튼을 누르거나, 6자리 코드를 넣어 주세요', codeLabel:'6자리 인증코드', finish:'가입 완료',
  backHtml:'<a href="#" id="back">이메일 다시 쓰기</a>',
  spamTip:'📭 1~2분이 지나도 안 보이면 <b>스팸함</b>을 열어 주세요. 거기 있다면 <b>‘스팸 아님’</b>을 눌러 주세요. 그러면 앞으로 오는 브리핑도 받은편지함으로 와요.',
  linkExpired:'메일 속 버튼이 만료됐거나 이미 사용됐어요. 이메일을 다시 넣어 새 메일을 받아 주세요.',
  fine:'이 브리핑은 AI(Claude)가 공개 자료를 모아 작성합니다. 일반 정보이며 투자 권유나 매수·매도 추천이 아닙니다. 비밀번호는 만들지 않아요. 로그인할 때마다 메일로 코드를 보내드려요.',
  needAgree:'먼저 약관 동의에 체크해 주세요.', retry:'잠시 뒤 다시 시도해 주세요.', retry1m:'1분 뒤 다시 시도해 주세요.',
  badEmail:'이메일 주소를 다시 확인해 주세요.', sending:'코드를 보내는 중이에요…', sentTo:e=>e+'(으)로 로그인 메일을 보냈어요. 메일 속 버튼을 누르면 바로 들어가져요.',
  checking:'확인하는 중이에요…', badCode:'코드가 맞지 않거나 시간이 지났어요. 다시 받아 주세요.',
  acctKicker:'WORLD FLOW · 내 계정', loading:'불러오는 중이에요…', hello:n=>(n?n+'님, ':'')+'반가워요', loadErr:'잠시 문제가 생겼어요. 새로고침해 주세요.',
  email:'이메일', status:'받는 상태', plan:'요금제', free:'무료', plan_comp:'평생 무료 🎁', plan_paid:'유료', lang:'브리핑 언어',
  st_active:'매일 받는 중 ✅', st_paused:'잠시 멈춤 ⏸', st_unsubscribed:'수신거부됨', st_waitlist:'대기 중 ⏳',
  waitNote:'지금은 정원이 차서 대기 명단에 올려 두었어요. 자리가 나는 대로 순서대로 보내드릴게요.',
  waitIndex:'⏳ 지금은 정원이 다 차서, 가입하면 대기 명단에 올라가요. 자리가 나는 대로 순서대로 보내드려요.',
  pause:'잠시 멈추기', resume:'다시 받기', stop:'수신거부',
  ok_active:'다시 보내드릴게요.', ok_paused:'잠시 멈췄어요. 언제든 다시 받을 수 있어요.', ok_unsubscribed:'수신거부됐어요.',
  noConsent:'약관 동의가 기록되지 않았어요. 처음 화면에서 동의 후 다시 로그인해 주세요.',
  delTitle:'계정 삭제', delBtn:'계정 삭제하기', delWarn:'계정과 회원 정보가 모두 지워지고 되돌릴 수 없어요. 브리핑도 더 이상 가지 않아요.', delConfirm:'정말 삭제할게요', delCancel:'취소', delDone:'계정을 삭제했어요. 그동안 읽어 주셔서 고마워요.',
  invTitle:'🔗 내 초대 링크', invCount:n=>`이 링크로 가입한 친구 <b>${n}</b>명`, copy:'복사', copied:'복사됨', inviteLabel:'내 초대 링크', logout:'로그아웃',
  unTitle:'브리핑을 그만 받으시겠어요?', unLead:'아래 버튼을 누르면 바로 빠져요.', unBtn:'수신거부하기', unDone:'수신거부됐어요',
  unDoneLead:'더 이상 브리핑을 보내지 않을게요. 그동안 읽어 주셔서 고마워요.', unBad:'링크가 올바르지 않아요', unBadLead:'메일 하단의 수신거부 링크를 다시 눌러 주세요.',
  unErr:'잠시 문제가 생겼어요', unErrLead:'조금 뒤 다시 눌러 주세요. 계속 안 되면 브리핑 메일에 답장으로 알려 주세요.', resub:'다시 받고 싶으면 여기서 가입하기',
  home:'← 처음으로', a11y:'접근성', glossaryTitle:'돈이 도는 지도 · 쉬운 용어 사전', glossary:'📖 돈이 도는 지도', switchTo:'English',
  sampleBtn:'📰 샘플 브리핑 보기', sampleSub:'실제로 보낸 브리핑 한 편을 그대로 보여드려요',
  teaserTitle:d=>'오늘의 한 줄 · '+d, teaserMore:'전체 이야기와 자산별 흐름표는 가입하면 매일 메일로 받아요.',
  sampleKicker:'WORLD FLOW · 샘플', sampleNote:d=>d+'에 실제로 보낸 브리핑이에요. 매일 이런 메일이 도착해요.',
  briefKicker:'WORLD FLOW · 자세히 보기', briefNote:d=>d+' 브리핑 전체예요. 메일의 3분 요약 뒤에 있는 판정표와 이야기 전부예요.', briefLoading:'브리핑을 불러오는 중이에요…', briefNone:'이 날짜의 브리핑을 찾지 못했어요.', howMade:'만드는 방법', methodKicker:'만드는 방법',
  ctaJoin:'무료로 받아보기', sampleLoading:'샘플을 불러오는 중이에요…', sampleNone:'샘플을 준비하고 있어요. 조금 뒤 다시 와 주세요.',
  fbTitle:'💬 의견 보내기', fbLead:'좋았던 점, 아쉬운 점, 다뤘으면 하는 주제 무엇이든 좋아요. 보내 주신 의견은 고맙게 읽지만, 모든 의견에 답장을 드리지는 못할 수 있어요. 너그러이 이해해 주세요.',
  fbLabel:'의견', fbSend:'보내기', fbOk:'고마워요! 잘 받았어요.', fbLimit:'하루에 5건까지 보낼 수 있어요. 내일 다시 보내 주세요.', fbShort:'두 글자 이상 써 주세요.',
  fbMine:'내 의견과 답변', fbReply:'답변', fbApplied:'✅ 브리핑에 반영했어요', fbWaiting:'잘 받았어요',
  rateKicker:'WORLD FLOW · 브리핑 평가', rateUp:'좋았다고 알려 주셔서 고마워요 👍', rateDown:'알려 주셔서 고마워요. 더 나아질게요.',
  rateAskUp:'어떤 점이 좋았는지 한 줄 남겨 주실래요? (선택)', rateAskDown:'어떤 점이 아쉬웠는지 한 줄 남겨 주실래요? (선택)',
  rateCmtLabel:'한 줄 의견', rateSend:'보내기', rateThanks:'잘 받았어요. 고마워요!', rateFlipUp:'👍 좋았어요로 바꾸기', rateFlipDown:'👎 아쉬웠어요로 바꾸기', rateSaving:'기록하는 중이에요…',
  langKicker:'WORLD FLOW · 받는 언어', langSaving:'바꾸는 중이에요…', langDone:'다음 브리핑부터 한국어로 보내드릴게요.', langUndo:'영어(English)로 다시 받기', langAcct:'내 계정에서 다른 설정 보기'
 },
 en: {
  kicker:'WORLD FLOW · AFTER-THE-BELL BRIEFING',
  h1:'Why the world is moving the way it is, one story a day',
  lead:'After the US market closes, we tie rates, the dollar, commodities, demographics and policy into one plain-English story. Jargon explained simply.',
  p1:'📮 Arrives around 6 PM Pacific, every day', p2:'⏱ A 3-minute read', p3:'✉️ Unsubscribe anytime in one click', p4:'📊 Built from 130+ economic indicators and market data points, plus the day\'s top news',
  homeTitle:'Where the economy is heading next, in 3 minutes a day',
  signupTitle:'Subscribe to the newsletter', signupSub:'Free sign-up · Log in', storyHook:'Tired of conflicting takes? <a href="#story">How this is different →</a>',
  agree:'I agree to the <a href="terms.html" target="_blank">Terms</a> and <a href="privacy.html" target="_blank">Privacy Policy</a> and to receive the briefing by email.',
  google:'Continue with Google', or:'or with email', emailLabel:'Email address', sendCode:'Send me a code',
  codeTitle:'Tap the button in the email, or enter the 6-digit code', codeLabel:'6-digit code', finish:'Finish',
  backHtml:'<a href="#" id="back">Use a different email</a>',
  spamTip:'📭 Nothing after a minute or two? Open your <b>spam</b> folder. If it\'s there, tap <b>“Not spam”</b> so future briefings land in your inbox too.',
  linkExpired:'That email button has expired or was already used. Enter your email again to get a new one.',
  fine:'This briefing is written by AI (Claude) from public sources. It is general information, not investment advice or a recommendation to buy or sell. No password needed: we email you a code each time you log in.',
  needAgree:'Please check the agreement box first.', retry:'Please try again in a moment.', retry1m:'Please try again in a minute.',
  badEmail:'Please check your email address.', sending:'Sending your code…', sentTo:e=>'We sent a sign-in email to '+e+'. Tap its button to get straight in.',
  checking:'Checking…', badCode:'That code is wrong or expired. Please request a new one.',
  acctKicker:'WORLD FLOW · MY ACCOUNT', loading:'Loading…', hello:n=>'Welcome'+(n?', '+n:''), loadErr:'Something went wrong. Please refresh.',
  email:'Email', status:'Status', plan:'Plan', free:'Free', plan_comp:'Complimentary 🎁', plan_paid:'Paid', lang:'Briefing language',
  st_active:'Receiving daily ✅', st_paused:'Paused ⏸', st_unsubscribed:'Unsubscribed', st_waitlist:'On the waitlist ⏳',
  waitNote:'We are at capacity right now, so you are on the waitlist. We will start sending as soon as a spot opens, in order.',
  waitIndex:'⏳ We are at capacity. If you sign up now, you will join the waitlist and we will send as soon as a spot opens.',
  pause:'Pause', resume:'Resume', stop:'Unsubscribe',
  ok_active:'You will receive it again.', ok_paused:'Paused. Resume anytime.', ok_unsubscribed:'You are unsubscribed.',
  noConsent:'Your agreement was not recorded. Please agree on the first page and log in again.',
  delTitle:'Delete account', delBtn:'Delete my account', delWarn:'This permanently deletes your account and member data. You will stop receiving the briefing. This cannot be undone.', delConfirm:'Yes, delete it', delCancel:'Cancel', delDone:'Your account has been deleted. Thanks for reading.',
  invTitle:'🔗 My invite link', invCount:n=>`Friends who joined with this link: <b>${n}</b>`, copy:'Copy', copied:'Copied', inviteLabel:'My invite link', logout:'Log out',
  unTitle:'Stop receiving the briefing?', unLead:'Press the button below and you are out right away.', unBtn:'Unsubscribe', unDone:'You are unsubscribed',
  unDoneLead:'We will not send the briefing anymore. Thanks for reading.', unBad:'This link is not valid', unBadLead:'Please use the unsubscribe link at the bottom of the email again.',
  unErr:'Something went wrong', unErrLead:'Please try again shortly. If it keeps failing, just reply to any briefing email.', resub:'Changed your mind? Sign up again',
  home:'← Home', a11y:'Accessibility', glossaryTitle:'How money flows · Plain-language glossary', glossary:'📖 How money flows', switchTo:'한국어',
  sampleBtn:'📰 See a sample briefing', sampleSub:'A real briefing we sent, exactly as it arrived',
  teaserTitle:d=>'Today in one line · '+d, teaserMore:'Get the full story and the asset-by-asset outlook by email every day.',
  sampleKicker:'WORLD FLOW · SAMPLE', sampleNote:d=>'This is the real briefing we sent on '+d+'. One like this arrives every day.',
  briefKicker:'WORLD FLOW · FULL BRIEFING', briefNote:d=>'The full briefing for '+d+': every call and the whole story behind the 3-minute email.', briefLoading:'Loading the briefing…', briefNone:'We couldn\'t find a briefing for that date.', howMade:'How it\'s made', methodKicker:'How it\'s made',
  ctaJoin:'Get it free', sampleLoading:'Loading the sample…', sampleNone:'The sample is on its way. Please check back soon.',
  fbTitle:'💬 Send feedback', fbLead:'What worked, what did not, topics you would like covered: anything helps. We read every note with thanks, but we may not be able to reply to each one. Thank you for understanding.',
  fbLabel:'Your feedback', fbSend:'Send', fbOk:'Thank you! We got it.', fbLimit:'You can send up to 5 a day. Please try again tomorrow.', fbShort:'Please write at least 2 characters.',
  fbMine:'My feedback and replies', fbReply:'Reply', fbApplied:'✅ Applied to the briefing', fbWaiting:'Received',
  rateKicker:'WORLD FLOW · RATE THIS BRIEFING', rateUp:'Thanks, glad it was useful 👍', rateDown:'Thanks for telling us. We will do better.',
  rateAskUp:'Want to add one line on what you liked? (optional)', rateAskDown:'Want to add one line on what fell short? (optional)',
  rateCmtLabel:'One-line comment', rateSend:'Send', rateThanks:'Got it. Thank you!', rateFlipUp:'Change to 👍 Useful', rateFlipDown:'Change to 👎 Not great', rateSaving:'Saving…',
  langKicker:'WORLD FLOW · EMAIL LANGUAGE', langSaving:'Updating…', langDone:'From the next briefing on, we will send it in English.', langUndo:'Switch back to Korean (한국어)', langAcct:'See other settings in my account'
 }
};
let WF_LANG = (()=>{ let s=null; try{ s=localStorage.getItem('wf_lang'); }catch(_){}
  if (s==='ko'||s==='en') return s;
  const l=(navigator.languages&&navigator.languages[0])||navigator.language||'en';
  return /^ko\b/i.test(l)?'ko':'en'; })();
const t = (k, ...a) => { const v = WF_T[WF_LANG][k]; return typeof v === 'function' ? v(...a) : v; };
function applyLang(){
  document.documentElement.lang = WF_LANG;
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-html]').forEach(el => el.innerHTML = t(el.dataset.i18nHtml));
  document.querySelectorAll('[data-i18n-label]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nLabel)));
  document.querySelectorAll('[data-lang-block]').forEach(el => el.hidden = el.dataset.langBlock !== WF_LANG);
  const sw = document.getElementById('langSwitch'); if (sw) sw.textContent = t('switchTo');
  if (document.body.dataset.title) document.title = 'World Flow · ' + t(document.body.dataset.title);
}
// keep=false: 이 기기의 화면 언어 설정은 그대로 두고 지금 화면만 바꾼다 (메일 받는 언어 변경 등)
function switchLang(to, keep=true){ WF_LANG = (to && WF_T[to]) ? to : (WF_LANG==='ko'?'en':'ko'); if (keep) { try{ localStorage.setItem('wf_lang',WF_LANG); }catch(_){} } applyLang(); if (window.onLangChange) onLangChange(); }
document.addEventListener('DOMContentLoaded', () => {
  applyLang();
  const sw = document.getElementById('langSwitch'); if (sw) sw.addEventListener('click', e => { e.preventDefault(); switchLang(); });
});
