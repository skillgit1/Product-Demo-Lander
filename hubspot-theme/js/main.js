// Skillwell 2027 theme — homepage-scoped JS.
// Ported from the single-file HTML mockup. swGoto/page-switching was dropped:
// each HubL template is now a real URL, so client-side page routing is gone.

function countUp(el){
  var target = parseFloat(el.getAttribute('data-count'));
  var suffix = el.getAttribute('data-suffix') || '';
  var start = performance.now(), dur = 1400;
  function step(now){
    var t = Math.min(1, (now - start) / dur);
    var eased = 1 - Math.pow(1 - t, 3);
    var val = target < 10 ? (target * eased).toFixed(target % 1 ? 1 : 0) : Math.round(target * eased);
    el.textContent = val + suffix;
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
if (typeof IntersectionObserver !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('in');
        e.target.querySelectorAll('[data-count]').forEach(countUp);
        io.unobserve(e.target);
      }
    });
  }, {threshold:0.12});
  document.querySelectorAll('[data-reveal]').forEach(function(el){ io.observe(el); });
} else {
  document.querySelectorAll('[data-reveal]').forEach(function(el){ el.classList.add('in'); });
  document.querySelectorAll('[data-count]').forEach(function(el){
    el.textContent = el.getAttribute('data-count') + (el.getAttribute('data-suffix')||'');
  });
}

// hero flip-word + synced proof card
var audienceData = [
  { word:'frontline workers', name:'M. Alvarez', role:'Field Technician', sync:'Synced to Workday ↗', skills:[['De-escalating an angry customer',92],['Diagnosing before replacing parts',88],['Closing the ticket correctly',95]] },
  { word:'students', name:'J. Okafor', role:'MBA Candidate', sync:'Synced to Canvas ↗', skills:[['Structuring an ambiguous case',89],['Defending a recommendation live',93],['Reading the room under pushback',85]] },
  { word:'consulting firms', name:'R. Chen', role:'Senior Associate', sync:'Synced to Workday ↗', skills:[['Reframing scope creep',91],['Executive-ready readout',94],['Handling stakeholder pushback',87]] },
  { word:'sales teams', name:'D. Brooks', role:'Account Executive', sync:'Synced to Salesforce ↗', skills:[['Handling a price objection',90],['Multi-threading the buying committee',86],['Closing without over-promising',93]] },
  { word:'healthcare teams', name:'N. Patel', role:'Charge Nurse', sync:'Synced to Epic ↗', skills:[['Informed consent conversation',96],['Escalating a deteriorating patient',91],['Accurate shift handoff',94]] }
];
var flipWordEl = document.getElementById('flipWord');
if (flipWordEl) {
  var pcWho = document.getElementById('pcWho');
  var pcRole = document.getElementById('pcRole');
  var pcSkills = document.getElementById('pcSkills');
  var pcSync = document.getElementById('pcSync');
  var audIdx = 0;
  function renderAudience(i){
    var d = audienceData[i];
    flipWordEl.textContent = d.word;
    pcWho.textContent = d.name;
    pcRole.textContent = d.role;
    pcSync.textContent = d.sync;
    pcSkills.innerHTML = d.skills.map(function(s){
      return '<div class="skill-row"><div class="sr-top"><span>'+s[0]+'</span><b>'+s[1]+'</b></div>'+
        '<div class="bar-track"><div class="bar-fill" style="width:'+s[1]+'%"></div></div></div>';
    }).join('');
  }
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    setInterval(function(){
      audIdx = (audIdx + 1) % audienceData.length;
      flipWordEl.classList.remove('swap');
      void flipWordEl.offsetWidth;
      flipWordEl.classList.add('swap');
      renderAudience(audIdx);
    }, 3400);
  }
}

// engine tabs (Claude / ChatGPT / Gemini) — swap the chat transcript and the whole window chrome
var CLAUDE_MARK = '<svg width="14" height="14" viewBox="0 0 24 24"><path d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" fill="#D97757"/></svg>';
var CHATGPT_MARK = '<svg width="14" height="14" viewBox="0 0 24 24"><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" fill="#0D0D0D"/></svg>';
var GEMINI_MARK = '<svg width="14" height="14" viewBox="0 0 24 24"><defs><linearGradient id="gemGrad2" x1="0" y1="0" x2="24" y2="24"><stop offset="0" stop-color="#4C8DFF"/><stop offset="1" stop-color="#D86BE0"/></linearGradient></defs><path d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81" fill="url(#gemGrad2)"/></svg>';
var engineData = [
  { id:'claude', name:'Claude', model:'Sonnet 5.5', mark:CLAUDE_MARK, accent:'#D97757',
    user: "Launch a sim for a new manager's first difficult conversation with a direct report.",
    tool: 'Used Skillwell, and 2 more tools<span class="ct-chevron">›</span>',
    bot: 'Found it. Launching "Managing Up, Managing Down": a branching conversation with a direct report on a missed deadline. It scores tone, clarity, and whether the plan actually gets agreed to.', cta: "Open in Skillwell" },
  { id:'chatgpt', name:'ChatGPT', model:'GPT-5.1', mark:CHATGPT_MARK, accent:'#2563EB',
    user: "Who on the East region team isn't job-ready for the new safety protocol yet?",
    tool: 'Worked with Skillwell for 4s',
    bot: "14 of 62 haven't cleared Safety Protocol v3. 9 have a session scheduled this week, and 5 don't. Want me to send reminders to those 5?", cta: "View in Skillwell" },
  { id:'gemini', name:'Gemini', model:'3.6 Flash', mark:GEMINI_MARK, accent:'#4C8DFF',
    user: "Show me the skill record for everyone who completed Safety Protocol v3 this month.",
    tool: 'Checked Skillwell',
    bot: "38 completed, 31 scored 90+. The 7 below threshold are flagged for a retake. Want me to schedule it?", cta: "View in Skillwell" }
];
var engineBtns = document.querySelectorAll('.engine-tab');
if (engineBtns.length) {
  var chatCardEl = document.getElementById('chatCard');
  var wbMark = document.getElementById('wbMark');
  var wbName = document.getElementById('wbName');
  var wbModel = document.getElementById('wbModel');
  var chatBody = document.getElementById('chatBody');
  var inputBar = chatCardEl.querySelector('.chat-inputbar');
  function renderEngine(i){
    var d = engineData[i];
    chatCardEl.setAttribute('data-engine', d.id);
    wbMark.innerHTML = d.mark;
    wbName.textContent = d.name;
    wbModel.textContent = d.model;
    chatBody.innerHTML =
      '<div class="chat-line user"><div class="chat-bubble user-bubble">'+d.user+'</div></div>'+
      '<div class="chat-line"><div class="chat-bubble"><div class="chat-tool"><span class="ct-badge">S</span>'+d.tool+'</div>'+d.bot+
      '<div class="chat-cta" style="background:'+d.accent+'"><svg width="12" height="12" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'+d.cta+'</div></div></div>';
    inputBar.innerHTML = 'Reply to '+d.name+'…<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }
  engineBtns.forEach(function(btn,i){
    btn.addEventListener('click', function(){
      engineBtns.forEach(function(b){ b.setAttribute('aria-selected','false'); });
      btn.setAttribute('aria-selected','true');
      renderEngine(i);
    });
  });
  renderEngine(0);
}

// magnetic cursor pull on pill CTAs
(function(){
  if (typeof window === 'undefined' || !window.matchMedia) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var mx = -1000, my = -1000, mags = [];
  function collect(){ mags = Array.prototype.slice.call(document.querySelectorAll('[data-sw-mag]')); }
  function release(el){ el._swx = 0; el._swy = 0; el.style.removeProperty('--sw-mx'); el.style.removeProperty('--sw-my'); el.style.removeProperty('--sw-s'); }
  function magnet(){
    for (var i = 0; i < mags.length; i++){
      var el = mags[i];
      if (!el.isConnected){ collect(); return; }
      var r = el.getBoundingClientRect();
      var cx = r.left + r.width / 2 - (el._swx || 0), cy = r.top + r.height / 2 - (el._swy || 0);
      var dx = mx - cx, dy = my - cy, pad = 60;
      if (Math.abs(dx) < r.width / 2 + pad && Math.abs(dy) < r.height / 2 + pad){
        var tx = Math.max(-12, Math.min(12, dx * 0.25)), ty = Math.max(-9, Math.min(9, dy * 0.3));
        el._swx = tx; el._swy = ty;
        el.style.setProperty('--sw-mx', tx.toFixed(1) + 'px');
        el.style.setProperty('--sw-my', ty.toFixed(1) + 'px');
        el.style.setProperty('--sw-s', (Math.abs(dx) < r.width / 2 && Math.abs(dy) < r.height / 2) ? '1.05' : '1');
      } else if (el._swx || el._swy){ release(el); }
    }
  }
  collect();
  window.addEventListener('mousemove', function(e){ mx = e.clientX; my = e.clientY; magnet(); }, { passive: true });
  window.addEventListener('scroll', magnet, { passive: true });
})();

// customer-stories module: duplicate each track for a seamless marquee loop, plus video popup
document.querySelectorAll('.sw-track').forEach(function (track) {
  track.setAttribute('data-dup', '');
  track.innerHTML += track.innerHTML;
});
(function () {
  var modal=document.getElementById('sw-modal'), slot=document.getElementById('sw-modal-video'); if(!modal) return;
  function embed(u){ var y=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{11})/); if(y) return 'https://www.youtube.com/embed/'+y[1]+'?autoplay=1&rel=0'; var v=u.match(/vimeo\.com\/(?:video\/)?(\d+)/); if(v) return 'https://player.vimeo.com/video/'+v[1]+'?autoplay=1'; return u; }
  function open(u){ slot.innerHTML='<iframe src="'+embed(u)+'" allow="autoplay; fullscreen" allowfullscreen></iframe>'; modal.classList.add('is-open'); document.body.style.overflow='hidden'; }
  function close(){ modal.classList.remove('is-open'); slot.innerHTML=''; document.body.style.overflow=''; }
  document.addEventListener('click', function(e){ var b=e.target.closest('.sw-tile__play[data-video]'); if(b){ open(b.getAttribute('data-video')); return; } if(e.target.closest('[data-close]')) close(); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') close(); });
})();

// use-case card GIF swap (reuses whichever real footage is assigned via data-gif).
// SW_GIFS is injected by the page template via get_asset_url(), since plain .js
// files don't get HubL-evaluated — see the small inline <script> in home.html.
if (window.SW_GIFS) {
  document.querySelectorAll('.uc-video').forEach(function(img){
    img.src = window.SW_GIFS[img.getAttribute('data-gif')] || window.SW_GIFS.avatar;
  });
}
