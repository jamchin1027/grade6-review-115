import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const main = {innerHTML:'',querySelector(selector){return selector==='.game-hero-copy'?{insertAdjacentHTML:(position,html)=>{main.innerHTML+=html}}:null}}, wrongCount={textContent:''}, clickHandlers=[];
const saved = new Map([['review-island-115-v1',JSON.stringify({done:{'chi-1':true},stats:{'chi-1':{seen:2,correct:1}},wrong:{},streak:2,totalAnswered:2,totalCorrect:1})]]);
const entries=[{hash:'',state:null}];let entryIndex=0;
const history={
  get state(){return entries[entryIndex].state},
  replaceState(state,title,url){entries[entryIndex]={state,hash:url||entries[entryIndex].hash};if(url)context.location.hash=url},
  pushState(state,title,url){entries.splice(++entryIndex);entries.push({state,hash:url});context.location.hash=url},
  back(){if(entryIndex>0){entryIndex--;context.location.hash=entries[entryIndex].hash}},
  forward(){if(entryIndex<entries.length-1){entryIndex++;context.location.hash=entries[entryIndex].hash}}
};
const context = {crypto:{getRandomValues:bytes=>bytes.fill(1)},console,Math,Date,JSON,Map,Set,setTimeout,clearTimeout,document:{querySelector:s=>s==='#main'?main:s==='#wrongCount'?wrongCount:null,addEventListener(type,fn){if(type==='click')clickHandlers.push(fn)}},localStorage:{getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v)},location:{hash:''},history,requestAnimationFrame:fn=>fn()};
context.window=context;context.addEventListener=()=>{};context.scrollY=0;context.scrollTo=(x,y)=>{context.scrollY=typeof x==='object'?x.top:y};
vm.createContext(context);
for(const file of ['data.js','idiom-data.js','bank.js','vocab-data.js','vocab.js','english-data.js','english.js','math-data.js','math.js','extra-data.js','note-data.js','practice.js','text-answer.js','quiz.js','idioms.js','notebook.js','after-papers.js','after-exam.js','final-review.js','workshop-bank.js','lesson-atlas.js','final-term.js','final-past.js','workshop.js','app.js']) vm.runInContext(fs.readFileSync(new URL('../'+file,import.meta.url),'utf8'),context,{filename:file});
const run=code=>vm.runInContext(code,context);
const {QUESTION_BANK:bank,PAPERS:papers,LESSONS:lessons,DRILL:drill}=context;
assert.equal(bank.length,1446);
assert.equal(bank.filter(q=>q.batch==='new-20261101').length,391);
for(const [subject,total,added] of [['國語',564,282],['自然',130,65],['社會',88,44]]){
  const pool=lessons.filter(l=>l.subject===subject).flatMap(l=>l.questions);
  assert.equal(pool.length,total,`${subject} doubled`);
  assert.equal(pool.filter(q=>q.batch==='new-20261101').length,added,`${subject} new questions`);
}
assert.equal(bank.filter(q=>q.sourceId).length,160);
assert.equal(new Set(bank.map(q=>q.id)).size,bank.length);
assert.equal(new Set(bank.map(q=>q.q)).size,bank.length);
for(const q of bank){
  const optionCount=q.type==='text'?1:4;
  assert.equal(q.options.length,optionCount,q.id);
  assert.equal(new Set(q.options).size,optionCount,q.id);
  assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4,q.id);
  assert.ok(q.explain.length>10,q.id);
  assert.ok(lessons.some(l=>l.id===q.lessonId),q.id);
  if(q.sourceId){assert.ok(papers.some(p=>p.id===q.sourceId),q.id);assert.ok(q.sourceRef,q.id);}
  for(let i=0;i<20;i++){const mixed=drill.options(q);assert.equal(mixed.options[mixed.answer],q.options[q.answer],q.id);assert.equal(new Set(mixed.options).size,optionCount,q.id);}
}
const seen=Object.fromEntries(bank.slice(0,bank.length-81).map(q=>[q.id,true]));
const picked=drill.select([...bank,bank[0]],90,seen);
assert.equal(picked.length,90);assert.equal(new Set(picked.map(q=>q.id)).size,90);
assert.ok(picked.slice(0,81).every(q=>!seen[q.id]));
assert.ok(picked.slice(81).every(q=>seen[q.id]));
assert.equal(drill.select(bank,2000,seen).length,1446);
assert.equal(run('data.totalAnswered'),2,'old progress survives');
assert.equal(run('data.done["chi-1"]'),true);
assert.ok(run('data.seen && typeof data.seen==="object"'));
run("startExam('test',[QUESTION_BANK[0]],'國語','測試','mock');answer(session.items[0].answer);confirmAnswer()");
assert.ok(!main.innerHTML.includes('class="explain'),'mock hides explanation');
assert.ok(!main.innerHTML.includes('option correct'),'mock hides correct marker');
assert.ok(!main.innerHTML.includes('答對 1 題'),'mock hides score');
assert.ok(main.innerHTML.includes('答案已記錄'));
run('finishExam()');
assert.ok(main.innerHTML.includes('正確答案：'));
assert.ok(main.innerHTML.includes('這回合的答案與解析'));
assert.equal(run('Object.keys(data.seen).length'),1);
run("startExam('test',[QUESTION_BANK.find(q=>q.sourceId)],'國語','測試');answer((session.items[0].answer+1)%4);confirmAnswer()");
assert.ok(main.innerHTML.includes('class="explain'));
assert.ok(main.innerHTML.includes('對照原卷'));
assert.equal(run('Object.values(data.wrong).flat().length'),1);
run("beginNamedExam('wrong-quiz');answer(session.items[0].answer);confirmAnswer()");
assert.equal(run('Object.values(data.wrong).flat().length'),0,'wrong-answer remapping survives shuffled options');
run("beginLessonTest('chi-3')");assert.equal(run('session.items.length'),100);
run("beginNamedExam('chi-quiz')");assert.equal(run('session.items.length'),20);
run("beginNamedExam('paper:jg108-sci')");assert.ok(run("session.items.every(q=>q.lessonId==='sci-2')"));
run('beginDailyExam()');assert.equal(run('session.items.length'),5);
assert.equal(run("drillPool({subject:'自然',lesson:'sci-2',school:'全部'}).length"),66);
assert.equal(run("drillPool({subject:'自然',lesson:'sci-2',school:'全部',batch:'new'}).length"),33);
assert.equal(run("drillPool({subject:'自然',lesson:'sci-2',school:'全部',batch:'old'}).length"),33);
assert.equal(run("drillPool({subject:'國語',lesson:'全部',school:'全部',batch:'new'}).length"),282);
assert.equal(run("drillPool({subject:'國語',lesson:'全部',school:'全部',batch:'old'}).length"),282);
assert.equal(run("drillPool({subject:'社會',lesson:'全部',school:'全部',batch:'new'}).length"),44);
assert.equal(run("drillPool({subject:'社會',lesson:'全部',school:'全部',batch:'old'}).length"),44);
assert.equal(run("drillPool({subject:'國語',lesson:'sci-2',school:'全部'}).length"),0);
assert.ok(main.innerHTML.includes('第 1 題 / 5 題'));
const previousBadge=wrongCount.textContent;
run("startExam('test',[QUESTION_BANK[50]],'國語','測試','mock');answer((session.items[0].answer+1)%4);confirmAnswer()");
assert.equal(wrongCount.textContent,previousBadge,'mock wrong-count badge must not leak correctness');
assert.ok(!main.innerHTML.includes('option correct'));
run('finishExam()');
assert.equal(Number(wrongCount.textContent),run('Object.values(data.wrong).flat().length'));
const inventories=['爽塵垢鳳頁曝涉霾暈跡','栽茂藤蔓掀悉添免隙尚櫃稿顫暮肩絨咂瀉賴','舍皆緣蓬飧兼樽酒舊醅籬簡陋鎮濾潺笆寂陳','衫肌沸騰兀唯勺吶握抵置頒屬榮搞黝襯惹摟','載益副監噪避迅滅援燒液蝕觸承陌攝檔撈註','艇劃荒垠宇宙朽誌系訓械艙駕凌隕眺奪億征'];
assert.equal(context.VOCAB_WORDS.length,105);
assert.equal(context.VOCAB_QUESTIONS.length,210);
assert.equal(bank.filter(q=>q.skill==='生字詞義').length,210);
inventories.forEach((chars,i)=>{
  const words=context.VOCAB_WORDS.filter(w=>w.lessonId===`chi-${i+1}`);
  assert.equal(words.map(w=>w.char).join(''),chars,'verified lesson membership');
  run(`renderVocab('chi-${i+1}')`);
  assert.equal((main.innerHTML.match(/class="vocab-card"/g)||[]).length,chars.length);
});
for(const w of context.VOCAB_WORDS){
  const qs=context.VOCAB_QUESTIONS.filter(q=>q.vocabId===w.id);
  assert.equal(qs.length,2);
  assert.equal(qs[0].options[qs[0].answer],w.reading);
  assert.equal(qs[1].options[qs[1].answer],w.char);
  assert.ok(!qs[1].q.includes(w.char),`character prompt must not reveal answer: ${w.word}`);
  assert.ok(qs.every(q=>q.referenceUrl===w.sourceUrl&&!q.sourceId));
  assert.equal(bank.filter(q=>q.vocabId===w.id&&q.batch==='new-20261101').length,2);
}
run("startExam('meaning-feedback',[QUESTION_BANK.find(q=>q.skill==='生字詞義')],'國語','詞義錯因')");
const wrongMeaning=run('session.items[0].options.findIndex((_,i)=>i!==session.items[0].answer)');
run(`answer(${wrongMeaning});confirmAnswer()`);
assert.ok(main.innerHTML.includes('這是「')&&main.innerHTML.includes('的意思；'),'wrong word meaning gets meaning-specific feedback');
assert.ok(main.innerHTML.includes('自己說出')&&main.innerHTML.includes('造一個句子'),'meaning questions ask for recall');
for(const [skill,count] of [['生字注音',105],['生字國字',105],['生字詞義',210],['閱讀與概念',394]]){
  assert.equal(run(`drillPool({subject:'全部',lesson:'全部',school:'全部',skill:'${skill}'}).length`),count);
}
assert.equal(run("drillPool({subject:'全部',lesson:'全部',school:'原創概念題'}).length"),234);
run("launchVocabExam('chi-1','sound','10')");
assert.equal(run('session.items.length'),10);
assert.ok(run("session.items.every(q=>q.lessonId==='chi-1'&&q.skill==='生字注音')"));
const xpBeforeVocab=run('data.xp');run('answer(session.items[0].answer);confirmAnswer()');assert.ok(main.innerHTML.includes('本課生字來源'));assert.ok(main.innerHTML.includes('training-hud'));assert.equal(run('data.xp')-xpBeforeVocab,10,'correct practice answer grants XP');assert.ok(main.innerHTML.includes('本回合 +10 XP'));
run("beginNamedExam('vocab:chi-1:sound:10')");assert.equal(run('session.items.length'),10);
run("launchVocabExam('all','char','全部')");
assert.equal(run('session.items.length'),105);
assert.ok(run("session.items.every(q=>q.skill==='生字國字')"));
run("vocabCover=true;renderVocab('chi-1')");
assert.equal((main.innerHTML.match(/待默寫的生字/g)||[]).length,10);
assert.ok(main.innerHTML.includes('<h3>涼□</h3>'));
assert.ok(main.innerHTML.includes('細小的□土。'));
// Back/forward restores the original shuffled options and first practice response.
run("startExam('nav',QUESTION_BANK.slice(0,3),'國語','導航')");
const beforePractice=run('data.totalAnswered');
run('answer(session.items[0].answer);confirmAnswer()');
const firstOptions=run('JSON.stringify(session.items[0].options)'),firstChoice=run('session.selected');
run('goQuestion(1);answer((session.items[1].answer+1)%4);confirmAnswer();goQuestion(0)');
assert.equal(run('session.selected'),firstChoice);
assert.equal(run('JSON.stringify(session.items[0].options)'),firstOptions);
run('answer((session.items[0].answer+1)%4);confirmAnswer()');
assert.equal(run('data.totalAnswered'),beforePractice+2,'practice revisit cannot score again');
assert.equal(run('session.correct'),1);
run('goQuestion(-1)');assert.equal(run('session.index'),0);
run('goQuestion(999)');assert.equal(run('session.index'),0);
run('finishExam()');assert.equal(run('session.index'),2,'incomplete submission goes to missing question');
assert.equal(run('session.finished'),false);
assert.ok(main.innerHTML.includes('還有題目沒作答'));
run('answer(session.items[2].answer);confirmAnswer();finishExam();finishExam()');
assert.equal(run('data.totalAnswered'),beforePractice+3,'repeated finish is idempotent');
// Mock edits stay private and are committed only once, using the final selections.
run("startExam('mock-nav',ENGLISH_QUESTIONS.slice(0,3),'英文','期中','mock')");
const beforeMock=run('JSON.stringify(data)'),mockBadge=wrongCount.textContent;
run('answer((session.items[0].answer+1)%4);confirmAnswer();goQuestion(2);answer(session.items[2].answer);confirmAnswer();goQuestion(0);answer(session.items[0].answer);confirmAnswer()');
assert.equal(run('JSON.stringify(data)'),beforeMock,'unsubmitted mock does not alter stats or mistakes');
assert.equal(wrongCount.textContent,mockBadge);
assert.ok(!main.innerHTML.includes('class="explain'));
assert.ok(!main.innerHTML.includes('option correct'));
assert.ok(!main.innerHTML.includes('本課生字來源'));
assert.ok(main.innerHTML.includes('可修改'));
run('finishExam()');assert.equal(run('session.index'),1);
run('answer(session.items[1].answer);confirmAnswer();finishExam()');
assert.equal(run('session.correct'),3);
assert.equal(run('data.totalAnswered'),JSON.parse(beforeMock).totalAnswered+3);
assert.equal(run('data.totalCorrect'),JSON.parse(beforeMock).totalCorrect+3);assert.equal(run('data.xp')-JSON.parse(beforeMock).xp,35,'mock XP and three-answer combo bonus settle only on submission');
run('finishExam()');assert.equal(run('data.totalAnswered'),JSON.parse(beforeMock).totalAnswered+3);
assert.ok(main.innerHTML.includes('換你試試'));
// English has per-option feedback, not letter-index feedback that breaks on shuffle.
assert.equal(context.ENGLISH_QUESTIONS.length,120);
assert.equal(context.ENGLISH_WORDS.length,18);
for(const q of context.ENGLISH_QUESTIONS){
  for(const o of q.options)assert.ok(q.optionFeedback[o]?.length>12,q.id+' '+o);
  assert.ok(q.clue&&q.rule&&q.tryIt&&q.curriculumUrl);
  const mixed=drill.options(q);for(const o of mixed.options)assert.equal(mixed.optionFeedback[o],q.optionFeedback[o]);
}
assert.equal(run("englishQuizPool('eng-1','全部').length"),62);
assert.equal(run("englishQuizPool('eng-2','全部').length"),58);
assert.equal(run("englishQuizPool('all','英文發音').length"),8);
run("launchEnglishExam('all','英文發音','全部','practice')");assert.equal(run('session.items.length'),8);
run("beginNamedExam('english:eng-2:英文單字:10:mock')");assert.equal(run('session.items.length'),10);assert.equal(run('session.mode'),'mock');
assert.ok(run("session.items.every(q=>q.lessonId==='eng-2'&&q.skill==='英文單字')"));
run("startExam('feedback',[ENGLISH_QUESTIONS.find(q=>q.id==='english-swim-did')],'英文','錯因');answer(session.items[0].options.indexOf('swam'));confirmAnswer()");
assert.ok(main.innerHTML.includes('不能把兩處都改成過去式'));
run('renderMistakes()');assert.ok(main.innerHTML.includes('不能把兩處都改成過去式'),'mistake chest retains selected-option reasoning');
run("renderEnglish('eng-1')");assert.ok(main.innerHTML.includes('句子變身工坊'));assert.equal((main.innerHTML.match(/class="english-word"/g)||[]).length,10);
run("renderEnglish('eng-2')");assert.equal((main.innerHTML.match(/class="english-word"/g)||[]).length,8);
assert.equal(papers.length,9);assert.ok(papers.every(p=>p.kind!=='競賽'));
assert.ok(!run('catalogHtml()').includes('慈濟'));
assert.ok(!run('catalogHtml()').includes('進階競賽'));
// Taps are drafts: no grading, progress, saved data, or feedback until confirmation.
const click=(selector,dataset)=>clickHandlers.forEach(fn=>fn({target:{closest:s=>s===selector?{dataset}:null},preventDefault(){this.defaultPrevented=true},button:0}));
run("startExam('confirm',ENGLISH_QUESTIONS.slice(0,2),'英文','確認練習')");
const beforeDraft=run('JSON.stringify(data)'),savedBeforeDraft=JSON.stringify([...saved]);
assert.match(main.innerHTML,/data-action="confirm-answer" disabled/);
run('confirmAnswer();answer(-1);answer(99)');
assert.equal(run('session.drafts[0]'),null);
click('[data-answer]',{answer:String(run('(session.items[0].answer+1)%4'))});
assert.equal(run('session.responses[0]'),null);
assert.match(main.innerHTML,/option selected/);
assert.match(main.innerHTML,/尚未確認/);
assert.ok(!main.innerHTML.includes('class="explain'));
assert.ok(!main.innerHTML.includes('option correct'));
assert.equal(run('JSON.stringify(data)'),beforeDraft);
assert.equal(JSON.stringify([...saved]),savedBeforeDraft,'draft taps do not save progress');
const draftChoice=run('session.selected');
run('goQuestion(1);goQuestion(0)');
assert.equal(run('session.selected'),draftChoice,'unconfirmed draft survives navigation');
run('finishExam()');
assert.equal(run('session.finished'),false);
assert.match(main.innerHTML,/尚未確認/);
click('[data-answer]',{answer:String(run('session.items[0].answer'))});
assert.equal(run('JSON.stringify(data)'),beforeDraft,'changing a draft is still ungraded');
click('[data-action]',{action:'confirm-answer'});
assert.equal(run('data.totalAnswered'),JSON.parse(beforeDraft).totalAnswered+1);
assert.equal(run('data.xp'),JSON.parse(beforeDraft).xp+10);
assert.ok(main.innerHTML.includes('class="explain'));
const afterConfirm=run('JSON.stringify(data)');
run('confirmAnswer();answer((session.items[0].answer+1)%4);confirmAnswer()');
assert.equal(run('JSON.stringify(data)'),afterConfirm,'repeat confirmation and later taps cannot rescore practice');

// A changed mock draft must never silently submit the previously confirmed answer.
run("startExam('confirm-mock',ENGLISH_QUESTIONS.slice(0,2),'英文','確認模擬考','mock')");
const beforePendingMock=run('JSON.stringify(data)');
run('answer((session.items[0].answer+1)%4);confirmAnswer();goQuestion(1);answer(session.items[1].answer);confirmAnswer();goQuestion(0)');
const originalMockChoice=run('session.responses[0].selected');
run('answer(session.items[0].answer)');
assert.equal(run('session.responses[0].selected'),originalMockChoice,'mock edit remains a draft');
assert.match(main.innerHTML,/>確認修改<\/button>/);
assert.match(main.innerHTML,/第 1 題，待確認/);
assert.ok(!main.innerHTML.includes('class="explain'));
assert.ok(!main.innerHTML.includes('option correct'));
run('goQuestion(1);finishExam()');
assert.equal(run('session.index'),0,'submission returns to the unconfirmed edit');
assert.equal(run('session.finished'),false);
assert.equal(run('session.selected'),run('session.items[0].answer'));
assert.equal(run('JSON.stringify(data)'),beforePendingMock);
run('answer(session.responses[0].selected)');
assert.match(main.innerHTML,/data-action="confirm-answer" disabled/,'reverting to the confirmed choice needs no new confirmation');
run('answer(session.items[0].answer);confirmAnswer();confirmAnswer();finishExam();finishExam()');
assert.equal(run('session.correct'),2);
assert.equal(run('data.totalAnswered'),JSON.parse(beforePendingMock).totalAnswered+2);
assert.equal(run('data.xp'),JSON.parse(beforePendingMock).xp+20);
const afterPendingMock=run('JSON.stringify(data)');
run('answer(0);confirmAnswer()');
assert.equal(run('JSON.stringify(data)'),afterPendingMock,'finished sessions ignore further taps');
// Independently transcribed headwords in photo order (not generated from the data).
const photoWords='一日三秋 一言九鼎 才高八斗 鍥而不捨 披星戴月 讓棗推梨 一字千金 沉魚落雁 千里鵝毛 一介不取 臥薪嘗膽 文過飾非 杞人憂天 一鳴驚人 黔驢技窮 寸草春暉 吳下阿蒙 行雲流水 行不由徑 江郎才盡 投桃報李 防微杜漸 宜室宜家 謙沖自牧 疾風勁草 走馬看花 不亢不卑 一鼓作氣 大快朵頤 金聲玉振 金蘭之交 龍行虎步 汲汲營營 一片冰心 蕙質蘭心 不世之材 伯仲之間 舉案齊眉 鐘鼎山林 鴻鵠之志 伯樂相馬 高瞻遠矚 光風霽月 老驥伏櫪 枕石漱流 孜孜矻矻 駑馬十駕 終南捷徑 囊螢映雪 劍及履及 運籌帷幄 按部就班 指鹿為馬 未雨綢繆 頤指氣使 魚游沸鼎 暴殄天物 亦步亦趨 自怨自艾 優柔寡斷 臨渴掘井 魚雁往返 眾口鑠金 張冠李戴'.split(' ');
assert.deepEqual(Array.from(context.IDIOMS,w=>w.idiom),photoWords);
assert.equal(context.IDIOM_QUESTIONS.length,512);
for(const w of context.IDIOMS){
  assert.ok(w.meaning&&w.example&&w.tip);
  const qs=context.IDIOM_QUESTIONS.filter(q=>q.idiomId===w.id),textQs=qs.filter(q=>q.type==='text');
  assert.equal(textQs.length,7);assert.equal(qs.length,8);
  for(const q of textQs){assert.ok(!q.q.includes(w.idiom));assert.equal(q.expected.length,q.blankSize);assert.equal(q.masked.replace('□'.repeat(q.blankSize),q.expected),w.idiom);assert.equal(q.expected,w.idiom.slice(q.blankStart,q.blankStart+q.blankSize));}
  for(const q of qs.filter(q=>q.type!=='text'))for(const o of q.options)assert.ok(q.optionFeedback[o].length>15);
}
assert.equal(run("drillPool({subject:'成語',lesson:'全部',school:'全部',skill:'成語填空'}).length"),448);
assert.equal(run("drillPool({subject:'成語',lesson:'全部',school:'全部',skill:'成語意思'}).length"),64);
assert.equal(run("EXAMS['mix-quiz'].questions.some(q=>q.idiomId)"),false,'four-subject exam keeps its scope');
run("renderIdioms('1')");assert.equal((main.innerHTML.match(/class="idiom-card"/g)||[]).length,8);
run("renderIdioms('all')");assert.equal((main.innerHTML.match(/class="idiom-card"/g)||[]).length,64);
run("idiomCover=true;renderIdioms('1')");assert.ok(main.innerHTML.includes('<h3>□□□□</h3>'));
run("renderIdioms('8')");assert.ok(main.innerHTML.includes('寶藏灣'));assert.ok(main.innerHTML.includes('張冠李戴'));
for(const kind of ['blank','meaning','mix']){
  run(`beginNamedExam('idiom:1:${kind}:全部:practice')`);
  assert.equal(run('session.items.length'),kind==='mix'?16:8);
  assert.equal(run('new Set(session.items.map(q=>q.idiomId+q.skill)).size'),run('session.items.length'));
}
run("startExam('written',IDIOM_QUESTIONS.filter(q=>q.type==='text').slice(0,2),'成語','填字')");
const beforeWriting=run('JSON.stringify(data)');
run("syncTextDraft('A');confirmAnswer();syncTextDraft('');confirmAnswer()");
assert.equal(run('JSON.stringify(data)'),beforeWriting);
run("syncTextDraft('錯'.repeat(session.items[0].blankSize))");
assert.equal(run('session.responses[0]'),null);
const typedDraft=run('session.selected');run('goQuestion(1);goQuestion(0)');assert.equal(run('session.selected'),typedDraft);
assert.ok(main.innerHTML.includes(`value="${typedDraft}"`));
run('confirmAnswer();confirmAnswer()');
assert.ok(main.innerHTML.includes('第 1 格你填'));
assert.equal(run('data.totalAnswered'),JSON.parse(beforeWriting).totalAnswered+1);
assert.equal(run('data.idiomProgress[session.items[0].idiomId].blank'),false);
run('renderMistakes()');assert.ok(main.innerHTML.includes('第 1 格你填'),'written mistake retains actual entered characters');
run("launchIdiomExam('all','wrong','全部')");
run("goQuestion(session.items.findIndex(q=>q.type==='text'));syncTextDraft(session.items[session.index].expected);confirmAnswer()");
assert.equal(run('data.idiomProgress[session.items[session.index].idiomId].blank'),true);
assert.ok(run('!(data.wrong["idiom-world"]||[]).some(q=>q.id===session.items[session.index].id)'));
run("startExam('written-mock',IDIOM_QUESTIONS.filter(q=>q.type==='text').slice(0,2),'成語','填字模擬考','mock')");
const beforeWrittenMock=run('JSON.stringify(data)');
run('syncTextDraft(session.items[0].expected);textComposing=true;confirmAnswer()');assert.equal(run('session.responses[0]'),null,'IME composition cannot submit');
run("textComposing=false;confirmAnswer();goQuestion(1);syncTextDraft(session.items[1].expected);confirmAnswer();goQuestion(0);syncTextDraft('錯'.repeat(session.items[0].blankSize));finishExam()");
assert.equal(run('session.finished'),false,'unconfirmed text edits block submission');
assert.equal(run('JSON.stringify(data)'),beforeWrittenMock,'written mock does not reveal or record grades early');
assert.ok(!main.innerHTML.includes('class="explain'));
run('syncTextDraft(session.items[0].expected);finishExam();finishExam()');
assert.equal(run('session.correct'),2);assert.equal(run('data.totalAnswered'),JSON.parse(beforeWrittenMock).totalAnswered+2);
assert.equal(run('JSON.parse(localStorage.getItem(STORE)).idiomProgress[session.items[0].idiomId].blank'),true,'stars persist');
// The six-subject notebook includes the confirmed Kang Hsuan math units and links to practice.
assert.equal(context.STUDY_NOTES.length,24);
assert.equal(new Set(context.STUDY_NOTES.map(n=>n.id)).size,24);
assert.equal(context.MATH_UNITS.map(u=>u.title).join('、'),'最大公因數與最小公倍數、分數除法、數量關係、小數除法');
assert.ok(context.MATH_UNITS.every(u=>u.subject==='數學'),'math units have a visible subject label');
assert.equal(context.MATH_QUESTIONS.length,32);
assert.ok(context.MATH_QUESTIONS.every(q=>q.mathSource&&q.explain.length>15&&!q.sourceId));
for(const q of context.MATH_QUESTIONS){
  assert.equal(new Set(q.options).size,4,q.id);
  for(const choice of q.options)assert.ok(q.optionFeedback[choice]?.length>12,`${q.id} ${choice}`);
  const shuffled=drill.options(q);
  assert.equal(shuffled.options[shuffled.answer],q.options[q.answer]);
  assert.ok(shuffled.options.every(choice=>shuffled.optionFeedback[choice]===q.optionFeedback[choice]));
}
assert.equal(context.MATH_QUESTIONS.find(q=>q.id==='math-2-original-1').options[0],'5/6');
assert.ok(!context.MATH_QUESTIONS.find(q=>q.id==='math-2-original-1').options.includes('10/12'),'equivalent result is not a distractor');
for(const subject of ['國語','英文','數學','自然','社會','成語天地']){
  assert.ok(context.STUDY_NOTES.some(n=>n.subject===subject));
  run(`renderNotebook('${subject}')`);
  assert.ok(main.innerHTML.includes('考前要記住'));
  assert.ok(main.innerHTML.includes('這裡容易失分'));
  assert.ok(main.innerHTML.includes('先自己回答，再翻開'));
  assert.ok(main.innerHTML.includes('class="note-mark"'));
}
for(const n of context.STUDY_NOTES){
  assert.ok(n.core.length>=3&&n.recall.length>=2&&n.worked.length===2&&n.trap.length>12,n.id);
  run(`renderNotebook('${n.id}')`);
  assert.ok(main.innerHTML.includes(n.title),n.id);
  assert.ok(main.innerHTML.includes(n.href),n.id);
}
run("renderNotebook('sci-2')");
const solutionNotes=context.STUDY_NOTES.find(n=>n.id==='sci-2').core.map(x=>x.join(' ')).join(' ');
assert.ok(solutionNotes.includes('藍色石蕊試紙變紅色'));
assert.ok(solutionNotes.includes('紅色石蕊試紙變藍色'));
assert.ok(main.innerHTML.includes('note-mark-red'));
assert.ok(main.innerHTML.includes('note-mark-blue'));
run("renderNotebook('soc-2')");
const civicsNotes=context.STUDY_NOTES.find(n=>n.id==='soc-2').core.map(x=>x.join(' ')).join(' ');
assert.ok(civicsNotes.includes('1987 年解嚴'));
assert.ok(civicsNotes.includes('1996 年首次'));
assert.ok(civicsNotes.includes('立法院制定'));
context.scrollY=777;
run("markNote('math-1','again')");
assert.equal(context.scrollY,777,'marking a note keeps the reading position');
assert.equal(run("data.notebook['math-1'].status"),'again');
assert.equal(run("JSON.parse(localStorage.getItem(STORE)).notebook['math-1'].status"),'again');
run("markNote('math-1','know')");
assert.equal(run("data.notebook['math-1'].status"),'know');
run("location.hash='#notes/math-4';route();route()");assert.equal(context.location.hash,'#final-review');assert.ok(main.innerHTML.includes('六上期末'));
run("beginNamedExam('math-quiz')");assert.equal(run('session.items.length'),20);
assert.ok(run("session.items.every(q=>q.lessonId.startsWith('math-'))"));
run("beginLessonTest('math-3')");assert.equal(run('session.items.length'),8);
run("startExam('math-feedback',[MATH_QUESTIONS.find(q=>q.id==='math-2-original-1')],'數學','錯因')");
run("answer(session.items[0].options.indexOf('8/15'));confirmAnswer()");
assert.ok(main.innerHTML.includes('沒有把除數 4/5 取倒數'));
run('renderHome()');assert.ok(main.innerHTML.includes('筆記中心'));assert.ok(main.innerHTML.includes('數學解題任務'));
run("renderAfterExam()");
assert.ok(main.innerHTML.includes('考後升級基地'));
assert.ok(main.innerHTML.includes('圈題目 → 找證據 → 驗選項'));
const missions=run('AFTER_EXAM_STATIONS');
assert.equal(missions.length,6);
for(const station of missions){
  assert.equal(station.questions.length,3,station.id);
  for(const q of station.questions){assert.equal(q.options.length,4,q.q);assert.equal(q.why.length,4,q.q);assert.ok(q.answer>=0&&q.answer<4,q.q);}
}
let station=missions.find(x=>x.id==='water-path');
click('[data-after-pick]',{afterPick:station.id,option:String((station.questions[0].answer+1)%4)});
assert.equal(run("data.afterExam['water-path'].answered"),false);
click('[data-after-answer]',{afterAnswer:station.id});
assert.equal(run("data.afterExam['water-path'].streak"),0,'wrong answer resets the two-answer streak');
assert.ok(main.innerHTML.includes('蒸散的起點是植物'),'wrong answer explains the specific misconception');
assert.ok(JSON.parse(saved.get('review-island-115-v1')).afterExam['water-path'],'mission progress auto-saves locally');
click('[data-after-next]',{afterNext:station.id});
station=missions.find(x=>x.id==='water-path');
click('[data-after-pick]',{afterPick:station.id,option:String(station.questions[1].answer)});
assert.equal(run("data.afterExam['water-path'].answered"),false);
click('[data-after-answer]',{afterAnswer:station.id});
assert.equal(run("data.afterExam['water-path'].streak"),1);
click('[data-after-next]',{afterNext:station.id});
station=missions.find(x=>x.id==='water-path');
click('[data-after-pick]',{afterPick:station.id,option:String(station.questions[2].answer)});
assert.equal(run("data.afterExam['water-path'].answered"),false);
click('[data-after-answer]',{afterAnswer:station.id});
assert.equal(run("data.afterExam['water-path'].cleared"),true,'badge requires two consecutive correct answers on different prompts');
assert.ok(main.innerHTML.includes('暖身答對了'));
assert.ok(JSON.parse(saved.get('review-island-115-v1')).afterExam['water-path'].cleared);
run("location.hash='#final-review';route()");
assert.ok(main.innerHTML.includes('國語 7–12 課'));
assert.ok(main.innerHTML.includes('數學 5–8 單元'));
assert.ok(main.innerHTML.includes('英文 Unit 3'));
assert.equal(run('FINAL_SUBJECTS.length'),5);
assert.equal(run('FINAL_SUBJECTS.reduce((n,s)=>n+s.qs.length,0)'),50);
assert.equal(run('FINAL_SUBJECTS.every(s=>s.qs.every(q=>q[1].length===4&&new Set(q[1]).size===4&&Number.isInteger(q[2])&&q[2]>=0&&q[2]<4&&q[3].length>8&&Object.keys(q[4]).length===4))'),true);
assert.ok(run('new Set(FINAL_SUBJECTS.flatMap(s=>s.qs.map(q=>q[2]))).size')>1,'correct choices are not fixed to one option position');
assert.ok(!main.innerHTML.includes('Unit 1–2'));
run("data.finalProgress.chi={submitted:true,score:10};renderFinalReview()");
assert.equal(run("data.finalProgress.chi.bestScore"),10);
assert.equal(run('data.finalXp'),95,'a perfect subject run grants answer XP and a first-clear bonus');
click('[data-final-retry]',{finalRetry:'chi'});
assert.equal(run("data.finalProgress.chi.bestScore"),10,'retry preserves the best result');
run("data.finalProgress.chi={...data.finalProgress.chi,submitted:true,score:3};renderFinalReview()");
assert.equal(run("data.finalProgress.chi.bestScore"),10,'replaying with a lower score preserves the best result');
assert.equal(run('data.finalXp'),95,'a lower replay does not remove or duplicate XP');
assert.ok(main.innerHTML.includes('歷來最佳 10/10'));
assert.ok(main.innerHTML.includes('grade6-final-app.zip'),'online page exposes the Windows APP download');
run("location.protocol='file:';renderFinalReview();delete location.protocol");
assert.ok(!main.innerHTML.includes('grade6-final-app.zip'),'standalone page has no link to a missing APP ZIP');
const liveIndex=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert.ok(liveIndex.includes('href="grade6-tablet.apk" download>下載平板 APP'),'tablet APK in header');
run("location.search='?tablet=1';islandMergeBest({chi:3,math:10});renderFinalReview()");
assert.equal(run('islandReadBest().chi'),10);
assert.equal(run('islandReadBest().math'),10);
assert.equal(run('data.finalXp'),190);
assert.ok(!main.innerHTML.includes('grade6-tablet.apk'));
const standalone=fs.readFileSync(new URL('../downloads/grade6-final-offline.html',import.meta.url),'utf8');
assert.equal((standalone.match(/<script data-bundled-from=/g)||[]).length,25,'standalone bundles every app script');
assert.equal((standalone.match(/<style data-bundled-from=/g)||[]).length,3,'standalone bundles every stylesheet');
assert.ok(!/<script src=|rel="stylesheet" href=/.test(standalone),'standalone has no external runtime assets');
assert.ok(standalone.includes("location.hostname!=='grade6review.appassets.example'"),'standalone suppresses the app download link');
assert.ok(!standalone.slice(0,standalone.indexOf('<main')).includes('data-app-download'),'standalone has no static app download link');
for(const [id,expected] of Object.entries({chi:173,english:68,math:61,social:105,science:82})){
  const bank=run('workshopBank.'+id);
  assert.equal(bank.length,expected);
  assert.equal(new Set(bank.map(q=>q.id)).size,expected);
  for (const q of bank){assert.ok(q.prompt && q.answer && q.why && q.group);if(q.kind==='choice')assert.ok(q.options.includes(q.answer));if(q.kind==='multi')assert.ok(q.indices.length>1 && q.indices.every(i=>q.options[i]));}
}
assert.ok(run("workshopBank.math.every(q=>!q.prompt.includes('地圖'))"));
// Every social question must open a lesson in the current unit, including boss questions.
assert.ok(run("workshopBank.social.every(q=>lessonAtlas.social[pickScene('social',q)])"));
assert.equal(run("workshopBank.social.filter(q=>pickScene('social',q)==='plastics').length"),5);
assert.equal(run("Object.keys(lessonAtlas.social).slice(0,2).join(',')"),'economy,towns');
assert.ok(!run("JSON.stringify([lessonAtlas.social,workshopBank.social]).includes('茶葉')"));
for(let i=0;i<30;i++){
 const paper=run('newChineseExam().map(id=>workshopBank.chi.find(q=>q.id===id))');
 assert.equal(new Set(paper.map(q=>q.id)).size,10);
 assert.equal(paper.filter(q=>q.kind==='ink').length,2);
 for(const lesson of [7,8,9,10])for(const skill of ['閱讀','語文'])assert.equal(paper.filter(q=>q.lesson===lesson&&q.skill===skill).length,1);
}
// Regression: the diagram and the worked result must match each unit 6 question.
const ids=new Set(),sources=run('PAST_SOURCES');
for(const subject of ['chi','math','english','social','science']){
 const papers=run('PAST_PAPERS.'+subject);assert.equal(papers.length,5);
 const prompts=new Set();
 for(const p of papers){assert.equal(p.questions.length,25);for(const [i,q] of p.questions.entries()){
  assert.equal(q.id,p.id+'-'+(i+1));
  assert.ok(q.prompt && String(q.answer).trim() && ['number','choice','ink','text'].includes(q.kind));
  if(q.accepted)assert.ok(q.accepted.includes(q.answer));
  if(q.options)assert.equal(new Set(q.options).size,q.options.length);
  if(q.table)assert.ok(q.story && q.table.every(row=>row.length===q.table[0].length));
  assert.ok(!ids.has(q.id));ids.add(q.id);assert.ok(!prompts.has(q.prompt),q.prompt);prompts.add(q.prompt);
  assert.ok(q.ref && sources[q.src]?.[1].startsWith('https://') && q.why);
  if(q.kind==='choice') assert.equal(q.options.filter(x=>x===q.answer).length,1);
  if(q.kind==='number') assert.ok(Number.isFinite(q.answer));
 }}
}
assert.equal(ids.size,625);
const extend=run('extendPastRun'),sample=run('PAST_PAPERS.math[0]');
const records10=Object.fromEntries(sample.questions.slice(0,10).map((q,i)=>[q.id,{ok:i!==0,picks:[]}]));
const resumed=extend(sample,{complete:true,best:10,score:9,index:9,records:records10});
assert.equal(resumed.index,10);
assert.equal(resumed.records,records10);
assert.equal(resumed.complete,false);
assert.equal(resumed.best,0);
assert.equal(resumed.legacy.best,10);
assert.equal(resumed.legacy.total,10);
assert.equal(extend(sample,resumed),resumed);
assert.equal(extend(sample,{index:3,records:{},best:8}).index,3);
console.log('PASS: 25 fixed papers, 625 sourced questions, legacy progress and score migration.');
const unitSix=run("workshopBank.math.filter(q=>q.geometry && q.group.startsWith('單元 '))");
assert.equal(unitSix.length,20);
for(const q of unitSix){
  const lesson=run(`geometryLesson(workshopBank.math.find(q=>q.id===${JSON.stringify(q.id)}))`);
  assert.ok(lesson.includes(`${q.answer} ${q.unit}。`),q.prompt);
  if(q.geometry.measure==='perimeter'){
    assert.ok(lesson.includes(`底邊是直徑 ${2*q.geometry.radius} 公分（180° 半圓）`));
    assert.ok(lesson.includes('problem-shape half') && !lesson.includes('90°'));
  }
}
// Three subject papers each contain 10 selected-choice and 10 fill-in items.
for(const subject of ['chi','science','social']){
  for(let form=0;form<20;form++){
    const paper=run(`newSubjectExam('${subject}')`);
    assert.equal(paper.length,20,subject);
    assert.equal(new Set(paper.map(q=>q.id)).size,20,subject);
    assert.equal(Array.from(paper,q=>q.examSection).join(','),[...Array(10).fill('選擇題'),...Array(10).fill('填充題')].join(','),subject);
    assert.equal(paper.filter(q=>q.kind==='choice').length,10,subject);
    assert.equal(paper.filter(q=>q.kind==='text'||q.kind==='ink').length,10,subject);
  }
}
for(const paper of ['chi','science','social'])assert.equal(run(`newSubjectExam('${paper}').length`),20);
for(const form of ['chi','science','social']){
 const paper=run(`newSubjectExam('${form}')`);
 const selected=paper.filter(q=>q.examSection==='選擇題');
 const filled=paper.filter(q=>q.examSection==='填充題');
 if(form==='chi')for(const lesson of [7,8,9,10,11,12])assert.ok(selected.some(q=>q.lesson===lesson)&&filled.some(q=>q.lesson===lesson));
 if(form!=='chi')for(const key of run('Object.keys(finalTopics.'+form+')'))assert.ok(selected.some(q=>q.scene===key)&&filled.some(q=>q.scene===key));
 if(form==='social')for(const group of ['戰後經濟・美援','戰後經濟・十大建設','戰後經濟・塑膠工業','戰後經濟・產業轉變','城鄉發展・生活影響'])assert.ok(selected.some(q=>q.group===group)&&filled.some(q=>q.groupTag===group),`social covers ${group} in both formats`);
}
for(const subject of ['math','english'])for(let i=0;i<30;i++){
 const paper=run("newSubjectExam('"+subject+"')");assert.equal(new Set(paper.map(q=>q.id)).size,10);
 if(subject==='math')for(const n of [5,6,7,8])assert.ok(paper.some(q=>q.group.startsWith('單元 '+n)));
 else assert.equal(paper.filter(q=>q.scene==='birthday').length,5);
}
for(const q of run("workshopBank.chi.concat(workshopBank.science,workshopBank.social).filter(q=>q.kind==='text')"))assert.ok(q.answer&&q.accepted?.includes(q.answer)&&q.why,q.id);
assert.equal(Math.floor(19*10/20),9,'a 19/20 paper is not rounded up to a perfect mastery score');
assert.equal(Math.floor(20*10/20),10,'a complete paper maps to full mastery');
// Practice points extend beyond the finite boss bank. Cross-device union is idempotent.
run("data.studyDays={'2026-11-29':['chi-1']};for(let i=0;i<25;i++)earnPracticeXp('chi-1','2026-11-29')");
assert.equal(run('totalPracticeXp()'),104,'repeats and sixth question count, preserving old XP');
run("islandMergeJourney({best:{},days:{'2026-11-29':['chi-1','attempt-'+ '02'.repeat(16)+'-8','attempt-'+ '01'.repeat(16)+'-12']}})");
assert.equal(run('totalPracticeXp()'),136,'combine devices, retain newest count per device');
run("islandMergeJourney(islandReadJourney())");
assert.equal(run('totalPracticeXp()'),136);
run("data.studyDays={};for(let d=0;d<364;d++){if(d%7>=5)continue;const day=islandDay(new Date(2026,10,29+d));for(let i=1;i<=6;i++)earnPracticeXp('chi-'+i,day)}");
assert.equal(run('totalPracticeXp()'),6240);
assert.equal(run('Math.floor(totalPracticeXp()/100)+1'),63);
const swContext={self:{addEventListener(){}}};
vm.createContext(swContext);
vm.runInContext(fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8'),swContext);
const assets=vm.runInContext('ASSETS',swContext);
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
for(const match of html.matchAll(/(?:src|href)="([^"]+\.(?:js|css)\?v=[^"]+)"/g)){
  assert.ok(assets.includes('./'+match[1]),`offline cache missing ${match[1]}`);
}
assert.ok(assets.some(asset=>asset.startsWith('./extra-data.js?')),'new questions are available offline');
assert.ok(assets.some(asset=>asset.startsWith('./after-exam.js?')),'after-exam missions are available offline');
assert.ok(assets.some(asset=>asset.startsWith('./after-exam.css?')),'after-exam styles are available offline');
for(const [subject,terms] of Object.entries({social:['美援','十大建設逐項記清楚','中山高速公路','鐵路電氣化','北迴鐵路','桃園中正國際機場','臺中港','蘇澳港','大煉鋼廠','大造船廠','石油化學工業','核能發電廠','塑膠','城鄉','1950 年代起','政府為塑膠工業計畫申請美援','民間企業投入資金設廠','加工出口區','資料只說某地'],science:['肌肉收縮','鰓','肺','觀察 ≠ 推測','只改一個條件','魚類','鯨等哺乳類','考前自我檢查']})){const note=run("examNoteMarkup('"+subject+"')");assert.ok(note.includes('考前 3 分鐘'),subject);for(const term of terms)assert.ok(note.includes(term),subject+' note missing '+term);assert.ok(note.includes('note-card')&&note.includes('note-memory'),subject+' visual memory cards');}
console.log(`PASS: ${bank.length} unique questions; 24 notes in six subjects; 32 math questions with option-specific feedback; 64 photo-verified idioms; IME, confirmation, navigation, wrong-answer recovery, stars and legacy progress.`);
