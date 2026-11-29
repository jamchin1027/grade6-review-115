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
const workedLessons = {
  chi: [
    ['看部件寫生字','先讀整個詞，從詞義決定要寫的字，再看部件占哪一格。','「抉擇」是做出選擇。「抉」左邊是提手旁，右邊是「夬」。先寫窄的左半，再寫右半。','遮住字形，念一次詞語再寫，最後對照部件。'],
    ['回到文章找證據','先圈題目問的是原因、結果，還是作者的想法。','「他試了三次，終於解開繩結。」如果問怎麼知道他有耐心，可以引用「試了三次」。','回答時指出哪句話支持你的想法。']
  ],
  english: [
    ['點餐時怎麼問和答','問想吃什麼，用 What would you like to eat? 回答用 I’d like 加食物。','店員問 What would you like to eat? 客人答 I’d like some rice, please. 如果改問飲料，把 eat 換成 drink。','先找 eat 或 drink，再選食物或飲料。'],
    ['數量、拼字和完整句','把量詞和食物當成一組來寫。先寫數字，再選量詞，接 of 和食物。','一碗麵寫 a bowl of noodles。兩碗要把 bowl 改成 bowls，寫 two bowls of noodles。','拼完逐字讀，再檢查量詞的單複數。']
  ],
  math: [
    ['比與分配','先把兩個量依題意排好，統一單位，再算一份是多少。','紅球和藍球的比是 2：3，共 20 顆。總共 5 份，20 ÷ 5＝4。紅球占 2 份，所以有 8 顆。','藍球有 12 顆。8＋12＝20，8：12 也能化成 2：3。'],
    ['扇形的弧長、周長和面積','先求整個圓，再乘上圓心角占 360° 的比例。','半徑 10 公分、圓心角 180°，弧長是 2 × 3.14 × 10 ÷ 2＝31.4 公分。若求面積，算 3.14 × 10 × 10 ÷ 2＝157 平方公分。','若題目問扇形周長，還要把兩條半徑加到弧長上。']
  ],
  social: [
    ['讀懂就業比例','找出統計的地點、對象、年份，再看百分比的分母。','某鎮有 800 名就業者，其中 25% 從事農業。800 × 0.25＝200，所以有 200 名就業者從事農業。','如果題目改問全鎮居民，你還需要全鎮人口的資料。'],
    ['用事件解釋城鄉變化','把事情排成先後，再說出中間發生了什麼。','村裡新設加工廠，增加工作機會，鄰村居民開始搭車來上班。這段訪談能說明通勤需求增加。','若要推論居民搬家，另找遷入或住址變更的紀錄。']
  ],
  science: [
    ['從觀察走到推論','把看得到、量得到的現象寫在第一句，再寫可能的解釋。','影片中鴨的腳向後划，身體向前移，這是觀察。腳划水可能幫助前進，這是依觀察提出的解釋。','換一段影片，檢查腳划動時身體是否也向前移。'],
    ['比較構造和功能','先找要比較的構造，再讓食物、時間等其他條件一致。','模擬鳥喙時，用筷子和湯匙各取米粒 20 秒，記錄每次取到幾粒。比較數據前，先確認兩次用的是同一種米粒。','結論要寫出條件，例如「在這種食物和時間下」。']
  ]
};
function workedExample(subject, question) {
  const group=question?.group||'';
  const topic=group+' '+(question?.prompt||'');
  const secondary={chi:!question?.answer||question.kind!=='ink',english:/量詞|拼字|碗|杯|piece|bowl|glass/i.test(topic),math:/扇形|弧長|半圓|圓周|半徑|直徑/.test(topic),social:/因果|排序|產業分工|城鄉|工業轉變/.test(topic),science:/實驗|模型|構造|對照/.test(topic)};
  return workedLessons[subject][secondary[subject]?1:0];
}
function lessonMarkup(lesson){
  return `<article class="worked-example"><h3>${esc(lesson[0])}</h3><p>${esc(lesson[1])}</p><h4>跟著做一次</h4><p>${esc(lesson[2])}</p><h4>自己檢查</h4><p>${esc(lesson[3])}</p></article>`;
}

let openWorkshop=null;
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
    screen(`<h2>${subject.name}教學</h2><p>${esc(subject.scope)}</p>${workedLessons[subjectId].map(lessonMarkup).join('')}${wordGroups}<details><summary>本單元其他重點</summary>${subject.teach.map(([t,p])=>`<h3>${esc(t)}</h3><p>${esc(p)}</p>`).join('')}</details><button class="button" data-to-practice>學完了，選分類練習</button>`);
    dlg.querySelector('[data-to-practice]').onclick=menu;
  }
  function menu(){
    const groups=[...new Set(bank.map(q=>q.group))], mistakes=bank.filter(q=>book[q.id]?.review);
    screen(`<h2>選擇練習分類</h2><button data-teach>先看${subject.name}教學</button><div class="work-groups">${groups.map((g,i)=>`<button data-group="${i}"><strong>${esc(g)}</strong><small>${bank.filter(q=>q.group===g).length} 題</small></button>`).join('')}${mistakes.length?`<button data-review>再練上次卡住的題（${mistakes.length} 題）</button>`:''}</div>`);
    dlg.querySelector('[data-teach]').onclick=lessons;
    dlg.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{const g=groups[Number(b.dataset.group)];begin(g,bank.filter(q=>q.group===g));});
    const review=dlg.querySelector('[data-review]');if(review)review.onclick=()=>begin('再練一次',mistakes);
  }
  function question(){
    const q=set[index], options=q.options?[...q.options]:[];
    if(options.length===2 && (Number(q.id.split('-')[1])*7%11)<6)options.reverse();
    const table=q.table?`<table><caption>${esc(q.story)}</caption>${q.table.map((row,i)=>`<tr>${row.map(v=>i?`<td>${esc(v)}</td>`:`<th scope="col">${esc(v)}</th>`).join('')}</tr>`).join('')}</table>`:q.story?`<blockquote>${esc(q.story)}</blockquote>`:'';
    let controls='';
    if(q.kind==='choice'||q.kind==='multi')controls=options.map((o,i)=>`<label class="pick"><input name="work-answer" type="${q.kind==='multi'?'checkbox':'radio'}" value="${i}"> ${esc(o)}</label>`).join('');
    if(q.kind==='number')controls=`<label>我的答案 <input data-number inputmode="decimal" autocomplete="off"> ${esc(q.unit)}</label>`;
    screen(`${boss?'':'<button data-menu>‹ 回分類</button>'}<p class="work-count">${esc(group)}　${index+1} / ${set.length}</p><h2>${esc(q.prompt)}</h2>${table}<details class="question-lesson"><summary>看這題的教學</summary>${lessonMarkup(workedExample(subjectId,q))}</details><div class="work-layout ${subjectId==='math'?'math-layout':''}"><section><p>${esc(q.hint)}</p>${q.kind==='ink'?'<div data-pad></div>':''}<div class="work-controls">${controls}<button class="button" data-confirm>確認作答${q.kind==='ink'?'，對照寫法':''}</button></div><div data-feedback role="status"></div><div class="work-nav"><button data-prev ${index?'':'disabled'}>上一題</button><button data-next disabled>${index+1===set.length?(boss?'看戰績':'完成練習'):'下一題'}</button></div></section>${subjectId==='math'?'<aside data-pad></aside>':''}</div>`);
    const pad=dlg.querySelector('[data-pad]');
    if(pad)paper=mountPaper(pad,boss?'boss-math-'+index:q.id,subjectId==='math'?'grid':subjectId==='chi'?'han':'ruled');
    const feedback=dlg.querySelector('[data-feedback]'), confirm=dlg.querySelector('[data-confirm]'), next=dlg.querySelector('[data-next]');
    const inputs=[...dlg.querySelectorAll('[name="work-answer"]')], number=dlg.querySelector('[data-number]');
    function show(r){
      inputs.forEach(input=>{const v=options[Number(input.value)];input.checked=r.picks.includes(v);input.disabled=true;});
      if(number){number.value=r.picks[0];number.disabled=true;}
      confirm.disabled=true;next.disabled=false;
      const wrong=r.picks.filter(v=>!q.indices?.some(i=>q.options[i]===v));
      let diff=q.kind==='multi'?`多選了：${wrong.join('、')||'無'}。漏選了：${q.indices.map(i=>q.options[i]).filter(v=>!r.picks.includes(v)).join('、')||'無'}。`:`你的答案是「${r.picks.join('、')}${q.unit||''}」。`;
      if(q.kind==='ink')diff='把自己的寫法和下面的參考答案逐字對照，再練一次。';
      feedback.innerHTML=`<p><strong>${r.ok?'答對了':'這題再練一次'}</strong></p>${r.ok?'':`<p>${esc(diff)}</p>`}<p><b>${q.kind==='ink'?'參考寫法':'正確答案'}</b>　${esc(q.answer)}${esc(q.unit||'')}</p><p><b>解題方法</b>　${esc(q.why)}</p>${r.earned?'<p>本題獲得 4 XP</p>':''}`;
    }
    function finish(ok,picks){
      if(records[q.id])return;
      const earned=earnPracticeXp(q.id);
      const result={ok,picks,earned};records[q.id]=result;
      const prev=book[q.id]||{attempts:0};book[q.id]={attempts:prev.attempts+1,firstCorrect:prev.attempts?prev.firstCorrect:ok,review:!ok};
      if(boss && index===set.length-1){
        const p=data.finalProgress[subjectId];p.score=set.filter(item=>records[item.id]?.ok).length;p.submitted=true;p.bestScore=Math.max(p.bestScore||0,p.score);
      }
      renderFinalReview();saveData();show(result);
      feedback.scrollIntoView({block:'nearest'});
    }
    confirm.onclick=()=>{
      if(q.kind==='ink'){
        if(!paper.hasInk()){feedback.textContent='先在格子裡寫下你的答案。';return;}
        confirm.disabled=true;feedback.innerHTML=`<p><b>參考寫法　${esc(q.answer)}</b></p><p>${esc(q.why)}</p><button data-yes>自己核對正確</button> <button data-no>這題想再練</button>`;
        feedback.querySelector('[data-yes]').onclick=()=>finish(true,[]);feedback.querySelector('[data-no]').onclick=()=>finish(false,[]);feedback.scrollIntoView({block:'nearest'});return;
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
      if(!boss){menu();return;}
      const p=data.finalProgress[subjectId];screen(`<h2>${subject.name}魔王戰績</h2><p>本次 ${p.score} / ${set.length} 題答對，歷來最佳 ${p.bestScore} / ${set.length}。</p><button data-done>回冒險地圖</button>`);dlg.querySelector('[data-done]').onclick=close;
    };
    const back=dlg.querySelector('[data-menu]');if(back)back.onclick=menu;
  }
  if(boss){
    const p=data.finalProgress[subjectId]||={};
    if(p.submitted||!p.round){if(p.submitted)p.answers={};p.round={index:0,records:{}};p.submitted=false;}
    group='魔王挑戰';set=bank.filter(q=>q.group==='綜合複習・魔王題解析');index=p.round.index;records=p.round.records;saveData();question();
  }else if(mode==='teach')lessons();else menu();
}
document.addEventListener('click',event=>{
  const b=event.target.closest('[data-workshop],[data-boss],[data-lessons]');if(!b)return;
  if(b.dataset.boss)startWorkshop(b.dataset.boss,'boss');
  else if(b.dataset.lessons)startWorkshop(b.dataset.lessons,'teach');
  else startWorkshop(b.dataset.workshop);
});
