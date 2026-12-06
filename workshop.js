// Independent writing sheets keep pen strokes in the tablet browser's own storage.
function mountPaper(host, key, style) {
  const isGrid=style==='grid';
  const rowHeight=22, initialRows=22, maxRows=62;
  let rows=initialRows;
  host.innerHTML=`<div class="paper-label">${style==='grid'?'計算格':style==='han'?'生字田字格':'英文書寫線'}</div><canvas class="pen-paper ${style}" width="900" height="420" aria-label="${style==='grid'?'手寫算式與草稿':'用手指或觸控筆作答'}"></canvas><div class="pen-tools">${isGrid?'<button type="button" data-extend>向下加 10 行</button>':''}<button type="button" data-undo>復原一筆</button><button type="button" data-clear>清空重寫</button></div>`;
  const canvas=host.querySelector('canvas'),ctx=canvas.getContext('2d');
  const storage='review-island-ink-v1/'+key;
  let strokes=[],pointer=null;
  try {
    const saved=JSON.parse(localStorage.getItem(storage)||'[]');
    if(isGrid && saved.format==='grid-rows-v2') {
      strokes=saved.strokes;
      rows=saved.rows;
    } else if(isGrid) {
      // Legacy notes stored vertical positions as fractions of the original canvas.
      const oldHeight=window.matchMedia('(max-width:600px)').matches?165:235;
      strokes=saved.map(line=>line.map(([x,y])=>[x,y*oldHeight]));
    } else strokes=saved;
  } catch {}
  const extend=host.querySelector('[data-extend]');
  function sizeGrid(){
    canvas.style.height=(rows*rowHeight+2)+'px';
    extend.disabled=rows>=maxRows;
  }
  if(isGrid){
    sizeGrid();
    extend.onclick=()=>{rows=Math.min(maxRows,rows+10);sizeGrid();persist();draw();};
  }
  function persist(){try{if(isGrid && (strokes.length || rows>initialRows))localStorage.setItem(storage,JSON.stringify({format:'grid-rows-v2',rows,strokes}));else if(strokes.length)localStorage.setItem(storage,JSON.stringify(strokes));else localStorage.removeItem(storage);}catch{notify('手寫暫存在畫面中，裝置儲存空間不足。');}}
  function draw(){
    const rect=canvas.getBoundingClientRect();if(!rect.width)return;
    const scale=Math.min(2,window.devicePixelRatio||1);
    canvas.width=Math.round(rect.width*scale);canvas.height=Math.round(rect.height*scale);
    ctx.setTransform(scale,0,0,scale,0,0);ctx.strokeStyle='#153c48';ctx.fillStyle='#153c48';ctx.lineWidth=2.7;ctx.lineCap='round';ctx.lineJoin='round';
    const yScale=isGrid?1:rect.height;
    for(const stroke of strokes){if(!stroke.length)continue;ctx.beginPath();
      stroke.forEach(([x,y],i)=>i?ctx.lineTo(x*rect.width,y*yScale):ctx.moveTo(x*rect.width,y*yScale));ctx.stroke();
      if(stroke.length===1){ctx.beginPath();ctx.arc(stroke[0][0]*rect.width,stroke[0][1]*yScale,1.4,0,Math.PI*2);ctx.fill();}
    }
  }
  function mark(e){const r=canvas.getBoundingClientRect();strokes[strokes.length-1].push([+(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))).toFixed(3),+(Math.max(0,Math.min(r.height,e.clientY-r.top))/(isGrid?1:r.height)).toFixed(3)]);}
  let frame=0;function schedule(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw()});}
  canvas.onpointerdown=e=>{if(pointer!==null||e.button!==0)return;e.preventDefault();pointer=e.pointerId;canvas.setPointerCapture(pointer);strokes.push([]);mark(e);schedule();};
  canvas.onpointermove=e=>{if(e.pointerId===pointer){mark(e);schedule();}};
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(e.pointerId===pointer){pointer=null;persist();}};
  host.querySelector('[data-undo]').onclick=()=>{strokes.pop();persist();draw();};
  host.querySelector('[data-clear]').onclick=()=>{strokes=[];persist();draw();};
  const resize=()=>draw();window.addEventListener('resize',resize);draw();
  return {hasInk:()=>strokes.length>0,close:()=>{window.removeEventListener('resize',resize);cancelAnimationFrame(frame);if(pointer!==null)persist();}};
}
function hasPracticed(q, book=data.practiceBook || {}) {
  return (book[q.id]?.attempts || 0) > 0;
}
function practiceTally(questions, book=data.practiceBook || {}) {
  const done = questions.filter(q => hasPracticed(q, book)).length;
  return `已練習 ${done} 題 · 未練習 ${questions.length-done} 題`;
}
function practiceBadge(q, book) {
  const done = hasPracticed(q, book);
  return `<span class="practice-badge" data-practiced="${done}">${done?'已練習':'未練習'}</span>`;
}
function examNoteMarkup(subjectId){
  if(subjectId==='social')return `<section class="exam-notes social-notes" aria-label="社會考前筆記">
    <div class="exam-notes-head"><span>🧠 考前 3 分鐘</span><h3>戰後臺灣：經濟變了，生活也跟著變</h3><p>記住「外援與建設 → 產業變化 → 城鄉生活」；答題時要用課本資料連起來。</p></div>
    <div class="note-card-grid">
      <article class="note-card note-aid"><span class="note-icon">🤝</span><h4>① 美援：重建的助力</h4><p>戰後初期，美國提供<strong>經濟與物資援助</strong>，協助臺灣復原、穩定民生並發展經濟。它是助力之一，不是所有經濟成長的唯一原因。</p><small>關鍵字：戰後援助・復原・發展</small></article>
      <article class="note-card note-plastic"><span class="note-icon">🧪</span><h4>② 塑膠：從原料到日用品</h4><p>石油化學工業提供塑膠等原料，帶動相關加工與製造，塑膠製品逐漸進入生活，也創造產業與工作機會。</p><small>因果記法：石化原料 → 塑膠加工 → 產品與工作</small></article>
      <article class="note-card note-build"><span class="note-icon">🛣️</span><h4>③ 十大建設：打好發展基礎</h4><p>交通、能源等重大建設改善基礎設施，支援產業與經濟發展。看題目時要辨認「建設項目」及它帶來的影響。</p><small>記憶口訣：路通、電足、港能運</small></article>
      <article class="note-card note-town"><span class="note-icon">🏙️</span><h4>④ 城鄉變化：工作牽動人口</h4><p>產業與工作機會改變，會影響人們通勤、遷居及居住環境；要分清城市與鄉村各自的變化，別用一地代替全臺。</p><small>答題箭頭：產業 → 工作 → 人口移動 → 生活</small></article>
    </div>
    <div class="note-memory"><b>🎯 一句記牢</b><p>「援助幫復原、建設鋪道路、產業添工作，城鄉跟著變。」</p><b>考題提醒</b><p>先看年份、地點、對象和單位；資料只說某地，就不要擴大成全臺。寫影響時用「因為……所以……」補上證據。</p></div>
  </section>`;
  if(subjectId==='science')return `<section class="exam-notes science-notes" aria-label="自然考前筆記">
    <div class="exam-notes-head"><span>🧠 考前 3 分鐘</span><h3>動物大解密：看構造，說功能，找證據</h3><p>自然題不靠猜心情：把看得到的構造、動作和實驗結果說清楚。</p></div>
    <div class="note-flow" aria-label="解題三步驟"><div><b>👀 看構造</b><small>骨、肌肉、關節／鰓、肺</small></div><i>→</i><div><b>🏃 看動作</b><small>蹬、擺、彎／吸氣、換氣</small></div><i>→</i><div><b>🔎 找證據</b><small>觀察紀錄或公平比較</small></div></div>
    <div class="note-card-grid">
      <article class="note-card note-body"><span class="note-icon">🦴</span><h4>① 運動：肌肉拉骨頭</h4><p><strong>骨骼</strong>支撐身體；<strong>肌肉收縮</strong>會拉動骨骼；<strong>關節</strong>是骨骼活動、轉動的地方。手肘彎曲時，前臂繞手肘活動。</p><small>口訣：肌肉拉、骨骼動、關節轉</small></article>
      <article class="note-card note-breath"><span class="note-icon">🐟</span><h4>② 呼吸：先認動物，再找器官</h4><p>魚以<strong>鰓</strong>從水中取得氧；人和鯨等哺乳類用<strong>肺</strong>呼吸空氣。住在水裡不代表一定用鰓，記得看動物類別與換氣方式。</p><small>辨認：魚→鰓；鯨→肺、浮出水面換氣</small></article>
      <article class="note-card note-evidence"><span class="note-icon">🔬</span><h4>③ 觀察 ≠ 推測</h4><p>「一分鐘抓食物四次」是可記錄的觀察；「牠很開心」是推測。構造能提出功能想法，但答案不可超過觀察證據。</p><small>答題句型：我觀察到＿＿，所以推測＿＿可能有助於＿＿。</small></article>
      <article class="note-card note-test"><span class="note-icon">⚖️</span><h4>④ 公平實驗：只改一個條件</h4><p>比較鳥喙工具時，固定食物、時間與操作方式，只更換工具；每種多做幾次並記錄結果，才比較可靠。</p><small>口訣：改一項、固定其他、多做記錄</small></article>
    </div>
    <div class="note-memory"><b>🎯 一句記牢</b><p>「先看身體構造，再看怎麼動；觀察當證據，推論不超線。」</p><b>常見陷阱</b><p>不要把人的呼吸方式套給所有動物；不要把猜測寫成觀察；比較實驗不能同時換好幾個條件。</p></div>
  </section>`;
  return '';
}
let openWorkshop=null;
function practiceReward(result,fresh){
  if(!result.earned)return '';
  if(!result.level)return `<p>本題 +${result.earned} XP</p>`;
  const {level,remaining,leveled}=result;
  const end=100-remaining;
  const start=result.beforeProgress??Math.max(0,end-result.earned);
  const [threshold,icon,title]=adventureBadge(level);
  let celebration='';
  if(leveled){
    const badge=threshold>(result.previousLevel??level-1)?`獲得徽章 · ${title}`:title;
    celebration=`<div class="rank-reveal"><span class="rank-medal" aria-hidden="true">${icon}</span><div><small>${badge}</small><strong>升到 Lv.${level} 了！</strong><p>${esc(practiceEncouragement(level))}</p></div></div>`;
  }
  const bonus=result.bonus?` · 魔王戰 +${result.bonus} XP`:'';
  return `<div class="quest-reward ${leveled?'promotion':''} ${fresh?'fresh':''}" style="--start:${start}%;--end:${end}%">${celebration}<div class="reward-numbers"><b>本題 +${result.earned} XP${bonus}</b><span>Lv.${level}</span></div><div class="reward-track" role="progressbar" aria-label="本級經驗值" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${end}"><i></i></div><small>距離 Lv.${level+1} 還差 ${remaining} XP</small></div>`;
}
function startWorkshop(subjectId, mode='practice'){
  openWorkshop?.();
  const subject=FINAL_SUBJECTS.find(s=>s.id===subjectId), bank=workshopBank[subjectId];
  const dlg=document.createElement('dialog');dlg.className='workshop';dlg.setAttribute('aria-label',subject.name+'學習室');document.body.append(dlg);dlg.showModal();
  let paper=null,group='',set=[],index=0,records={};
  const boss=mode==='boss';
  data.practiceBook||={};
  const book=data.practiceBook;
  const close=()=>dlg.close();openWorkshop=close;
  dlg.addEventListener('close',()=>{paper?.close();dlg.remove();if(openWorkshop===close)openWorkshop=null;});
  function screen(html){
    paper?.close();paper=null;
    dlg.innerHTML=`<div class="work-head"><strong>${subject.name}學習室</strong><button type="button" data-close>關閉</button></div>${html}`;
    dlg.querySelector('[data-close]').onclick=close;dlg.scrollTop=0;
  }
  function begin(g,qs){group=g;set=qs;records={};index=0;question();}
  function lessons(){
    const wordGroups=subjectId==='chi'?writingLessons.map(([name,entries,chars])=>`<details><summary>${esc(name)}生字</summary><p class="lesson-words">${entries.split(' ').map((entry,i)=>{const [word,sound]=entry.split('/');return `<span><b>${chars[i]}</b> ${esc(sound)}・${esc(word)}</span>`}).join('')}</p></details>`).join(''):'';
    screen(`<h2>${subject.name}教學</h2><p>${esc(subject.scope)}</p><div class="atlas-menu" aria-label="選擇教學主題">${Object.entries(lessonAtlas[subjectId]).map(([key,lesson],i)=>`<button type="button" data-topic-pick="${key}" aria-pressed="${i===0}">${esc(lesson[0])}</button>`).join('')}</div><div data-topic-view>${atlasMarkup(subjectId,Object.keys(lessonAtlas[subjectId])[0])}</div>${wordGroups}${examNoteMarkup(subjectId)}<details><summary>本單元其他重點</summary>${subject.teach.map(([t,p])=>`<h3>${esc(t)}</h3><p>${esc(p)}</p>`).join('')}</details><button class="button" data-to-practice>學完了，選分類練習</button>`);
    dlg.querySelectorAll('[data-topic-pick]').forEach(button=>button.onclick=()=>{
      dlg.querySelectorAll('[data-topic-pick]').forEach(option=>option.setAttribute('aria-pressed',String(option===button)));
      dlg.querySelector('[data-topic-view]').innerHTML=atlasMarkup(subjectId,button.dataset.topicPick);
    });
    dlg.querySelector('[data-to-practice]').onclick=menu;
  }
  function menu(){
    const groups=[...new Set(bank.map(q=>q.group))], mistakes=bank.filter(q=>book[q.id]?.review), corrected=bank.filter(q=>book[q.id]?.wrongHistory?.length && !book[q.id]?.review);
    if(subjectId==='chi')groups.sort((a,b)=>Number(b.startsWith('課文與語文'))-Number(a.startsWith('課文與語文')));
    const batches=groups.map(g=>bank.filter(q=>q.group===g));
    const cards=batches.map((batch,i)=>{
      const remaining=batch.filter(q=>!hasPracticed(q,book)).length;
      const action=remaining===0?'本組已完成 · 再練一次':remaining===batch.length?'開始練習':'接著練未練習的題目';
      const rows=batch.map(q=>`<li><span>${esc(q.prompt)}</span>${practiceBadge(q,book)}</li>`).join('');
      return `<div class="practice-group"><button data-group="${i}"><strong>${esc((subjectId==='chi' && batch[0].kind==='ink'?'生字手寫｜':'')+groups[i])}</strong><small>${practiceTally(batch,book)}</small><span>${action}</span></button><details><summary>查看每題進度</summary><ol>${rows}</ol></details></div>`;
    });
    const wrongRows=mistakes.map(q=>{const r=book[q.id].wrongHistory?.at(-1);return `<li><b>${esc(q.prompt)}</b><p>上次錯誤答案：<span class="answer-error">${esc((r?.picks||[]).join('、')||'手寫題，請比對參考寫法')}</span></p><p>正確答案：${esc(q.answer)}${esc(q.unit||'')}</p><p>解題提醒：${esc(q.why)}</p></li>`}).join('');
    screen(`<h2>選擇練習分類</h2><button data-teach>先看${subject.name}教學</button><section class="wrong-practice"><h3>🧭 錯題練習｜待訂正 ${mistakes.length} 題</h3>${mistakes.length?`<ol>${wrongRows}</ol><button data-review>開始錯題練習（${mistakes.length} 題）</button>`:'<p>目前沒有待訂正錯題，繼續挑戰新題吧！</p>'}${corrected.length?`<details><summary>查看已訂正題目（${corrected.length}）</summary><ul>${corrected.map(q=>`<li>${esc(q.prompt)} — 已訂正</li>`).join('')}</ul></details>`:''}</section><div class="work-groups">${cards.join('')}</div>`);
    dlg.querySelector('[data-teach]').onclick=lessons;
    dlg.querySelectorAll('[data-group]').forEach(button=>button.onclick=()=>{
      const i=Number(button.dataset.group),batch=batches[i];
      const remaining=batch.filter(q=>!hasPracticed(q,book));
      begin(groups[i],remaining.length?remaining:batch);
    });
    const review=dlg.querySelector('[data-review]');if(review)review.onclick=()=>begin('再練一次',mistakes);
  }
  function question(){
    const q=set[index], options=q.options?[...q.options]:[];
    if(options.length===2 && (Number(q.id.split('-')[1])*7%11)<6)options.reverse();
    const story=subjectId==='social' && q.story ? `自編練習｜${q.story}` : q.story;
    const table=q.table?`<table><caption>${esc(story)}</caption>${q.table.map((row,i)=>`<tr>${row.map(v=>i?`<td>${esc(v)}</td>`:`<th scope="col">${esc(v)}</th>`).join('')}</tr>`).join('')}</table>`:q.story?`<blockquote>${esc(story)}</blockquote>`:'';
    let controls='';
    if(q.kind==='choice'||q.kind==='multi')controls=options.map((o,i)=>`<label class="pick"><input name="work-answer" type="${q.kind==='multi'?'checkbox':'radio'}" value="${i}"> ${esc(o)}</label>`).join('');
    if(q.kind==='text')controls=`<label>填入答案 <input data-text maxlength=40 autocomplete="off" placeholder="請填寫"></label>`;
    if(q.kind==='number')controls=`<label>我的答案 <input data-number inputmode="decimal" autocomplete="off"> ${esc(q.unit)}</label>`;
    screen(`${boss?'':'<button data-menu>‹ 回分類</button>'}<p class="work-count">${esc(group)}${boss?`　｜　${esc(q.examSection||'選擇題')}`:''}　${index+1} / ${set.length}</p><h2 class="practice-prompt">${esc(q.prompt)} ${practiceBadge(q,book)}</h2>${table}<details class="question-lesson"><summary>看這題的教學</summary>${q.skill && subjectId==='chi' ? `<p><b>本題線索</b>　${esc(q.why)}</p>` : q.geometry ? geometryLesson(q) : atlasMarkup(subjectId,pickScene(subjectId,q))}</details><div class="work-layout ${subjectId==='math'?'math-layout':''}"><section><p>${esc(q.hint)}</p>${q.kind==='ink'?'<div data-pad></div>':''}<div class="work-controls">${controls}<button class="button" data-confirm>確認作答${q.kind==='ink'?'，對照寫法':''}</button></div><div data-feedback role="status"></div><div class="work-nav"><button data-prev ${index?'':'disabled'}>上一題</button><button data-next disabled>${index+1===set.length?(boss?'看戰績':'查看練習結果'):'下一題'}</button></div></section>${subjectId==='math'?'<aside data-pad></aside>':''}</div>`);
    const pad=dlg.querySelector('[data-pad]');
    if(pad)paper=mountPaper(pad,boss?'boss-'+subjectId+'-'+(subjectId==='math'?index:q.id):q.id,subjectId==='math'?'grid':subjectId==='chi'?'han':'ruled');
    const feedback=dlg.querySelector('[data-feedback]'), confirm=dlg.querySelector('[data-confirm]'), next=dlg.querySelector('[data-next]');
    const inputs=[...dlg.querySelectorAll('[name="work-answer"]')], number=dlg.querySelector('[data-number]'), textAnswer=dlg.querySelector('[data-text]');
    function show(r,fresh=false){
      dlg.querySelector('.practice-prompt .practice-badge').outerHTML=practiceBadge(q,book);
      inputs.forEach(input=>{const v=options[Number(input.value)];input.checked=r.picks.includes(v);input.disabled=true;});
      if(number){number.value=r.picks[0];number.disabled=true;}
      if(textAnswer){textAnswer.value=r.picks[0]||'';textAnswer.disabled=true;textAnswer.classList.toggle('answer-error',!r.ok);}
      confirm.disabled=true;next.disabled=false;
      feedback.dataset.result=r.ok?'correct':'wrong';
      if(number)number.classList.toggle('answer-error',!r.ok);
      const correctChoices=q.kind==='multi'?q.indices.map(i=>q.options[i]):[q.answer];
      for(const input of inputs){
        input.closest('label').classList.toggle('answer-error',input.checked && !correctChoices.includes(options[Number(input.value)]));
      }
      const wrong=r.picks.filter(v=>!q.indices?.some(i=>q.options[i]===v));
      let diff=q.kind==='multi'?`多選了：${wrong.join('、')||'無'}。漏選了：${q.indices.map(i=>q.options[i]).filter(v=>!r.picks.includes(v)).join('、')||'無'}。`:`你的答案是「${r.picks.join('、')}${q.unit||''}」。`;
      if(q.kind==='text')diff=`你的填答是「${r.picks[0]||'（未填）'}」。`;
      if(q.kind==='ink')diff='把自己的寫法和下面的參考答案逐字對照，再練一次。';
      const complete=index===set.length-1 && set.every(item=>records[item.id]);
      const banner=complete?'<div class="practice-complete"><strong>✓ 本組練習完成</strong></div>':'';
      feedback.innerHTML=`${banner}<p class="result-heading"><strong>${r.ok?'✓ 答對了':'✕ 答錯了，再試一次'}</strong></p>${r.ok?'':`<p class="answer-error">${esc(diff)}</p>`}<p><b>${q.kind==='ink'?'參考寫法':'正確答案'}</b>　${esc(q.answer)}${esc(q.unit||'')}</p><p><b>解題方法</b>　${esc(q.why)}</p>${practiceReward(r,fresh)}`;
    }
    function finish(ok,picks){
      if(records[q.id])return;
      const before=data.finalXp||0;
      const previousLevel=Math.floor(before/100)+1;
      const earned=earnPracticeXp(q.id);
      const result={ok,picks,earned};records[q.id]=result;
      const prev=book[q.id]||{attempts:0};
      const wrongHistory=prev.wrongHistory||[];
      if(!ok)wrongHistory.push({picks:[...picks],at:new Date().toISOString()});
      book[q.id]={...prev,attempts:prev.attempts+1,firstCorrect:prev.attempts?prev.firstCorrect:ok,review:!ok,wrongHistory,...(ok&&prev.review?{correctedAt:new Date().toISOString()}: {})};
      if(boss && index===set.length-1){
        const p=data.finalProgress[subjectId];p.examRawScore=set.filter(item=>records[item.id]?.ok).length;p.examTotal=set.length;p.score=Math.floor(p.examRawScore*10/set.length);p.submitted=true;p.bestScore=Math.max(p.bestScore||0,p.score);
      }
      renderFinalReview();
      result.level=Math.floor(data.finalXp/100)+1;
      result.remaining=100-data.finalXp%100;
      result.leveled=result.level>previousLevel;
      result.previousLevel=previousLevel;
      result.beforeProgress=before%100;
      result.bonus=Math.max(0,data.finalXp-before-earned);
      saveData();show(result,true);
      feedback.scrollIntoView({block:'nearest'});
    }
    confirm.onclick=()=>{
      if(q.kind==='ink'){
        if(!paper.hasInk()){feedback.textContent='先在格子裡寫下你的答案。';return;}
        confirm.disabled=true;feedback.innerHTML=`<p><b>參考寫法　${esc(q.answer)}</b></p><p>${esc(q.why)}</p><button data-yes>自己核對正確</button> <button data-no>這題想再練</button>`;
        feedback.querySelector('[data-yes]').onclick=()=>finish(true,[]);feedback.querySelector('[data-no]').onclick=()=>finish(false,[]);feedback.scrollIntoView({block:'nearest'});return;
      }
      if(textAnswer){
        const value=textAnswer.value.normalize('NFKC').replace(/[\s，。、「」！？：；,.!?]/g,'');
        if(!value){feedback.textContent='請先填入答案，再確認作答。';return;}
        const accepted=(q.accepted||[q.answer]).map(item=>String(item).normalize('NFKC').replace(/[\s，。、「」！？：；,.!?]/g,''));
        finish(accepted.includes(value),[textAnswer.value.trim()]);return;
      }
      if(number){
        const text=number.value.normalize('NFKC').trim();
        if(!/^(?:\d+\.?\d*|\.\d+)$/.test(text)){feedback.textContent='請先填入數字，再確認作答。';return;}
        finish(Math.abs(Number(text)-Number(q.answer))<0.00001,[text]);return;
      }
      const picks=inputs.filter(i=>i.checked).map(i=>options[Number(i.value)]);
      if(!picks.length){feedback.textContent='請先選答案，再按確認作答。';return;}
      const answers=q.kind==='multi'?q.indices.map(i=>q.options[i]):[q.answer];
      finish(picks.length===answers.length && answers.every(v=>picks.includes(v)),picks);
    };
    if(records[q.id])show(records[q.id]);
    else if(boss && Number.isInteger(data.finalProgress[subjectId].answers?.[index])){const draft=inputs[data.finalProgress[subjectId].answers[index]];if(draft)draft.checked=true;}
    const navigate=i=>{index=i;if(boss){data.finalProgress[subjectId].round.index=i;saveData();}question();};
    dlg.querySelector('[data-prev]').onclick=()=>navigate(index-1);
    next.onclick=()=>{
      if(index+1<set.length){navigate(index+1);return;}
      if(!boss){
        const retry=set.filter(q=>book[q.id]?.review);
        screen(`<h2 class="practice-complete">✓ 本組練習完成</h2><p>${esc(group)} · 這次完成 ${set.length} 題</p><p>${retry.length?'還有 '+retry.length+' 題可以再練一次。':'這次的題目都已核對完成。'}</p>${retry.length?'<button data-again>再練這次卡住的題</button>':''} <button data-return>回練習分類</button>`);
        dlg.querySelector('[data-return]').onclick=menu;
        const again=dlg.querySelector('[data-again]');if(again)again.onclick=()=>begin('再練一次',retry);
        return;
      }
      const p=data.finalProgress[subjectId];screen(`<h2>${subject.name}魔王戰績</h2><p>本次 ${p.examRawScore} / ${p.examTotal} 題答對，歷來掌握度最佳 ${p.bestScore} / 10。</p><button data-done>回冒險地圖</button>`);dlg.querySelector('[data-done]').onclick=close;
    };
    const back=dlg.querySelector('[data-menu]');if(back)back.onclick=menu;
  }
  if(boss){
    const p=data.finalProgress[subjectId]||={};
    if(['chi','science','social'].includes(subjectId)){
      if(p.submitted||!p.round||!Array.isArray(p.round.questionIds)||p.round.questionIds.length!==20){p.round={index:0,records:{},questionIds:newSubjectExam(subjectId).map(q=>q.id)};p.submitted=false;}
      group=subject.name+'期末考';set=p.round.questionIds.map(id=>bank.find(q=>q.id===id));
    }else{
      if(p.submitted||!p.round){if(p.submitted)p.answers={};p.round={index:0,records:{}};p.submitted=false;}
      group='魔王挑戰';set=bank.filter(q=>q.group==='綜合複習・魔王題解析');
    }
    index=p.round.index;records=p.round.records;saveData();question();
  }else if(mode==='teach')lessons();else menu();
}
document.addEventListener('click',event=>{
  const b=event.target.closest('[data-workshop],[data-boss],[data-lessons]');if(!b)return;
  if(b.dataset.boss)startWorkshop(b.dataset.boss,'boss');
  else if(b.dataset.lessons)startWorkshop(b.dataset.lessons,'teach');
  else startWorkshop(b.dataset.workshop);
});


