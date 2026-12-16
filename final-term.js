// 115 六上期末擴充。原創例文、模擬紀錄；舊題不重新編號。
const finalTopics = {
 chi:{photo:['第 11 課・紀念照','把「照片拍到什麼」與「回想時想到什麼」分開。',[
 ['找物件','看得見的細節','原創示例：照片角落，一隻手緊抓衣袖。這是畫面上的線索；「她很緊張」是讀者的推測。'],['讀時間','當時與如今','「當時我只怕拍不好，如今看到衣袖卻笑了。」當時與如今把同一件事分成兩個觀看時刻。'],['寫主旨','物件勾起回憶','摘要要保留物件、事件和感受的連結，不必逐一列出衣服顏色。回課本找一個能勾起作者回憶的細節。']]],
 pen:['第 12 課・少年筆耕','先找少年為誰付出，再讀懂他為什麼沒有解釋。',[
 ['拆詞','筆耕不是種田','耕作要持續下功夫；「筆耕」把寫字或寫作比作耕作。讀標題先問：少年為何拿起筆？'],['找兩面','行動與誤解','少年暗中幫父親抄寫，白天卻因疲倦而表現不佳。把「父親看到的」與「讀者知道的原因」分成兩欄。'],['讀人物','用行動作證','若要說少年體貼，證據是他願意用自己的休息時間幫忙，而不只是作者用了哪個形容詞。']]]},
 math:{area:['單元 7・圓面積與扇形面積','量邊界用長度，量塗色範圍用平方單位。',[
 ['標半徑','直徑先除以 2','直徑 10 公分的圓形色紙，從中心到邊只有 5 公分。不要把 10 直接代入面積公式。'],['算整圓','3.14 × 5 × 5','整張色紙面積是 78.5 平方公分。這是能蓋住多少平面，不是沿外圈走的距離。'],['取比例','半圓取一半','180° 占 360° 的一半，所以半張是 39.25 平方公分。角度變小，面積也應變小。']]],
 speed:['單元 8・認識速率','每一單位時間走多遠？先對齊單位，再比快慢。',[
 ['讀路程','120 公尺／30 秒','兩人走的時間不同，不能只比誰走得遠。120 ÷ 30＝4，表示平均每秒走 4 公尺。'],['反推','距離＝速率 × 時間','維持每秒 4 公尺，10 秒走 40 公尺；要走 60 公尺需 60 ÷ 4＝15 秒。'],['換單位','1 公尺／秒＝3.6 公里／時','每秒走 1 公尺，一小時走 3600 公尺，也就是 3.6 公里。從秒速換成時速是乘 3.6，不是除。']]]},
 english:{birthday:['Unit 4・When Is Your Birthday?','只說月份用 in；指定哪一天用 on。',[
 ['看月曆','March → 三月','月份的第一個字母大寫。January、February、March 是前三個月；把自己的生日月份寫一次。'],['讀日期','March 3rd','日用序數：1st、2nd、3rd、4th；特別留意 11th、12th、13th。What’s the date today? 問日期，不是星期幾。'],['回答生日','It’s on March 3rd.','When is your birthday? 只說月份可答 It’s in March. 若說確切日期，就答 It’s on March 3rd.']]]},
 social:{culture:['四之一・多元族群的共榮','從生活找文化交流的證據，不用單一習慣替人貼標籤。',[
 ['看街區','不同語言的招牌','在一條街看見不同語言、飲食與節慶，能說當地有多種文化呈現；不能只憑招牌判定每位居民的身分。'],['問當事人','同族群也有差異','同一節慶，不同家庭可能有不同做法。訪談時問「你家怎麼過？」比說「你們一定都這樣」更能了解經驗。'],['找共榮','平等參與','社區市集邀請居民自行介紹食物，並提供多語引導。共榮是能參與也能保留差異，不是要求大家變得一樣。']]],
 fair:['四之二・開創友善的社會','先找誰遇到什麼阻礙，再看誰採取了什麼行動。',[
 ['看見障礙','只有樓梯的入口','輪椅使用者進不了圖書館，問題在環境設計，而不是他沒有閱讀意願。'],['辨認角色','使用者、管理者','使用者提出通行困難，館方設置坡道；兩方行動不同，目標都是讓更多人能進館。'],['回看效果','改善不等於全部解決','坡道改善入口，不能據此斷言所有設施都無障礙。性別平等同理：應看機會是否開放，不按性別分配工作。']]],
 world:['四之三・與世界做朋友','看交流由誰發起、和誰合作、解決哪個問題。',[
 ['認識管道','國際組織與民間交流','臺灣可藉經貿、體育、醫療與民間團體和世界互動。參加一個活動不代表加入所有國際組織。'],['分清角色','比賽與救援不同','選手參與國際競賽；民間救援團體與當地夥伴確認所需物資。兩者都是交流，但任務不同。'],['核對影響','依需求協作','如果當地缺淨水設備，先確認規格與運送方式。收到一批設備只能證明這批援助到達，不代表全部需求已解決。']]]},
 science:{compass:['四之一・指北針為何能辨認方位？','讓磁針自由轉動、避開干擾，再讀方向。',[
 ['看指針','能轉動的小磁鐵','指北針的指針是小磁鐵。放平後，它能在地球磁場作用下大致沿南北方向靜止。'],['改條件','靠近磁鐵會偏轉','觀察紀錄：磁鐵靠近後，指針改變方向。這能說附近磁鐵影響指針，不能說地球的北方移動了。'],['排干擾','移開再重測','拿開附近的磁鐵，等指針停穩再讀。換個位置重測，比只記第一次擺動更可靠。']]],
 coil:['四之二・電磁鐵的實驗桌','只改一個條件；先比測量結果，再限制結論。',[
 ['讀裝置','線圈＋鐵芯＋電流','絕緣導線繞在鐵芯上，通電時產生磁性。看示意圖先沿線確認電路接通，不要把線圈誤認為電池。'],['比資料','20 圈：3、5；40 圈：7、9','模擬紀錄中，使用相同鐵芯、電流與迴紋針。兩組平均為 4 和 8 枚。要用兩次數值，不只挑最大的一次。'],['限結論','在本次條件下','這次 40 圈吸起較多。不能推出任何線圈只要加倍圈數就一定加倍吸力。改變電流方向可使兩端磁極對調。']]],
 switcher:['四之三・可以開關的磁力','把裝置拆成「通電 → 產生磁力 → 物體動作」。',[
 ['看起重機','吸起鐵件','模型起重機靠電磁鐵吸起鐵件；不能說它能吸起木材或任何金屬。'],['看開關','需要時才吸','切斷電流後電磁鐵的磁力大幅減弱，方便放下鐵件。優點是可以控制吸放。'],['找共同點','電能帶來動作','電鈴裡的電磁鐵通電時吸引鐵片，帶動敲擊。解釋時說出哪個零件動，比只寫「因為有電」更清楚。']]]}}
;
for(const [subject,topics] of Object.entries(finalTopics))for(const [key,[title,focus,steps]] of Object.entries(topics)){
 lessonAtlas[subject][key]=[title,focus,'steps',steps];
 FINAL_SUBJECTS.find(s=>s.id===subject).teach.push([title,focus]);
}
function unitNotes(subject){return `<section class="exam-notes"><div class="exam-notes-head"><span>🧠 考前筆記</span><h3>先懂例子，再記重點</h3></div><div class="note-card-grid">${Object.values(finalTopics[subject]).map(([title,focus,steps])=>`<article class="note-card note-build"><h4>${esc(title)}</h4><mark>${esc(focus)}</mark>${steps.map(([label,value,body])=>`<p><b>${esc(label)}｜${esc(value)}</b><br>${esc(body)}</p>`).join('')}</article>`).join('')}</div></section>`}
// Append after the historic bank so saved question identifiers keep their meaning.
function termItem(s,key,item){const group=finalTopics[s][key][0];addPractice(s,group,{scene:key,...item});}
function termPair(s,key,lesson,story,prompt,right,b,c,why,blank,answer,alternates=[]){
 const options=[right,b,c],shift=workshopBank[s].length%3;
 termItem(s,key,{lesson,story,kind:'choice',prompt,answer:right,options:options.slice(shift).concat(options.slice(0,shift)),why,hint:'圈出題目要找的線索，再回資料驗證。'});
 termItem(s,key,{lesson,story,kind:'text',prompt:blank,answer,accepted:[answer,...alternates],why,hint:'根據資料與題目的提示填答。'});
}
for(const [lesson,key,chars,entries] of [
 [11,'photo','斥肅遍玄痘腫敷央瞞庭徽袖擤涕鎂泛枇杷','斥責/ㄔˋ 嚴肅/ㄙㄨˋ 普遍/ㄅㄧㄢˋ 玄妙/ㄒㄩㄢˊ 青春痘/ㄉㄡˋ 紅腫/ㄓㄨㄥˇ 熱敷/ㄈㄨ 中央/ㄧㄤ 隱瞞/ㄇㄢˊ 庭院/ㄊㄧㄥˊ 校徽/ㄏㄨㄟ 衣袖/ㄒㄧㄡˋ 擤鼻涕/ㄒㄧㄥˇ 鼻涕/ㄊㄧˋ 鎂光燈/ㄇㄟˇ 泛黃/ㄈㄢˋ 枇杷/ㄆㄧˊ 枇杷/ㄆㄚˊ'],
 [12,'pen','拮据抄躡仿昨辯憊熬瘦咳徒懊悔啜泣吁撫酣','拮据/ㄐㄧㄝˊ 拮据/ㄐㄩ 抄寫/ㄔㄠ 躡手躡腳/ㄋㄧㄝˋ 模仿/ㄈㄤˇ 昨天/ㄗㄨㄛˊ 爭辯/ㄅㄧㄢˋ 疲憊/ㄅㄟˋ 熬夜/ㄠˊ 消瘦/ㄕㄡˋ 咳嗽/ㄎㄜˊ 徒勞/ㄊㄨˊ 懊惱/ㄠˋ 後悔/ㄏㄨㄟˇ 啜泣/ㄔㄨㄛˋ 哭泣/ㄑㄧˋ 長吁短嘆/ㄒㄩ 安撫/ㄈㄨˇ 酣睡/ㄏㄢ']]){
 const group=finalTopics.chi[key][0];writingLessons.push([group,entries,chars]);entries.split(' ').forEach((e,i)=>{const [word,sound]=e.split('/'),answer=chars[i];addPractice('chi',group+'・生字',{kind:'ink',scene:'glyph',lesson,prompt:`${word.replaceAll(answer,'□')}　（${sound}）`,answer,why:`對照「${word}」的字形與讀音 ${sound}。`,hint:'在田字格寫出空格裡的字。'});});
}
const photoStory='自編例文：那天，鏡頭才架好，我便把鼓起的臉頰藏到衣袖後。多年後翻開相簿，我看著那截皺巴巴的袖口，忍不住笑了。';
termPair('chi','photo',11,photoStory,'哪一處最能看出拍照時不想被注意？','把臉藏到衣袖後','翻開相簿','多年後笑了','藏臉是當時可見的動作；笑是多年後回想的反應。','從文中找兩字：作者把臉藏到什麼後面？','衣袖');
termPair('chi','photo',11,photoStory,'「多年後」在段落中有何作用？','從拍照現場轉到回憶','指出鏡頭位置','強調拍照花了很多年','「那天」與「多年後」是兩個時間線索。','摘錄三字，指出轉入回憶的時間詞。','多年後');
const penStory='自編導讀：父親只看見孩子白天打瞌睡，卻不知道他夜裡悄悄抄寫，想替家裡分擔工作。';
termPair('chi','pen',12,penStory,'父親可能誤解孩子，關鍵原因是什麼？','只看見結果，不知道夜裡的行動','知道孩子夜裡的全部行程','孩子不願意幫忙','分清人物各自知道的事，才解釋得了誤解。','從導讀摘錄兩字：孩子夜裡靠什麼工作幫忙？','抄寫');
termPair('chi','pen',12,penStory,'「悄悄」補充了行動的哪一面？','不想驚動別人的方式','工作的總時間','工作的報酬','修飾動作的詞說明怎麼做，而不是做多久。','摘錄導讀中表示「不聲張」的疊字詞。','悄悄');
const socialRows=[
 ['culture','市集有越南語和華語兩種導覽。','這筆資料直接支持什麼？','市集提供兩種語言的導覽','全市人人都會兩種語言','兩種文化完全相同','證據是市集的語言服務，範圍不等於全市人口。','市集使用不只一種語言提供資訊，可稱為（　）導覽。','多語',['多語言']],
 ['culture','甲、乙家庭慶祝同一節日，準備的食物不同。','如何解讀這兩次訪談？','家庭做法可以有差異','其中一戶一定做錯','大家的習俗一定不同','兩戶的差異提醒我們不能把一戶當成整個族群。','兩戶做法不同，表示家庭習俗有（　），不是誰對誰錯。','差異',['差別','不同']],
 ['fair','居民反映輪椅無法通過樓梯，館方增設坡道。','誰採取了改變入口的行動？','館方','反映困難的居民','每個讀者','居民提出困難，館方增設坡道；不要對調角色。','請從資料找出館方增設的設施名稱。','坡道'],
 ['fair','學校讓學生按興趣選社團，不按性別限制資格。','這項改變主要促進什麼？','性別平等','每人一定選相同社團','只能參加一類活動','平等是參與機會不受性別限制，不是要求選擇一樣。','不因性別限制參加資格，是促進性別（　）。','平等'],
 ['world','臺灣的民間醫療團體先向當地夥伴確認需求，再寄出設備。','為什麼先聯絡夥伴？','了解當地真正缺少什麼','所有地方缺的都一樣','只有政府可以交流','先確認需求，援助才用得到；民間團體也能參與。','依資料填兩字：採購之前先確認當地的（　）。','需求'],
 ['world','同一週，選手參加國際比賽，志工則協助海外救援。','哪句說明兩者的關係？','透過不同管道與世界交流','兩者都是外交官','兩者都在進行救災','看行動辨角色：比賽是體育交流，援助是人道交流。','參加國際球賽屬於（　）交流，不是醫療救援。','體育',['運動']]];
for(const [key,...row] of socialRows)termPair('social',key,4,...row);
const sciRows=[
 ['compass','桌面水平，附近無磁鐵；指針停止後大致沿南北方向。','什麼使磁針大致沿南北方向？','地球磁場','紙上的方位字樣','桌面顏色','磁針可自由轉動，會受地球磁場作用。','磁針能辨別方位，是因為受到地球的（　）作用。','磁場'],
 ['compass','原本指向北方的指針，在磁鐵靠近時轉向。','哪一句是直接觀察？','靠近後指針轉向','北方的位置改變了','拿開後必定永久失效','看到的是指針偏轉，不是地球方向改變。','讀方位前，要先移開旁邊造成干擾的（　）。','磁鐵'],
 ['coil','模擬吸起枚數：20 圈兩次為 3、5；40 圈兩次為 7、9。鐵芯及電流相同。','兩組每次平均吸起的枚數相差多少？','4 枚','6 枚','8 枚','先算平均 (3＋5)÷2＝4 和 (7＋9)÷2＝8，再相減。','40 圈組兩次試驗平均吸起幾枚？請填數字。','8',['八']],
 ['coil','甲組改變線圈圈數，也換了電池。乙組只改圈數並保持電流相同。','要研究圈數的影響，用哪組比較好？','乙組，只有一個研究因素改變','甲組，改得越多越好','兩組都能證明是電池造成差異','同時改兩個因素，無法分清結果差異來自哪一個。','乙組只改線圈的（　），不是同時換電池。','圈數'],
 ['switcher','起重機通電時吸起鐵片，斷電後鐵片落下。','這裡利用了電磁鐵的哪個特性？','可控制磁力來吸放','會吸起一切材料','斷電後磁力必定更強','電流控制磁力，適合需要切換吸放的裝置。','要讓起重機放下鐵片，可將電路（　）。','斷開',['切斷']],
 ['switcher','電鈴通電，電磁鐵吸引鐵片，槌子敲響鈴。','哪個說法符合裝置的先後？','鐵片被吸引才帶動敲擊','鈴先響才有電流','槌子敲擊才製造鐵片','沿通電、磁力、機械動作的順序追蹤。','依資料，電磁鐵直接吸引的是什麼零件？','鐵片']];
for(const [key,...row] of sciRows)termPair('science',key,4,...row);
const months='January February March April May June July August September October November December'.split(' ');
months.forEach((answer,i)=>termItem('english','birthday',{kind:'ink',prompt:`月曆上的 ${i+1} 月，英文怎麼寫？`,answer,why:`${i+1} 月是 ${answer}，開頭的 ${answer[0]} 要大寫。`,hint:'自己寫出月份全名，再逐字核對。'}));
for(const [prompt,answer,why] of [['詢問對方生日的日期。','When is your birthday?','用 When 問時間，用 your 指對方。'],['只說月份：My birthday is ___ May.','in','只說月份用 in。'],['指定日期：My birthday is ___ June 2nd.','on','有月也有日，用 on。'],['詢問今天幾月幾日。','What’s the date today?','date 問日期，day 可用來問星期幾。'],['寫出三月三日（月名＋序數縮寫）。','March 3rd','third 縮寫 3rd；月份開頭要大寫。'],['寫出十一月十二日（月名＋序數縮寫）。','November 12th','12 是 twelfth，縮寫 12th 而不是 12nd。']])termItem('english','birthday',{kind:'ink',prompt,answer,why,hint:'在橫線上寫完，再核對拼字或句型。'});
for(const r of [3,5,7,9]){
 math('單元 7・圓面積',`圓形貼紙直徑 ${2*r} 公分，面積多少？π 取 3.14。`,3.14*r*r,`直徑先除以 2 得半徑 ${r}，再算 3.14 × ${r} × ${r}。`,'平方公分');
 math('單元 8・認識速率',`小車 ${r*10} 秒走 ${r*60} 公尺，平均每秒走幾公尺？`,6,`距離 ${r*60} ÷ 時間 ${r*10}，是每秒 6 公尺。`,'公尺／秒');
 math('單元 8・認識速率',`每秒走 ${r} 公尺，換成時速是多少？`,3.6*r,`每小時 ${r} × 3600 公尺，再除以 1000 換公里。`,'公里／時');
 math('單元 8・認識速率',`以每分鐘 ${r*10} 公尺走 ${r*40} 公尺，需幾分鐘？`,4,`時間＝距離 ${r*40} ÷ 分速 ${r*10}。`,'分鐘');
}
for(const q of workshopBank.math){if(q.group==='單元 6・扇形面積')q.group='單元 7・扇形面積'; if(q.group.startsWith('單元 8'))q.scene='speed';if(q.group.startsWith('單元 7'))q.scene='area';}
// Draw across categories before revisiting one, with distinct question IDs.
function balancedPick(pool,key,count){
 const by=new Map();for(const q of examShuffle(pool)){const k=key(q);if(!by.has(k))by.set(k,[]);by.get(k).push(q);}
 const groups=examShuffle([...by.values()]),out=[];while(out.length<count){const n=out.length;for(const g of groups)if(g.length&&out.length<count)out.push(g.pop());if(out.length===n)throw Error('期末題庫類別不足');}return out;
}
function termExam(subject){
 const qs=workshopBank[subject], pool=qs.filter(q=>!q.group.startsWith('綜合複習'));
 if(subject==='math')return examShuffle(balancedPick(pool,q=>q.group.match(/單元 (\d+)/)[1],10));
 if(subject==='english')return examShuffle([...balancedPick(pool.filter(q=>!q.scene),q=>q.group,5),...examShuffle(pool.filter(q=>q.scene==='birthday')).slice(0,5)]);
 const parts=['choice','text'].map(kind=>{
  let picked;
  if(subject==='chi'){
   const byLesson=q=>q.lesson??(7+writingLessons.findIndex(([g])=>q.group===g));
   if(kind==='choice')picked=balancedPick(pool.filter(q=>q.kind===kind&&q.lesson),byLesson,10);
   else {const text=balancedPick(pool.filter(q=>q.kind==='text'),byLesson,6), ink=balancedPick(pool.filter(q=>q.kind==='ink'),byLesson,4);picked=[...text,...ink];}
  }else{
   const candidates=pool.filter(q=>q.kind===kind),historic=candidates.filter(q=>!q.scene),added=candidates.filter(q=>q.scene);
   const socialGroups=['戰後經濟・美援','戰後經濟・十大建設','戰後經濟・塑膠工業','戰後經濟・產業轉變','城鄉發展・生活影響'];
   const oldPool=subject==='social'?historic.filter(q=>socialGroups.includes(q.groupTag||q.group)):historic;
   picked=[...balancedPick(oldPool,q=>q.groupTag||q.group,5),...balancedPick(added,q=>q.scene,5)];
  }
  for(const q of picked)q.examSection=kind==='choice'?'選擇題':'填充題';return examShuffle(picked);
 });return parts.flat();
}
// Preserve retired IDs in local history; never draw unit 9 map questions in this term.
workshopBank.math=workshopBank.math.filter(q=>!q.prompt.startsWith('地圖上'));
