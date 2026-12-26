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
      <article class="note-card note-build"><span class="note-icon">🛣️</span><h4>③ 十大建設：六交通、三重工、一能源</h4><p>1970 年代推動十項大型工程，目的在補強交通、重工業與能源基礎。不要只背名稱，要能把「項目 → 解決什麼需要」配起來。</p><small>總口訣：六交通（路、鐵、港、空）＋三重工（鋼、船、石化）＋一能源（核電）＝10</small></article>
    <section class="history-link-guide"><h4>🧩 把第三單元串成一條發展線</h4>
      <div class="history-step"><b>戰後初期｜美援與復原</b><p>「美援」是美國提供的援助，不是「美元」的同義詞。課本例子會提到棉花、小麥等物資、資金或設備；要沿著資料看它如何進入生產或生活。例如：棉花 → 紡紗 → 織布。不能看到一筆援助，就說所有產業都只靠它發展。</p></div>
      <div class="history-step"><b>1950 年代起｜塑膠工業的例子</b><p>政府為塑膠工業計畫申請美援，民間企業投入資金設廠；原料廠生產塑膠粉等原料，加工廠再做成水管等用品。記清楚不同角色：政府協助推動、援助提供資源、企業投資生產、加工廠製成用品。</p><div class="history-arrow">美援／設備＋民間投資 → 生產塑膠原料 → 加工成水管等用品 → 進入生活</div></div>
      <div class="history-step"><b>1970 年代｜十大建設與產業基礎</b><p>十大建設涵蓋交通、重工業和能源。交通方便人貨運輸，鋼鐵、造船、石化建立工業生產能力，電力支援工業與生活。它和早期塑膠工業有先後，也有產業發展上的關聯，不要把所有建設都說成同一項或同一年完成。</p></div>
      <div class="history-step"><b>比較不同時期的產業與城鄉變化</b><p>加工出口區的「加工」是製造或組裝，「出口」是把商品賣到國外；科技園區則帶動研發與高科技工作。工作機會會影響通勤、遷居、交通與居住需求。城鄉不是單向依賴：城市與鄉村會交換農產品、設備、勞力和服務。</p></div>
      <p class="note-memory-tip"><b>年代順序：</b>1950 年代美援／塑膠工業起步 → 1966 年高雄加工出口區成立 → 1970 年代十大建設 → 1980 年新竹科學園區成立（依課本資料判讀，勿把「先後」直接當成唯一因果）。</p>
    </section>
    <section class="note-project-guide" aria-label="十大建設逐項記憶"><h4>🗺️ 十大建設逐項記清楚</h4>
      <h5>🚚 交通建設｜6 項：讓人、貨更容易往來</h5><ol class="project-list">
       <li><b>中山高速公路</b><span>連接西部南北，讓公路客貨運更快速。</span></li>
       <li><b>鐵路電氣化</b><span>改善西部幹線鐵路運輸，提升列車運輸能力。</span></li>
       <li><b>北迴鐵路</b><span>連接宜蘭（蘇澳新）與花蓮，讓東部鐵路接入路網。</span></li>
       <li><b>桃園中正國際機場</b><span>當時名稱為中正國際機場，今為桃園國際機場；提供國際航空客貨運。</span></li>
       <li><b>臺中港</b><span>增加中部海運港口，支援貨物進出口與運輸。</span></li>
       <li><b>蘇澳港</b><span>建設東北部港口，增加海運與港埠服務。</span></li>
      </ol>
      <h5>🏭 重工業建設｜3 項：建立工業生產基礎</h5><ol class="project-list project-three">
       <li><b>大煉鋼廠（中國鋼鐵公司）</b><span>生產鋼材，供機械、建設等產業使用。</span></li>
       <li><b>大造船廠（中國造船公司）</b><span>發展造船能力，也帶動鋼鐵、機械等相關工業需求。</span></li>
       <li><b>石油化學工業</b><span>製造石化原料，供塑膠及其他化學材料加工使用。</span></li>
      </ol>
      <h5>⚡ 能源建設｜1 項：供應發展所需能源</h5><ol class="project-list project-one"><li><b>核能發電廠</b><span>增加發電來源，回應工業與生活用電需求。</span></li></ol>
      <p class="note-memory-tip"><b>配對快想：</b>貨車走高速公路＝陸運；火車去花蓮＝北迴鐵路；船出港＝臺中港／蘇澳港；工廠要鋼＝煉鋼廠；塑膠原料＝石化工業；工廠用電＝能源建設。</p>
    </section>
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
    <section class="science-detail-guide"><h4>📖 把自然觀念真的弄懂</h4>
      <details open><summary>一、動物怎麼運動？從身體部位追到移動方向</summary><div class="science-detail-grid"><p><b>共同概念</b><br>骨骼支撐身體；肌肉收縮會拉動骨骼；關節讓骨骼能彎曲或轉動。肌肉不是把骨頭「推長」，而是透過收縮拉動骨骼。</p><p><b>看動物的方法</b><br>兔：後腳蹬地，身體向前跳；魚：尾部擺動，身體向前游；蛇：軀幹彎曲並以身體與地面互動前進。寫答案要說出觀察到的部位和動作。</p></div></details>
      <details open><summary>二、動物怎麼呼吸？生活環境不等於呼吸器官</summary><div class="science-detail-grid"><p><b>魚類</b><br>水流經鰓，鰓從水中取得溶解的氧。答題線索是「水流經鰓」，不是只看牠住在水裡。</p><p><b>鯨等哺乳類</b><br>用肺呼吸空氣，須浮到水面換氣。鯨住在海中但不是魚，也不是用鰓呼吸。分類時先認動物，再配器官。</p></div></details>
      <details open><summary>三、怎麼做公平比較？一次只讓一個因素不同</summary><p>例：比較夾子和湯匙取米粒的效果。只改「工具」，固定同一種米粒、同樣時間、同一位操作者及相同起始數量；每種工具重複數次、逐次記錄，再比較平均或總數。若工具、食物、時間都一起變，就無法知道結果差異是由誰造成。</p></details>
      <details open><summary>四、答案怎麼寫才有證據？分清觀察、推論和結論</summary><div class="science-detail-grid"><p><b>觀察</b><br>能直接看見或測量的紀錄，例如「20 秒內尾巴左右擺動 8 次」。</p><p><b>推論</b><br>根據觀察提出合理解釋，例如「尾巴擺動可能幫助魚前進」。推論要有證據，並用「可能」避免說得太滿。</p></div><p class="note-memory-tip"><b>作答句型：</b>我觀察到＿＿（證據），所以推測＿＿可能有助於＿＿（解釋）。不要把「牠很開心／想逃跑」當作直接觀察。</p></details>
      <details><summary>五、考前自我檢查</summary><ul><li>題目問「哪裡動」：說部位和可見動作。</li><li>題目問「怎麼呼吸」：說呼吸器官與氧的來源。</li><li>題目問「公平嗎」：指出改變的因素與固定的條件。</li><li>題目問「能否證明」：檢查證據是否足夠，結論有沒有超出資料範圍。</li></ul></details>
    </section>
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
// Version 1 saved ten-question runs without a total. Keep their marks and separate their best scores.
function extendPastRun(paper, previous) {
  const total=paper.questions.length;
  if(!previous || previous.total===total)return previous;
  const priorSize=previous.total??10;
  const index=paper.questions.findIndex(q=>!previous.records[q.id]);
  if(priorSize>=total || index<0)return previous;
  const legacy=previous.complete||previous.best>0
    ? {total:priorSize,best:previous.best??previous.score}
    : previous.legacy;
  return {...previous,total,legacy,complete:false,score:null,best:0,index:previous.complete?index:previous.index};
}
function startWorkshop(subjectId, mode='practice'){
  openWorkshop?.();
  const subject=FINAL_SUBJECTS.find(s=>s.id===subjectId), bank=workshopBank[subjectId];
  const dlg=document.createElement('dialog');dlg.className='workshop';dlg.setAttribute('aria-label',subject.name+'學習室');document.body.append(dlg);dlg.showModal();
  let paper=null,group='',set=[],index=0,records={};
  const boss=mode==='boss', past=mode==='past';
  const papers=PAST_PAPERS[subjectId];
  let run=null;
  function pastMenu(){
    run=null;
    const runs=data.pastRuns||{};
    let changed=false;
    for(const p of papers){
      const updated=extendPastRun(p,runs[p.id]);
      if(updated!==runs[p.id]){runs[p.id]=updated;changed=true;}
    }
    if(changed)saveData();
    screen(`<h2>${esc(subject.name)}｜六上期末考古題</h2><p>${esc(subject.scope)}。每卷 ${papers[0].questions.length} 題，固定順序，可分次完成。題目按原卷考點改編，不是整張原卷照抄。</p>${subjectId==='english'?'<p>點餐取自國小期末卷；月份、日期另參考臺南慈濟小六菁英盃歷屆題，屬補充考點，不是校內期末原題。</p>':''}<div class="work-groups">${papers.map((p,i)=>{
      const r=runs[p.id],total=p.questions.length,done=p.questions.filter(q=>r?.records[q.id]).length;
      const sources=[...new Set(p.questions.map(q=>q.src))].map(s=>esc(PAST_SOURCES[s][0])).join('、');
      return `<article class="practice-group"><button data-paper="${i}"><strong>第 ${i+1} 份｜${esc(p.title)}</strong><small>${r?.complete?'已完成 · 上次 '+r.score+'/'+total+' · 最佳 '+r.best+'/'+total:done?'續做 · 本次已答 '+done+'/'+total:'未開始 · '+total+' 題'}${r?.legacy?' · 舊卷最佳 '+r.legacy.best+'/'+r.legacy.total:''}</small><span>${r?.complete?'重新挑戰':done?'繼續作答':'開始作答'}</span></button><details><summary>題目、來源與練習進度</summary><p>${sources}</p><ol>${p.questions.map(q=>`<li>${esc(q.prompt)} ${practiceBadge(q,book)}<br><small>${esc(PAST_SOURCES[q.src][0])} · ${esc(q.ref)}</small></li>`).join('')}</ol></details></article>`}).join('')}</div>`);
    dlg.querySelectorAll('[data-paper]').forEach(el=>el.onclick=()=>{
      const i=Number(el.dataset.paper),p=papers[i];data.pastRuns||={};
      let r=data.pastRuns[p.id];
      if(!r || r.complete)r=data.pastRuns[p.id]={index:0,records:{},total:p.questions.length,legacy:r?.legacy,best:r?.best||0};
      group=subject.name+'考古題 '+(i+1)+'｜'+p.title;set=p.questions;run=r;index=r.index;records=r.records;saveData();question();
    });
  }
  data.practiceBook||={};
  const book=data.practiceBook;
  const close=()=>dlg.close();openWorkshop=close;
  dlg.addEventListener('close',()=>{paper?.close();dlg.remove();if(openWorkshop===close)openWorkshop=null;});
  function screen(html){
    paper?.close();paper=null;
    dlg.innerHTML=`<div class="work-head"><strong>${subject.name}學習室</strong><button type="button" data-close>關閉</button></div>${html}`;
    dlg.querySelector('[data-close]').onclick=close;dlg.scrollTop=0;
  }
  function begin(g,qs){run=null;group=g;set=qs;records={};index=0;question();}
  function lessons(){
    const wordGroups=subjectId==='chi'?writingLessons.map(([name,entries,chars])=>`<details><summary>${esc(name)}生字</summary><p class="lesson-words">${entries.split(' ').map((entry,i)=>{const [word,sound]=entry.split('/');return `<span><b>${chars[i]}</b> ${esc(sound)}・${esc(word)}</span>`}).join('')}</p></details>`).join(''):'';
    screen(`<h2>${subject.name}教學</h2><p>${esc(subject.scope)}</p><div class="atlas-menu" aria-label="選擇教學主題">${Object.entries(lessonAtlas[subjectId]).map(([key,lesson],i)=>`<button type="button" data-topic-pick="${key}" aria-pressed="${i===0}">${esc(lesson[0])}</button>`).join('')}</div><div data-topic-view>${atlasMarkup(subjectId,Object.keys(lessonAtlas[subjectId])[0])}</div>${wordGroups}${unitNotes(subjectId)}${examNoteMarkup(subjectId)}<details><summary>本單元其他重點</summary>${subject.teach.map(([t,p])=>`<h3>${esc(t)}</h3><p>${esc(p)}</p>`).join('')}</details><button class="button" data-to-practice>學完了，選分類練習</button>`);
    dlg.querySelectorAll('[data-topic-pick]').forEach(button=>button.onclick=()=>{
      dlg.querySelectorAll('[data-topic-pick]').forEach(option=>option.setAttribute('aria-pressed',String(option===button)));
      dlg.querySelector('[data-topic-view]').innerHTML=atlasMarkup(subjectId,button.dataset.topicPick);
    });
    dlg.querySelector('[data-to-practice]').onclick=menu;
  }
  function menu(){
    const groups=[...new Set(bank.map(q=>q.group))], all=bank.concat(papers.flatMap(p=>p.questions)), mistakes=all.filter(q=>book[q.id]?.review), corrected=all.filter(q=>book[q.id]?.wrongHistory?.length && !book[q.id]?.review);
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
    screen(`${boss?'':past?'<button data-menu>‹ 回考古題卷單</button>':'<button data-menu>‹ 回分類</button>'}<p class="work-count">${esc(group)}${boss?`　｜　${esc(q.examSection||({ink:'手寫題',number:'計算題'})[q.kind]||'選擇題')}`:''}　${index+1} / ${set.length}</p><h2 class="practice-prompt">${esc(q.prompt)} ${practiceBadge(q,book)}</h2>${table}${q.src?`<details><summary>考古題出處 · 考點改編</summary><p><a href="${esc(PAST_SOURCES[q.src][1])}" target="_blank" rel="noopener noreferrer">${esc(PAST_SOURCES[q.src][0])}</a> · ${esc(q.ref)}</p><small>原卷可能含範圍外題目，本卷只練指定內容。</small></details>`:''}<details class="question-lesson"><summary>看這題的教學</summary>${q.src ? `<p><b>解題線索</b>　${esc(q.why)}</p>` : q.skill && subjectId==='chi' ? `<p><b>本題線索</b>　${esc(q.why)}</p>` : q.geometry ? geometryLesson(q) : atlasMarkup(subjectId,pickScene(subjectId,q))}</details><div class="work-layout ${subjectId==='math'?'math-layout':''}"><section><p>${esc(q.hint||(q.kind==='ink'?'先手寫，再對照參考寫法。':q.kind==='number'?'可在計算格列式，再填數字。':'作答後按確認，查看答案與解法。'))}</p>${q.kind==='ink'?'<div data-pad></div>':''}<div class="work-controls">${controls}<button class="button" data-confirm>確認作答${q.kind==='ink'?'，對照寫法':''}</button></div><div data-feedback role="status"></div><div class="work-nav"><button data-prev ${index?'':'disabled'}>上一題</button><button data-next disabled>${index+1===set.length?(boss?'看戰績':'查看練習結果'):'下一題'}</button></div></section>${subjectId==='math'?'<aside data-pad></aside>':''}</div>`);
    const pad=dlg.querySelector('[data-pad]');
    if(pad)paper=mountPaper(pad,boss?'boss-'+subjectId+'-'+(q.id):q.id,subjectId==='math'?'grid':subjectId==='chi'?'han':'ruled');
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
      if(run && set.every(item=>records[item.id])){
        run.complete=true;run.score=set.filter(item=>records[item.id].ok).length;run.best=Math.max(run.best||0,run.score);
      }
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
    const navigate=i=>{index=i;if(run){run.index=i;saveData();}if(boss){data.finalProgress[subjectId].round.index=i;saveData();}question();};
    dlg.querySelector('[data-prev]').onclick=()=>navigate(index-1);
    next.onclick=()=>{
      if(index+1<set.length){navigate(index+1);return;}
      if(past){
        const retry=set.filter(item=>!records[item.id]?.ok);
        screen(`<h2 class="practice-complete">✓ ${run?'本卷完成':'錯題練習完成'}</h2><p>${esc(group)} · 答對 ${set.length-retry.length} / ${set.length} 題</p>${retry.length?`<p>待訂正：${retry.length} 題。也可以之後到本科的「錯題練習」找回。</p><button data-again>現在訂正這 ${retry.length} 題</button>`:'<p>每一題都答對了！</p>'} <button data-return>回考古題卷單</button>`);
        dlg.querySelector('[data-return]').onclick=pastMenu;
        const again=dlg.querySelector('[data-again]');if(again)again.onclick=()=>begin('考古題錯題訂正',retry);
        return;
      }
      if(!boss){
        const retry=set.filter(q=>book[q.id]?.review);
        screen(`<h2 class="practice-complete">✓ 本組練習完成</h2><p>${esc(group)} · 這次完成 ${set.length} 題</p><p>${retry.length?'還有 '+retry.length+' 題可以再練一次。':'這次的題目都已核對完成。'}</p>${retry.length?'<button data-again>再練這次卡住的題</button>':''} <button data-return>回練習分類</button>`);
        dlg.querySelector('[data-return]').onclick=menu;
        const again=dlg.querySelector('[data-again]');if(again)again.onclick=()=>begin('再練一次',retry);
        return;
      }
      const p=data.finalProgress[subjectId];screen(`<h2>${subject.name}魔王戰績</h2><p>本次 ${p.examRawScore} / ${p.examTotal} 題答對，歷來掌握度最佳 ${p.bestScore} / 10。</p><button data-done>回冒險地圖</button>`);dlg.querySelector('[data-done]').onclick=close;
    };
    const back=dlg.querySelector('[data-menu]');if(back)back.onclick=past?pastMenu:menu;
  }
  if(boss){
    const p=data.finalProgress[subjectId]||={};
    if(p.submitted || p.round?.edition!=='115-final-2'){
      p.answers={};p.round={edition:'115-final-2',index:0,records:{},questionIds:newSubjectExam(subjectId).map(q=>q.id)};p.submitted=false;
    }
    group=subject.name+'期末考';set=p.round.questionIds.map(id=>bank.find(q=>q.id===id));
    index=p.round.index;records=p.round.records;saveData();question();
  }else if(past)pastMenu();else if(mode==='teach')lessons();else menu();
}
document.addEventListener('click',event=>{
  const b=event.target.closest('[data-workshop],[data-boss],[data-lessons],[data-past]');if(!b)return;
  if(b.dataset.past)startWorkshop(b.dataset.past,'past');
  else if(b.dataset.boss)startWorkshop(b.dataset.boss,'boss');
  else if(b.dataset.lessons)startWorkshop(b.dataset.lessons,'teach');
  else startWorkshop(b.dataset.workshop);
});
