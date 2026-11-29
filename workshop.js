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
let openWorkshop=null;
function startWorkshop(subjectId, scratchKey){
  if(openWorkshop)openWorkshop();
  const subject=FINAL_SUBJECTS.find(s=>s.id===subjectId), bank=workshopBank[subjectId];
  const dlg=document.createElement('dialog');dlg.className='workshop';dlg.setAttribute('aria-label',subject.name+'分類練習');document.body.append(dlg);dlg.showModal();
  let paper=null,group='',set=[],index=0;
  data.practiceBook||={};const book=data.practiceBook;
  const close=()=>dlg.close();openWorkshop=close;
  dlg.addEventListener('close',()=>{paper?.close();dlg.remove();openWorkshop=null;});
  function screen(html){paper?.close();paper=null;dlg.innerHTML=`<div class="work-head"><strong>${subject.name}練習室</strong><button type="button" data-close>關閉</button></div>${html}`;dlg.querySelector('[data-close]').onclick=close;dlg.scrollTop=0;}
  if(scratchKey){screen('<h2>這一題的計算格</h2><div data-pad></div>');paper=mountPaper(dlg.querySelector('[data-pad]'),scratchKey,'grid');return;}
  function menu(){
    const groups=[...new Set(bank.map(q=>q.group))];
    const mistakes=bank.filter(q=>book[q.id]?.review);
    screen(`<h2>選擇練習分類</h2><p>共 ${bank.length} 題。先選一類練習，魔王挑戰另計升等經驗。</p><div class="work-groups">${groups.map((g,i)=>`<button data-group="${i}"><strong>${esc(g)}</strong><small>${bank.filter(q=>q.group===g).length} 題</small></button>`).join('')}${mistakes.length?`<button data-review><strong>再練上次卡住的題</strong><small>${mistakes.length} 題</small></button>`:''}</div>`);
    function begin(g,qs){group=g;set=qs;index=0;question();}
    dlg.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{const g=groups[Number(b.dataset.group)];begin(g,bank.filter(q=>q.group===g));});
    const review=dlg.querySelector('[data-review]');if(review)review.onclick=()=>begin('再練一次',mistakes);
  }
  function question(){
    const q=set[index];
    const table=q.table?`<table><caption>${esc(q.story)}</caption>${q.table.map((row,i)=>`<tr>${row.map(v=>i?`<td>${esc(v)}</td>`:`<th scope="col">${esc(v)}</th>`).join('')}</tr>`).join('')}</table>`:q.story?`<blockquote>${esc(q.story)}</blockquote>`:'';
    const options=q.options?[...q.options]:[];
    if(options.length===2 && (Number(q.id.split('-')[1])*7%11)<6)options.reverse();
    const controls=q.kind==='multi'?options.map((o,i)=>`<label class="pick"><input type="checkbox" data-check="${i}"> ${esc(o)}</label>`).join('')+'<button class="button" data-multi>核對選項</button>':q.kind==='choice'?options.map((o,i)=>`<button class="pick" data-pick="${i}">${esc(o)}</button>`).join(''):q.kind==='number'?`<label>我的答案 <input data-number inputmode="decimal" autocomplete="off"> ${esc(q.unit)}</label><button class="button" data-mark>核對算式與答案</button>`:'<button class="button" data-reveal>我寫好了，對照答案</button>';
    screen(`<button class="work-back" data-menu>‹ 回分類</button><p class="work-count">${esc(group)}　${index+1} / ${set.length}</p>${table}<div class="work-layout ${subjectId==='math'?'math-layout':''}"><section><h2>${esc(q.prompt)}</h2><p>${esc(q.hint)}</p>${q.kind==='ink'?'<div data-pad></div>':''}<div class="work-controls">${controls}</div><div data-feedback role="status"></div></section>${subjectId==='math'?'<aside data-pad></aside>':''}</div><div class="work-nav"><button data-prev ${index===0?'disabled':''}>上一題</button><button data-next>${index+1===set.length?'回到分類':'下一題'}</button></div>`);
    const pad=dlg.querySelector('[data-pad]');if(pad)paper=mountPaper(pad,q.id,subjectId==='math'?'grid':subjectId==='chi'?'han':'ruled');
    const feedback=dlg.querySelector('[data-feedback]');
    let recorded=false;
    function record(ok){if(recorded)return;recorded=true;const prev=book[q.id]||{attempts:0};book[q.id]={attempts:prev.attempts+1,firstCorrect:prev.attempts?prev.firstCorrect:ok,review:!ok};saveData();}
    function result(ok){record(ok);feedback.innerHTML=`<p><strong>${ok?'答對了':'收進再練清單'}　${esc(q.answer)}</strong><br>${esc(q.why)}</p>`;dlg.querySelectorAll('[data-pick],[data-mark],[data-multi],[data-check]').forEach(b=>b.disabled=true);}
    dlg.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>result(options[Number(b.dataset.pick)]===q.answer));
    const multi=dlg.querySelector('[data-multi]');
    if(multi)multi.onclick=()=>{const picked=[...dlg.querySelectorAll('[data-check]:checked')].map(b=>Number(b.dataset.check));if(!picked.length){feedback.textContent='請先勾選你找到證據的項目。';return;}result(picked.length===q.indices.length && q.indices.every(i=>picked.includes(i)));};
    const mark=dlg.querySelector('[data-mark]');if(mark)mark.onclick=()=>{const text=dlg.querySelector('[data-number]').value.normalize('NFKC').trim();if(!/^(?:\d+\.?\d*|\.\d+)$/.test(text)){feedback.textContent='先填入數字，再核對答案。';return;}result(Math.abs(Number(text)-Number(q.answer))<0.00001);};
    const reveal=dlg.querySelector('[data-reveal]');if(reveal)reveal.onclick=()=>{if(!paper.hasInk()){feedback.textContent='先在上面的格線手寫，再核對。';return;}reveal.disabled=true;feedback.innerHTML=`<p><strong>參考寫法　${esc(q.answer)}</strong><br>${esc(q.why)}</p><button data-self="yes">自己核對正確</button> <button data-self="no">這題想再練</button>`;feedback.querySelectorAll('[data-self]').forEach(b=>b.onclick=()=>{const ok=b.dataset.self==='yes';record(ok);feedback.textContent=ok?'已記錄手寫自評。':'已加入再練清單。';});};
    dlg.querySelector('[data-menu]').onclick=menu;dlg.querySelector('[data-prev]').onclick=()=>{index--;question();};dlg.querySelector('[data-next]').onclick=()=>{if(index+1===set.length)menu();else{index++;question();}};
  }
  menu();
}
document.addEventListener('click',event=>{const b=event.target.closest('[data-workshop]');if(b)startWorkshop(b.dataset.workshop,b.dataset.scratch);});
