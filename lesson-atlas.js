// Each scene has selectable evidence. Both the chapter and the in-question hint use the same scene.
const lessonAtlas = {
 science: {
  duck: ['鴨子划水，哪裡動了？','蹼向後撥水，身體向前移。','duck',[
   ['看腳','向後撥水','盯著水面下的蹼。鴨腳向後撥水，這是看得見的動作。'],
   ['看身體','向前移動','再看身體相對於岸邊的位置。腳往後撥，鴨子往前移，兩個箭頭方向相反。'],
   ['說出推論','蹼有助推水','把兩個觀察連起來，可以提出「蹼有助於游泳」的解釋。至於牠要去哪裡，光看這個動作還無法判斷。']]],
  breath: ['魚和鯨都在水裡，氧從哪裡來？','先追蹤氧的來源，再找呼吸器官。','breath',[
   ['🐟 魚','水中的氧 → 鰓','魚讓水流經鰓。溶在水裡的氧經由鰓進入身體。'],['🐋 鯨','空氣中的氧 → 肺','鯨浮到水面，透過頭頂的呼吸孔吸入空氣，空氣進入肺。'],['找證據','看構造與換氣行為','看見動物住在海裡，只知道牠的生活環境。若要判斷牠如何呼吸，要找牠換氣的行為和器官。']]],
  joint: ['手肘怎麼把書抬起來？','肌肉拉動骨骼，骨骼繞關節轉動。','joint',[
   ['摸上臂','肌肉收縮','掌心朝上，慢慢彎手肘。用另一手摸上臂前側，可以感覺肌肉變硬。'],['找轉動處','手肘關節','把上臂貼在身旁，看看前臂從哪裡轉起來。關節像模型的活動扣。'],['對照模型','繩拉紙板','兩段硬紙板代表骨骼，活動扣代表關節。拉繩時兩塊板的夾角改變，板本身的長度維持原樣。']]],
  tool: ['怎麼替鳥喙模型辦一場公平比賽？','只改想比較的條件，記下每一回結果。','steps',[
   ['改一樣','夾子 ↔ 湯匙','想測工具形狀，就讓同一人用兩種工具分別取米粒。'],['固定條件','同樣米粒、同樣時間','如果湯匙取豆子、夾子取米粒，成績差就有兩種可能原因。'],['比結果','各 3 回，各 20 秒','每回計數再比較，結論寫「在取米粒的條件下」。換食物要重新觀察。']]],
  move: ['同樣向前，身體怎麼出力？','先指出哪裡動，再說怎麼移動。','steps',[
   ['🐇 兔','後腳蹬地','看腳和地面接觸的瞬間。後腳蹬地後，身體向前躍起。'],['🐍 蛇','軀幹彎曲','沿著身體看彎曲的位置怎麼改變，再看牠向哪個方向移動。'],['🐟 魚','尾部擺動','把「尾部左右擺」和「身體向前游」分開記下，就能用觀察說明運動。']]],
  rate: ['同樣成功 4 次，哪次較容易？','成功比例要同時看成功次數與嘗試次數。','steps',[
   ['甲次','4 成功／8 嘗試','8 次中成功 4 次，占一半。'],['乙次','4 成功／5 嘗試','5 次中成功 4 次，占五分之四。'],['讀出差別','次數相同，比例不同','只問成功幾次就看 4 次。問成功比例就把每次嘗試也算進去。']]],
  orchard: ['誰在果園裡留下痕跡？','辨認影響，要找出能支持原因的證據。','steps',[
   ['線索','果實破了一個洞','洞是能看到的現象。昆蟲、鳥或其他因素都可能造成損傷。'],['追查','影像拍到啄食','拍到鳥啄特定果實，便多了一項能連到原因的證據。鳥也可能取食果園中的昆蟲。'],['比較','同種果樹分組觀察','在相近條件下比較有防護與無防護的受損比例，也觀察防護是否讓動物受困。']]]
 },
 chi: {
  glyph:['把一個字放回田字格','先認詞義，注意部件的位置，再遮起來寫。','glyph',[
   ['讀詞','土壤','花盆裡的土能讓植物生長。把「土壤」念一遍，注意第二個字念 ㄖㄤˇ。'],['拆字','土 ＋ 襄','「壤」左邊是土字旁，右邊是襄。觀察左窄右寬的位置，土字旁最後一筆是提。'],['遮住再寫','在空中寫一次','遮住範字，先寫左邊，再寫右邊。點回「拆字」核對部件和筆畫。']]],
  evidence:['找出支持答案的那一句','圈題目問的事，把答案接回文中的詞句。','steps',[
   ['讀句子','小安擦掉草稿，重新畫了三次。','先想像你看到了什麼動作。'],['圈線索','重新畫了三次','「三次」支持他反覆嘗試。題目若問原因或性格，先找能支持解釋的詞句。'],['答完整','他願意耐心修改','把看法和線索接起來：「我從他重新畫了三次，看出他願意耐心修改。」']]],
  structure:['「然而」讓意思轉了彎','先分前後兩段，再抓關係和主旨。','steps',[
   ['前句','雨一直下','先說原來的情況。'],['轉折','然而','看到轉折詞，停一下，想一想後面可能和預期有什麼不同。'],['後句','他仍去赴約','摘要要保留天氣和人物的決定。比較兩篇時，可用相同欄位整理「處境、選擇、結果」。']]]
 },
 english: {
  order:['輪到你點餐了','聽到 what，先想要點的食物或飲料。','steps',[
   ['店員問','What would you like to drink?','找到 drink，要回答想喝的東西。問食物時把 drink 換成 eat。'],['客人答','I’d like some milk, please.','把想喝的東西放在 I’d like 後面。I’d 是 I would 的縮寫。'],['換個角色','Would you like some milk?','這次是在詢問要不要。接受可說 Yes, please.，婉拒可說 No, thank you.。']]],
  portion:['一碗變兩碗，哪個字要變？','先數容器，把數量變化寫在量詞上。','steps',[
   ['一碗','a bowl of noodles','把 a bowl of 當成一組，後面接食物。'],['兩碗','two bowls of noodles','第二碗出現時，bowl 加 s 變成 bowls。'],['換成杯子','two glasses of milk','glass 的複數加 es。寫完先讀數量和容器，再讀 of 後面的飲料。']]],
  spelling:['把 food 蓋起來拼一次','看清字母順序，再從記憶寫回來。','steps',[
   ['看單字','f ┃ oo ┃ d','把 food 分成三段看，中間有兩個 o。'],['遮住試寫','食物的英文怎麼拼？','在紙上或空中拼一次，再點「核對」。'],['核對','f → o → o → d','一次比對一個字母。回到手寫題也用同樣的方法。']]],
  phonics:['看得見 k，開頭聽到哪個音？','在常見 kn- 字首，保留 k 的拼寫，開頭讀 n 音。','steps',[
   ['看','knee','先圈開頭兩個字母 kn。'],['讀','kn → /n/','讀 knee 時從 n 的聲音開始。'],['寫','k ＋ n','把字念出來，再對照拼寫，檢查字首兩個字母都在。']]]
 },
 math: {
  ratio:['用方格看懂 2：3','每格代表同樣的量，先對齊順序與單位。','ratio',[
   ['看份數','橙色 2 份、藍色 3 份','橙：藍是 2：3，比值為 2 ÷ 3。題目若改問藍：橙，要調換順序。'],['算一份','總共 25 顆 ÷ 5 份','2＋3＝5 份。25 ÷ 5＝5，每一格代表 5 顆。'],['代回去','橙 10 顆、藍 15 顆','10＋15＝25，10：15 可化為 2：3，總數和比例都符合。']]],
  units:['倍數要用同一把尺','長度先換成同單位，再算比值。','steps',[
   ['標單位','90 公分、1.2 公尺','先找題目要比較的兩個量。'],['換單位','90 公分、120 公分','兩邊都換成公分，數字才可以直接比。'],['依序相除','90 ÷ 120＝0.75','若問前者是後者的幾倍，用前者除以後者。地圖題也先標好圖上與實地各自代表的單位。']]],
  map:['圖上的 1 公分代表多遠？','把圖上長度和實地距離排成對應的兩行。','steps',[
   ['先配對','1 公分 ↔ 4 公里','圖上每走一個 1 公分，實地就增加 4 公里。'],['看比例','3 公分 ↔ 12 公里','把左邊的 1 公分乘 3，右邊的 4 公里也乘 3。'],['反過來','20 公里 ÷ 4 ↔ 5 公分','題目若給實地距離，就先算有幾個 4 公里。答案要寫圖上的公分。']]],
  circle:['直徑、圓周長怎麼換？','圓周長是直徑的 π 倍。','steps',[
   ['找半徑','中心 → 圓邊','半徑 3 公分，穿過中心的直徑就是 6 公分。'],['繞一圈','6 × 3.14＝18.84','把圓邊繞完一圈，量到的是周長，單位是公分。'],['反過來算','18.84 ÷ 3.14＝6','已知周長想找直徑，可以除以 π。']]],
  sector:['手指沿著扇形走一遍','弧長看曲線，周長沿外框，面積看整塊。','sector',[
   ['描弧線','¼ 個圓周','半徑 8 公分、圓心角 90°。弧長＝2 × 3.14 × 8 × ¼＝12.56 公分。'],['走外框','弧＋兩條半徑','沿曲線走完還要沿兩條直邊回到起點。周長＝12.56＋8＋8＝28.56 公分。'],['塗面積','¼ 個圓面積','面積＝3.14 × 8 × 8 × ¼＝50.24 平方公分。同半徑的扇形，面積會隨圓心角按比例改變。']]]
 },
 // Scope: 福德國小 115 六上南一教學計畫，第 11–14 週 (curriculum.chc.edu.tw/years/115/public-attachments/86595).
 social: {
  economy:['第 1 課　戰後臺灣的經濟發展','沿時間線問三件事：缺什麼？怎麼解決？生活有什麼改變？','steps',[
   ['恢復生產','美援提供物資與資金','戰後物資短缺。以棉花為例，紡織廠有了原料，才能紡紗、織布，供應民生所需。'],
   ['擴大生產','加工出口與十大建設','加工出口區讓工廠集中生產外銷商品。後來政府推動十大建設，高速公路和港口改善運輸，鋼廠提供工業原料。'],
   ['發展科技','科學園區','從需要許多人組裝產品的工廠，到需要工程師研發晶片的企業，產業發展讓人們有了不同的工作選擇。']]],
  towns:['第 2 課　臺灣的城鄉發展','從工作在哪裡，追到人住在哪裡，再看交通和公共服務的需求。','steps',[
   ['找工作','工廠與交通樞紐','工廠設在交通方便的地方，方便進料和運貨，也吸引附近居民來工作。'],
   ['看人口','通勤或搬家','有人白天到市區上班、晚上回家，有人搬到工作地附近。只有後者改變了居住地。'],
   ['看生活','工作機會與生活壓力','就業集中帶來商機，也可能增加尖峰車流。想判斷影響，可比較同一路段、同一時段的車流與候車紀錄。']]],
  aid:['美援怎麼進到臺灣家庭？','美國提供資金和物資，協助臺灣恢復生產、改善生活。','steps',[
   ['找年代','1951–1965 年','這段時期，美國大規模提供經濟援助，簡稱「美援」。美元是美國的貨幣，也能用來表示援助的價值。'],
   ['跟一批棉花','棉花 → 紡紗 → 織布','如果你是紡織廠員工，收到美援棉花，就有原料可以紡成紗，再織成布。這是物資幫助產業恢復生產的一個例子。'],
   ['跟一袋小麥','小麥 → 麵粉 → 麵食','小麥磨成麵粉後，可以做成麵條或饅頭。從早餐桌往回追，就能說出美援如何影響日常生活。']]],
  plastics:['美援與臺灣塑膠工業','從一根水管往回找：製品來自塑膠原料，生產原料需要工廠和設備。','steps',[
   ['看製品','家裡的塑膠水管','高雄市立歷史博物館收藏了一張早年工廠製作塑膠管的照片。看看家裡的水管，想一想：工人需要先拿到什麼材料？'],
   ['找原料','塑膠粉 → 塑膠水管','當時臺灣的工廠生產一種叫 PVC 的塑膠原料，其他工廠把它加工成水管等製品。兩種工廠各自完成了一道工作。'],
   ['追到設廠時','1950 年代的美援與民間投資','政府為塑膠工業計畫申請美援，王永慶等人投資設廠。美援協助取得生產設備，臺灣也開始能自己製造塑膠原料。']]],
  ten:['十大建設改變了什麼？','1970 年代政府推動十大建設，可以用「運得動、造得出、有電用」記住它們。','steps',[
   ['運得動','交通 6 項','手指跟著貨物走一趟。陸路有中山高速公路、北迴鐵路、縱貫鐵路電氣化；海運有臺中港、蘇澳港；空運有桃園國際機場（當時稱中正國際機場）。'],
   ['造得出','重工業 3 項','大煉鋼廠生產鋼材，大造船廠建造船舶，石油化學工業供應化學原料。想想一艘貨輪，需要哪些產業一起工作？'],
   ['有電用','能源 1 項','核能發電廠供應電力。把三組加起來，交通 6 項＋重工業 3 項＋能源 1 項，共 10 項。']]],
  share:['讀表練習（模擬資料）｜占比和人數','先看每一年的總人數，再算占比代表多少人。','share',[
   ['早期','800 人的 30%','長條代表全部就業者，著色部分占 30%。農業就業者有 800 × 0.30＝240 人。'],['後期','1,200 人的 25%','這次全部就業者變成 1,200 人。農業就業者有 1,200 × 0.25＝300 人。'],['兩期比較','占比減 5 個百分點，人數增 60 人','先說明比較的是人數還是占比，再說明是哪一地、哪兩年的結果。']]],
  migration:['應用練習｜通勤與人口遷移','通勤看往返，遷移看居住地改變。','steps',[
   ['早上','家 → 工廠','村民搭公車去鄰鎮工作，先記錄這趟移動的目的。'],['晚上','工廠 → 家','晚上回原來的家，可支持「通勤」的解釋。'],['讀遷移表','遷入 70 − 遷出 40＝淨增 30','遷移資料記的是住處改變。想知道總人口增減，還要看出生與死亡。']]],
  industry:['產業轉變與工作機會','找一找誰提供原料、誰加工、誰提供服務，再看技術改變了哪些工作。','steps',[
   ['分辨工作','生產 → 加工 → 銷售','種植作物屬於農業，把農產加工成食品屬於工業，販售食品或帶人參觀則提供服務。'],
   ['比較工廠','人力組裝與設備操作','同樣是製造產品，有的工作靠許多人組裝，有的需要技術人員設計產品、維修設備。'],
   ['看科技業','設計與研發','科學園區聚集科技企業與人才。工程師設計晶片、測試效能，運用的是研究與開發的能力。']]],
  links:['交通與城鄉交流','追蹤人、貨物和服務往哪裡去，就能看出城鄉怎麼互相依靠。','steps',[
   ['看交通','比較同一路線','道路改善可能縮短運送時間，使生產者接到更遠地區的訂單。可以用通車前後的送貨紀錄檢查。'],
   ['看交流','兩個方向','農村供應城市所需的農產，城市也可能供應農村需要的機械與維修服務。畫兩支箭頭，各寫出運送的物品或服務。'],
   ['找證據','地點、時間、對象','一個地區的案例只能支持當地的結論。想知道其他地區是否相同，要再收集當地資料。']]]
 }
};
const atlasGroupMap = {
 '戰後經濟・塑膠工業':'plastics','戰後經濟・美援':'aid','戰後經濟・十大建設':'ten',
 '實驗・構造與功能':'tool','讀表・觀察與推論':'duck','辨析・呼吸構造':'breath','模型・骨骼與運動':'joint','比較・運動方式':'move','實驗・條件與對照':'tool','讀表・兩步推理':'rate','閱讀・動物與生活':'orchard',
 '拼字與點餐詞':'spelling','量詞與片語':'portion','自己寫一句':'order',
 '讀表・比例和人數':'share','讀表・產業比較':'share','讀表・人口移動':'migration','因果・城鄉生活':'migration','因果・產業分工':'industry','比較・工業轉變':'industry','排序・交通與市場':'links','證據・城鄉連結':'links',
 '戰後經濟・產業轉變':'economy','城鄉發展・生活影響':'towns'
};
function pickScene(subject,q){
 const p=q.prompt;
 if(atlasGroupMap[q.group])return atlasGroupMap[q.group];
 switch(subject){
  case 'chi': return q.kind==='ink'||/生字/.test(p)?'glyph':/然而|雖然|摘要|筆記/.test(p)?'structure':'evidence';
  case 'math': if(/地圖/.test(p))return 'map';if(/扇形|半圓/.test(p))return 'sector';if(/圓周長|圓直徑|圓半徑/.test(p))return 'circle';return /繩|公尺|地圖/.test(p)?'units':'ratio';
  case 'english': if(/kn-/i.test(p))return 'phonics';return /量詞|片語|bowl|glass/i.test(p)?'portion':'order';
  case 'social':if(/城鄉|工業區/.test(p))return 'towns';
   return /歷史/.test(p)?'economy':'share';
  case 'science':if(/呼吸/.test(p))return 'breath';if(/手肘/.test(p))return 'joint';if(/鳥喙|公平/.test(p))return 'tool';return /運動方式/.test(p)?'move':'duck';
 }
}
function sceneArt(kind,step){
 switch(kind){
  case 'duck':return `<div class="duck-scene" aria-hidden="true"><div class="duck-body"><i></i><b></b><em></em></div><span class="duck-forward">身體往前 →</span><span class="duck-back">← 蹼往後撥</span></div>`;
  case 'breath':return `<div class="oxygen-paths" aria-hidden="true"><div><strong>🐟 魚</strong><span>水中的氧</span> → <b>鰓</b> → 身體</div><div><strong>🐋 鯨</strong><span>空氣中的氧</span> → <b>肺</b> → 身體</div></div>`;
  case 'joint':return `<div class="arm-scene" aria-hidden="true"><i class="upper-bone"></i><i class="fore-bone"></i><i class="pull-muscle"></i><i class="elbow-pin"></i><span>${['肌肉拉動','關節是轉動處','活動扣連著兩段板'][step]}</span></div>`;
  case 'glyph':return `<div class="atlas-glyph" aria-hidden="true">${step===2?'？':step===1?'土　襄':'壤'}</div>`;
  case 'ratio':return `<div class="atlas-ratio" aria-label="橙色兩份，藍色三份">${[0,1,2,3,4].map(i=>`<i class="${i<2?'orange':'blue'}">${step===0?'一份':'5'}</i>`).join('')}</div>`;
  case 'sector':return `<div class="sector-stage" aria-hidden="true"><i></i><b></b><span>90°</span></div>`;
  case 'share':return `<div class="share-bars" aria-label="早期農業占三成，後期占四分之一"><div>早期 <i><b style="width:30%"></b></i> 30%</div><div>後期 <i><b style="width:25%"></b></i> 25%</div></div>`;
  default:return '';
 }
}
// Render from the same measurements as the question, including when reopened for review.
function geometryLesson(q){
 const {measure,angle,radius,fromAngle,fromArea}=q.geometry;
 const diameter=2*radius;
 const round=value=>Number(value.toFixed(3));
 function diagram(degrees,label){
  const shape=degrees===180?'half':degrees===90?'quarter':'slice';
  return `<figure class="problem-figure"><div class="problem-shape ${shape}" style="--angle:${degrees}deg" aria-hidden="true"></div><figcaption>${esc(label)}</figcaption></figure>`;
 }
 let figures,focus,working;
 if(measure==='compare'){
  figures=diagram(fromAngle,`${fromAngle}° · ${fromArea} 平方公分`)+diagram(angle,`${angle}° · 面積待求`);
  focus='兩塊扇形來自同一個圓，半徑相同。圓心角變成幾倍，面積就變成幾倍。';
  working=`先算 ${angle} ÷ ${fromAngle}＝${angle/fromAngle}，再算 ${fromArea} × ${angle/fromAngle}＝${round(fromArea*angle/fromAngle)} 平方公分。`;
 }else if(measure==='concept'){
  figures=diagram(angle,'示意圖');focus='從圓心順著一條半徑走到圓邊，走完弧線，再沿另一條半徑回到圓心。';working=q.why;
 }else if(measure==='perimeter'){
  figures=diagram(angle,`底邊是直徑 ${diameter} 公分（180° 半圓）`);
  focus='手指從底邊左端出發，沿彎邊走到右端，再沿直徑走回起點。';
  const arc=round(diameter*3.14/2);
  working=`彎邊長 ${diameter} × 3.14 ÷ 2＝${arc} 公分。加上直邊，周長是 ${arc}＋${diameter}＝${round(arc+diameter)} 公分。`;
 }else{
  figures=diagram(angle,`半徑 ${radius} 公分 · ${angle}°`);
  if(measure==='arc'){
   focus='用手指描過彎邊。先求整個圓的周長，再取圓心角占整圈的那一部分。';
   working=`2 × ${radius} × 3.14 × ${angle}/360＝${round(2*radius*3.14*angle/360)} 公分。`;
  }else{
   focus='看著塗色的部分。先求整個圓的面積，再取塗色扇形占整圓的那一部分。';
   working=`3.14 × ${radius} × ${radius} × ${angle}/360＝${round(3.14*radius*radius*angle/360)} 平方公分。`;
  }
 }
 const title={perimeter:'沿著半圓紙片走一圈',area:'找出扇形面積',arc:'沿著彎邊找弧長',compare:'比較兩塊扇形',concept:'沿著扇形走一圈'}[measure];
 return `<article class="atlas-card" data-measure="${measure}"><h3>${title}</h3><div class="problem-figures">${figures}</div><p class="atlas-note">${esc(focus)}</p><details><summary>看解題步驟</summary><p>${esc(working)}</p></details></article>`;
}
function atlasMarkup(subject,key,step=0){
 const [title,focus,kind,steps]=lessonAtlas[subject][key];
 const buttons=steps.map(([label,value],i)=>`<button type="button" data-step="${i}" aria-pressed="${i===step}"><small>${esc(label)}</small><strong>${esc(value)}</strong></button>`).join('');
 return `<article class="atlas-card" data-atlas="${subject}" data-topic="${key}" data-frame="${step}"><h3>${esc(title)}</h3>${sceneArt(kind,step)}<div class="atlas-steps" aria-label="點選圖解步驟">${buttons}</div><p class="atlas-note" aria-live="polite">${esc(steps[step][2])}</p><p class="atlas-focus"><b>重點</b><mark>${esc(focus)}</mark></p></article>`;
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-step]');if(!button)return;
 const card=button.closest('[data-atlas]');if(!card)return;
 const step=Number(button.dataset.step),[,,kind,steps]=lessonAtlas[card.dataset.atlas][card.dataset.topic];
 card.dataset.frame=String(step);card.querySelectorAll('[data-step]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===step)));
 const visual=card.querySelector('h3').nextElementSibling;
 if(kind!=='steps')visual.outerHTML=sceneArt(kind,step);
 card.querySelector('.atlas-note').textContent=steps[step][2];
});
