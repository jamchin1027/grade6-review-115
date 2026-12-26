// Fixed, source-mapped adaptations. Index order and question IDs are saved progress keys.
const PAST_SOURCES = {
 "c2": [
  "桃子腳國小 112 上・國語期末",
  "https://drive.google.com/file/d/19OjDXjl36XM4BFATeJH5zxXJrMi1cJwS/view"
 ],
 "c4": [
  "桃子腳國小 113 上・國語期末",
  "https://drive.google.com/file/d/1Pq3VcLDDB-Ur5rWSCvmLnpFf-KfgVqFI/view"
 ],
 "c6": [
  "和順國小 114 上・國語第二次評量",
  "https://drive.google.com/file/d/1vyq1oroJAkCJ-eS-AtLaEytFzy2Jc57C/view"
 ],
 "m2": [
  "興南國小 109 上・數學期末",
  "https://drive.google.com/file/d/1-dLmGrmSjmS0cVyZER-mFwLuAsvQVmY-/view"
 ],
 "mw": [
  "和順國小 114 上・數學第二次評量",
  "https://drive.google.com/file/d/1aPdegh6dLS20zD0lCwkeCW-oyfKEtS8g/view"
 ],
 "ms": [
  "和順國小 112 上・數學第二次評量",
  "https://drive.google.com/file/d/1BIe-NH9MlToPh_nkQcx_ZoEp6Qt86IOq/view"
 ],
 "ma": [
  "安和國小 112 上・數學期末",
  "https://drive.google.com/file/d/1vSPh9pp1jh5pF4rbVve4AdKYOGbYEdOA/view"
 ],
 "s1": [
  "和順國小 113 上・社會第二次評量",
  "https://drive.google.com/file/d/1VBAi2EAxAVVOtE8GDecxShWN1N1X6Ab7/view"
 ],
 "s2": [
  "海佃國小 110 上・社會期末",
  "https://drive.google.com/file/d/1XEnQnb-taojURBS4OeHIpIu9beyppcx6/view"
 ],
 "a": [
  "桃子腳國小 114 上・自然第二次評量",
  "https://drive.google.com/file/d/1gnQ1KgFNKwiPI6ezRb3niMlCCqMx6y3u/view"
 ],
 "b": [
  "和順國小 114 上・自然第二次評量",
  "https://drive.google.com/file/d/1C_e0B243sqxvjdTOHYYmPZ0zWKwz0a2K/view"
 ],
 "t": [
  "太平國小 112 上・自然期末",
  "https://drive.google.com/file/d/1PRIqzLIVrk_BxbylBLc0Bc6XkVocqsbS/view"
 ],
 "e": [
  "桃子腳國小 113 上・英文期末",
  "https://drive.google.com/file/d/1TEUtrtrOhMTG_I8CFhUH3pb12zln9LJL/view"
 ],
 "e109": [
  "臺南慈濟高中 109 小六菁英盃・英文（補充考點，非期末段考）",
  "https://www.tcsh.tn.edu.tw/files/teaching_affairs/109-eng.pdf"
 ],
 "e111": [
  "臺南慈濟高中 111 小六菁英盃・英文（補充考點，非期末段考）",
  "https://www.tcsh.tn.edu.tw/files/teaching_affairs/111-eng.pdf"
 ],
 "e112": [
  "臺南慈濟高中 112 小六菁英盃・英文（補充考點，非期末段考）",
  "https://www.tcsh.tn.edu.tw/files/teaching_affairs/112-eng.pdf"
 ],
 "e113": [
  "臺南慈濟高中 113 小六菁英盃・英文（補充考點，非期末段考）",
  "https://www.tcsh.tn.edu.tw/files/teaching_affairs/113-eng.pdf"
 ],
 "e114": [
  "臺南慈濟高中 114 小六菁英盃・英文（補充考點，非期末段考）",
  "https://www.tcsh.tn.edu.tw/files/teaching_affairs/114-eng.pdf"
 ]
};
const PAST_PAPERS = {
chi:[
{id:"past-chi-1",title:"讀懂取捨",questions:[
{"id":"past-chi-1-1","src":"c6","ref":"五1","kind":"choice","prompt":"〈明智的抉擇〉裡，哪個做法最符合作者的立場？","answer":"先估時間，再決定先完成哪件事","why":"抉擇不是全要或全放棄，而是考量能力與輕重。","options":["先估時間，再決定先完成哪件事","把能報名的活動都排進同一天","遇到困難就取消所有目標"]},
{"id":"past-chi-1-2","src":"c4","ref":"三10","kind":"choice","prompt":"爺爺用燒水講道理。若木柴有限，哪種做法比喻「縮小目標」？","answer":"減少壺中的水","why":"木柴是資源，待燒開的水量才對應目標的多寡。","options":["把壺換得更大並裝滿水","減少壺中的水","往旁邊再加一壺水"]},
{"id":"past-chi-1-3","src":"c2","ref":"二7","kind":"choice","prompt":"同學只記下「摘花苞」。筆記還少了哪一層？","answer":"例子要說明的人生道理","why":"主旨要能涵蓋不同例子，不只記一個動作。","options":["花瓣的顏色","花盆的大小","例子要說明的人生道理"]},
{"id":"past-chi-1-4","src":"c6","ref":"五1","kind":"choice","prompt":"校刊截稿和才藝表演撞期。哪句話表現出「衡量」？","answer":"我先確認兩項各要幾小時","why":"衡量需要比較可用時間、能力及任務需要。","options":["我先確認兩項各要幾小時","反正我一定都做得完","我只選名字最長的一個"]},
{"id":"past-chi-1-5","src":"c4","ref":"三10","kind":"choice","prompt":"讀燒水的譬喻時，把有限的木柴比作人的什麼？","answer":"可用的時間和精力","why":"燃料支持燒水，就像時間和精力支持完成目標。","options":["追求的目標數目","可用的時間和精力","別人給的成績"]},
{"id":"past-chi-1-6","src":"c2","ref":"二7","kind":"text","prompt":"「明智的抉擇」中，哪一個詞表示在幾種可能之間做選擇？","answer":"抉擇","why":"直接從題名找出表示取捨的兩個字。"},
{"id":"past-chi-1-7","src":"c6","ref":"一・字音字形 4","kind":"ink","prompt":"步伐不穩，走得□跚（ㄆㄢˊ）。","answer":"蹣","why":"足部表示與腳步有關。"},
{"id":"past-chi-1-8","src":"c6","ref":"一・字音字形 7","kind":"ink","prompt":"為全隊□牲自己的時間（ㄒㄧ）。","answer":"犧","why":"犧牲的第一字有牛部。"},
{"id":"past-chi-1-9","src":"c4","ref":"一・字音字形 17","kind":"ink","prompt":"穿過一片草□（ㄘㄨㄥˊ）。","answer":"叢","why":"草叢指聚在一起的草。"},

{"id":"past-chi-1-10","src":"c4","ref":"一・字音字形 16","kind":"ink","prompt":"一顆嫩□探出土面（ㄧㄚˊ）。","answer":"芽","why":"植物初生的部分用草字頭。"},
]},
{id:"past-chi-2",title:"跟著布萊恩想辦法",questions:[
{"id":"past-chi-2-1","src":"c2","ref":"二4","kind":"choice","prompt":"〈飢渴好「火」伴〉裡，需要一再「餵食」的是誰？","answer":"火焰","why":"火要持續有燃料，作者才把它寫成會飢餓的朋友。","options":["手斧","野鳥","火焰"]},
{"id":"past-chi-2-2","src":"c2","ref":"二4","kind":"choice","prompt":"題名將「夥伴」換成「火伴」，哪兩層意思同時出現？","answer":"火焰與陪伴","why":"聲音讓人想到夥伴，字形又點出火。","options":["火焰與陪伴","飢餓與採果","工具與迷路"]},
{"id":"past-chi-2-3","src":"c6","ref":"五2","kind":"choice","prompt":"整理布萊恩的心情時，哪件事最適合放在振奮之前？","answer":"終於看到火苗穩定燃燒","why":"先找事件轉折，才推論心情如何改變。","options":["還沒有嘗試生火","終於看到火苗穩定燃燒","決定不再想任何方法"]},
{"id":"past-chi-2-4","src":"c2","ref":"二12","kind":"choice","prompt":"要證明布萊恩會反省，哪一項是最有力的證據？","answer":"失敗後回想原因並改變做法","why":"反省的證據是檢討和調整，不是環境或無關感受。","options":["森林很安靜","他一度想念家人","失敗後回想原因並改變做法"]},
{"id":"past-chi-2-5","src":"c2","ref":"二18","kind":"text","prompt":"「布萊恩看著火，他總算鬆了口氣。」這個自編句是第幾人稱敘述？填一個國字。","answer":"三","why":"敘述者用名字和「他」講人物的事，是第三人稱。"},
{"id":"past-chi-2-6","src":"c2","ref":"二4","kind":"choice","prompt":"自編句「小火苗張口討晚餐」把火當人來寫，是哪種修辭？","answer":"擬人","why":"張口討晚餐是加在人身上的動作，句子將它給了火。","options":["排比","擬人","誇飾"]},
{"id":"past-chi-2-7","src":"c6","ref":"一・字音字形 1","kind":"ink","prompt":"營火□熱，請退後一步（ㄔˋ）。","answer":"熾","why":"熾熱指非常熱，左邊是火。"},
{"id":"past-chi-2-8","src":"c6","ref":"一・字音字形 2","kind":"ink","prompt":"炊煙□裊升起（ㄋㄧㄠˇ）。","answer":"裊","why":"裊裊形容煙輕柔上升。"},
{"id":"past-chi-2-9","src":"c4","ref":"一・字音字形 23","kind":"ink","prompt":"火□照亮營地（ㄧㄢˋ）。","answer":"焰","why":"火焰是燃燒時發光的部分。"},
{"id":"past-chi-2-10","src":"c4","ref":"一・字音字形 25","kind":"ink","prompt":"他雖然失敗了，並不□喪（ㄊㄨㄟˊ）。","answer":"頹","why":"頹喪寫出精神消沉。"},
]},
{id:"past-chi-3",title:"從戰局讀因果",questions:[
{"id":"past-chi-3-1","src":"c6","ref":"五6","kind":"choice","prompt":"整理〈火燒連環船〉時，哪一項應記在「戰後結果」欄？","answer":"孫權在江南的勢力得到鞏固","why":"先問在交戰前還是交戰後，避免把計畫當作結果。","options":["兩軍仍在準備交戰","孫權在江南的勢力得到鞏固","有人正在提出作戰計畫"]},
{"id":"past-chi-3-2","src":"c6","ref":"五6","kind":"choice","prompt":"赤壁一戰後，說「曹操靠這一戰占領江南」錯在哪裡？","answer":"顛倒了勝敗","why":"這次戰役曹軍受挫，不能把曹操寫成攻下江南的勝方。","options":["把地點寫成北方","少寫一個季節","顛倒了勝敗"]},
{"id":"past-chi-3-3","src":"c6","ref":"五6","kind":"choice","prompt":"「戰後形成三方鼎立的形勢」中的「鼎立」，在這裡指什麼？","answer":"三股勢力並存","why":"「鼎」的三足比喻三方並立，而不是統一。","options":["三股勢力並存","三方合為同一國","三方立刻各自投降"]},
{"id":"past-chi-3-4","src":"c4","ref":"三3","kind":"choice","prompt":"自編戰報「準備工作萬事俱備」：「俱」可換成哪個字？","answer":"都","why":"俱是全部、都，不是僅有或尚缺。","options":["只","都","缺"]},
{"id":"past-chi-3-5","src":"c4","ref":"三12","kind":"text","prompt":"自編句「江上的火光如白晝般明亮」，哪個字是明顯的比喻詞？","answer":"如","why":"「如」把火光的亮度與白晝連在一起。"},
{"id":"past-chi-3-6","src":"c6","ref":"五6","kind":"choice","prompt":"想用一句話寫赤壁戰後的局勢，哪句避免了過度推論？","answer":"戰役影響了後來三方的勢力消長","why":"一場戰役的結果不能推成永久不變的局面。","options":["戰役影響了後來三方的勢力消長","從此再沒有戰爭","所有領土永遠不再改變"]},
{"id":"past-chi-3-7","src":"c6","ref":"一・字音字形 8","kind":"ink","prompt":"要□固已守住的陣地（ㄍㄨㄥˇ）。","answer":"鞏","why":"鞏固指使事物穩定、不動搖。"},
{"id":"past-chi-3-8","src":"c6","ref":"一・字音字形 3","kind":"ink","prompt":"火星向上□起（ㄘㄨㄢˋ）。","answer":"竄","why":"竄帶有快速移動的意思。"},
{"id":"past-chi-3-9","src":"c4","ref":"一・字音字形 13","kind":"ink","prompt":"船上備足了口□（ㄌㄧㄤˊ）。","answer":"糧","why":"糧食的糧是米部。"},
{"id":"past-chi-3-10","src":"c4","ref":"一・字音字形 14","kind":"ink","prompt":"椅子太硬，請在椅面放個坐□（ㄉㄧㄢˋ）。","answer":"墊","why":"坐墊放在椅面上，注意「墊」字底部是土。"},
]},
{id:"past-chi-4",title:"看戲與看照片",questions:[
{"id":"past-chi-4-1","src":"c6","ref":"五3","kind":"choice","prompt":"〈戲術〉用很少的字交代表演，閱讀時先圈哪一類詞最能復原流程？","answer":"動作詞","why":"表演由一連串動作組成；依動詞先後重建經過。","options":["動作詞","顏色詞","親屬稱謂"]},
{"id":"past-chi-4-2","src":"c6","ref":"五3","kind":"choice","prompt":"「又取又傾」呈現的表演節奏較接近哪一種？","answer":"動作緊接而來","why":"兩個動詞用「又」串接，重點是接連操作。","options":["每一動作都停很久","動作緊接而來","只描寫觀眾靜坐"]},

{"id":"past-chi-4-3","src":"c4","ref":"四 白話改寫","kind":"choice","prompt":"〈戲術〉寫桶「中空」。若做成道具圖卡，桶內應怎麼畫？","answer":"內部留空","why":"先把文言詞換成白話，再檢查圖像是否一致。","options":["填滿石頭","畫成一整塊木頭","內部留空"]},
{"id":"past-chi-4-4","src":"c4","ref":"三6","kind":"choice","prompt":"〈紀念照〉中一樣用品反覆使用，最能看出哪種生活態度？","answer":"節儉","why":"從重複使用物品的行為，推回珍惜物資的態度。","options":["節儉","炫耀","挑剔"]},
{"id":"past-chi-4-5","src":"c6","ref":"五4","kind":"choice","prompt":"母親央請父親拍照時別發脾氣，這個動作最能看出什麼？","answer":"想讓氣氛緩和","why":"「央請」是懇求，要結合她想避免衝突的情境。","options":["想取消拍照","想讓氣氛緩和","不在意家人的心情"]},
{"id":"past-chi-4-6","src":"c4","ref":"三9","kind":"text","prompt":"〈紀念照〉提到日本鹿兒島的知名地景，作為照片背景。它叫什麼？","answer":"櫻島","why":"把地點「鹿兒島」和背景地景「櫻島」分開記。"},
{"id":"past-chi-4-7","src":"c4","ref":"一・字音字形 2","kind":"ink","prompt":"□刻之間，台上的桶不見了（ㄑㄧㄥˇ）。","answer":"頃","why":"頃刻指很短的時間，別寫成傾斜的傾。"},
{"id":"past-chi-4-8","src":"c4","ref":"一・字音字形 22","kind":"ink","prompt":"表演者從桶裡□水（ㄧㄠˇ）。","answer":"舀","why":"用器具取液體是舀。"},
{"id":"past-chi-4-9","src":"c4","ref":"一・字音字形 21","kind":"ink","prompt":"表演前先捲起衣□（ㄒㄧㄡˋ）。","answer":"袖","why":"衣袖是衣服的一部分，左邊是衣部。"},
{"id":"past-chi-4-10","src":"c4","ref":"一・字音字形 10","kind":"ink","prompt":"他用毛巾熱□（ㄈㄨ）。","answer":"敷","why":"將布或藥貼在一處，是敷。"},
]},
{id:"past-chi-5",title:"讀懂父子心情",questions:[
{"id":"past-chi-5-1","src":"c2","ref":"二6","kind":"choice","prompt":"〈少年筆耕〉裡，敘里奧悄悄幫父親工作，主要是為了什麼？","answer":"分擔家計","why":"先辨認行動的用意，再看意料之外的後果。","options":["故意讓功課退步","向同學炫耀字跡","分擔家計"]},
{"id":"past-chi-5-2","src":"c6","ref":"五5","kind":"choice","prompt":"父親明白孩子深夜工作的原因後，為什麼懊悔？","answer":"發現自己先前誤會了孩子","why":"同一件事在知道真相前後，父親有不同理解。","options":["發現自己先前誤會了孩子","發現孩子不肯幫忙","覺得兒子寫字太好"]},
{"id":"past-chi-5-3","src":"c2","ref":"二18","kind":"text","prompt":"自編句「我把桌上的筆收好，怕父親看見」若由敘里奧親自說，是第幾人稱？填一個國字。","answer":"一","why":"「我」是故事中的人物自己開口。"},
{"id":"past-chi-5-4","src":"c4","ref":"三11","kind":"choice","prompt":"兩個人物輪流開口說話，讀者由語氣推知他們的心情。這種描寫叫什麼？","answer":"對話","why":"辨認寫法要看文字如何呈現，而不是只看故事內容。","options":["倒敘","場景轉換","對話"]},
{"id":"past-chi-5-5","src":"c6","ref":"五5","kind":"choice","prompt":"下列哪個順序符合〈少年筆耕〉中誤會的發展？","answer":"孩子默默幫忙→父親誤解→真相揭開","why":"隱瞞使父親一時只看到孩子疲倦的表現。","options":["孩子默默幫忙→父親誤解→真相揭開","父親先道歉→孩子才第一次幫忙→發生誤會","真相揭開→父親第一次誤解→孩子從未幫忙"]},
{"id":"past-chi-5-6","src":"c2","ref":"二6","kind":"choice","prompt":"若要從父親的角度讀這一課，哪個問題最有用？","answer":"他當時知道哪些事，還不知道哪些事？","why":"理解觀點要比較人物當時掌握的線索。","options":["故事一共印了幾行？","他當時知道哪些事，還不知道哪些事？","哪個角色名字筆畫最多？"]},
{"id":"past-chi-5-7","src":"c6","ref":"一・字音字形 9","kind":"ink","prompt":"他□手躡腳走進書房（ㄋㄧㄝˋ）。","answer":"躡","why":"躡手躡腳形容輕聲走動。"},
{"id":"past-chi-5-8","src":"c6","ref":"一・字音字形 11","kind":"ink","prompt":"熬夜後難免疲□（ㄅㄟˋ）。","answer":"憊","why":"疲憊的憊下方是心。"},
{"id":"past-chi-5-9","src":"c6","ref":"一・字音字形 14","kind":"ink","prompt":"知道真相後，他很□悔（ㄠˋ）。","answer":"懊","why":"懊悔是心情，用豎心旁。"},
{"id":"past-chi-5-10","src":"c6","ref":"一・字音字形 15","kind":"ink","prompt":"坐下來仔細□聽（ㄑㄧㄥ）。","answer":"傾","why":"傾聽的傾念第一聲，不是頃刻的頃。"},
]},
],
social:[
{id:"past-social-1",title:"戰後復原",questions:[
{"id":"past-social-1-1","src":"s1","ref":"二5","kind":"text","prompt":"「美援」的「美」指哪個國家？","answer":"美國","why":"援是協助，美援指美國提供的援助。"},
{"id":"past-social-1-2","src":"s1","ref":"五1(1)","kind":"choice","prompt":"資料寫到一袋麵粉，不是一張鈔票。這表示援助也可以是哪種形式？","answer":"物資","why":"能用來生活或生產的實物也能是援助。","options":["只能是現金","物資","只能是土地"]},
{"id":"past-social-1-3","src":"s1","ref":"五1(2)","kind":"choice","prompt":"美援帶來小麥。哪個生活變化與這則證據最直接相關？","answer":"麵包等麵食增加","why":"有新的食物選擇，不等於傳統食物消失。","options":["所有人不再吃米","當時已經有高鐵","麵包等麵食增加"]},
{"id":"past-social-1-4","src":"s1","ref":"二5","kind":"choice","prompt":"「美元」和「美援」可以直接畫等號嗎？","answer":"不行，前者是貨幣，後者是援助","why":"讀資料要分清計價單位與行動的性質。","options":["不行，前者是貨幣，後者是援助","可以，任何美元都是援助","可以，援助只會是一元"]},
{"id":"past-social-1-5","src":"s2","ref":"二8","kind":"choice","prompt":"老照片裡有中美合作麵粉袋做的衣物，可以直接支持哪個推論？","answer":"部分家庭曾再利用物資包裝","why":"一件物品是局部證據，不能推到每一戶。","options":["每戶都有一模一樣的衣服","部分家庭曾再利用物資包裝","照片是在科學園區拍的"]},

{"id":"past-social-1-6","src":"s1","ref":"二5","kind":"choice","prompt":"「美援幫助戰後復原」能不能推出「所有建設全靠美援」？","answer":"不能，助力之一不等於唯一原因","why":"注意題幹中的「所有」「全靠」。","options":["能，兩句話完全相同","能，有援助就不必再投資","不能，助力之一不等於唯一原因"]},
{"id":"past-social-1-7","src":"s2","ref":"二4","kind":"text","prompt":"原本進口的民生用品改在國內生產，稱為「進口□□」。填兩字。","answer":"替代","why":"國產商品替代部分進口品，不是停止一切貿易。"},
{"id":"past-social-1-8","src":"s1","ref":"一3","kind":"choice","prompt":"戰後為穩定經濟而進行幣制改革。發行的新貨幣叫什麼？","answer":"新臺幣","why":"先分清貨幣改革和物資援助是兩件事。","options":["麵粉券","新臺幣","加工券"]},
{"id":"past-social-1-9","src":"s1","ref":"二4","kind":"choice","prompt":"讓實際耕種的人有機會取得農地，主要希望改善什麼？","answer":"農民的生產條件與意願","why":"由受益對象「農民」連到政策目標。","options":["港口卸貨速度","國際航班數量","農民的生產條件與意願"]},
{"id":"past-social-1-10","src":"s2","ref":"三2","kind":"choice","prompt":"根據工作紀錄，只判斷甲工廠的工作，不算乙商店。甲的工作屬於哪種產業活動？","answer":"製造","why":"先圈地點「甲」，只讀同一列。「原料 → 成品」是製造；零售發生在乙，不能把兩列合在一起作答。","options":["製造","捕撈","零售"],"story":"一條塑膠水管的旅程（示意紀錄）","table":[["地點","工作紀錄"],["甲工廠","將塑膠原料加熱成形，製成水管"],["乙商店","將成品賣給住戶"]]},
]},
{id:"past-social-2",title:"從工廠到園區",questions:[
{"id":"past-social-2-1","src":"s1","ref":"一4","kind":"choice","prompt":"早期高雄加工出口區裡，哪份工作較符合當時主要的工業型態？","answer":"縫製外銷成衣","why":"這個時期多見需要大量人力的製造工作。","options":["設計先進晶片","開發手機作業系統","縫製外銷成衣"]},
{"id":"past-social-2-2","src":"s2","ref":"二9","kind":"text","prompt":"工廠把零件組成成品後銷往國外。區名裡表示「賣到國外」的是哪兩字？","answer":"出口","why":"加工說明製作過程，出口說明商品去向。"},
{"id":"past-social-2-3","src":"s1","ref":"三1(2)","kind":"choice","prompt":"兩家工廠產量相近，甲需要更多工人逐件縫製。甲較接近哪類產業？","answer":"勞力密集","why":"看生產對人力的需求，不是只看成品價格。","options":["無人自動化","勞力密集","純金融服務"]},
{"id":"past-social-2-4","src":"s1","ref":"一6","kind":"choice","prompt":"為發展科技產業，新竹設立哪一類園區？","answer":"科學園區","why":"科技研發與高科技製造是關鍵線索。","options":["國家公園","漁港","科學園區"]},
{"id":"past-social-2-5","src":"s1","ref":"二8","kind":"choice","prompt":"園區周邊增開通勤公車，最合理的原因是什麼？","answer":"上下班交通需求增加","why":"從工作機會連到通勤需求，避免說得過滿。","options":["上下班交通需求增加","居民全都改當司機","所有農地都變工廠"]},
{"id":"past-social-2-6","src":"s1","ref":"一8","kind":"choice","prompt":"工廠未處理廢水就排入農田附近的河川，最先要追查什麼？","answer":"水質與灌溉影響","why":"沿著「廢水→水源→農作」追查。","options":["商店招牌顏色","水質與灌溉影響","車站外語廣播"]},
{"id":"past-social-2-7","src":"s1","ref":"二14","kind":"choice","prompt":"地方工廠關閉，哪一群人最直接受到就業影響？","answer":"原廠員工","why":"把直接受影響的人和可能的後續變化分開。","options":["所有國外遊客","每一位學生","原廠員工"]},
{"id":"past-social-2-8","src":"s1","ref":"三1(1)","kind":"text","prompt":"第一個加工出口區設在臺灣哪個城市？","answer":"高雄","why":"它是臺灣早期出口加工的重要據點。"},
{"id":"past-social-2-9","src":"s2","ref":"三2","kind":"choice","prompt":"戰後產業發展的概略順序，哪項較合理？","answer":"輕工業→重工業→高科技產業","why":"這是政策重點的先後，不代表舊產業消失。","options":["高科技→輕工業→重工業","輕工業→重工業→高科技產業","重工業→高科技→輕工業"]},
{"id":"past-social-2-10","src":"s1","ref":"一12","kind":"choice","prompt":"臺灣自行車從代工走向研發與品牌，改變的重點是什麼？","answer":"提高產品價值及辨識度","why":"研發改進產品，品牌讓消費者認得它。","options":["只增加工時","停止與國外往來","提高產品價值及辨識度"]},
]},
{id:"past-social-3",title:"認識十大建設",questions:[
{"id":"past-social-3-1","src":"s2","ref":"一14","kind":"text","prompt":"十大建設中的交通建設有幾項？用阿拉伯數字填答。","answer":"6","why":"六交通、三重工、一能源，合計十項。"},
{"id":"past-social-3-2","src":"s2","ref":"三1(1)","kind":"choice","prompt":"中部的貨物要經海運出口，十大建設中最直接相關的是哪一項？","answer":"臺中港","why":"題幹同時給了「中部」和「海運」兩項線索。","options":["北迴鐵路","大煉鋼廠","臺中港"]},
{"id":"past-social-3-3","src":"s2","ref":"三1(2)","kind":"choice","prompt":"貨車沿西部南北向快速運貨，最直接利用哪項建設？","answer":"中山高速公路","why":"依運具分辨公路、海港和鐵路。","options":["中山高速公路","蘇澳港","核能發電廠"]},
{"id":"past-social-3-4","src":"s2","ref":"三1(3)","kind":"text","prompt":"讓宜蘭與花蓮之間的鐵路運輸更方便的是哪條鐵路？","answer":"北迴鐵路","why":"「北迴」連接宜蘭、花蓮；不要只答「鐵路電氣化」。"},
{"id":"past-social-3-5","src":"s2","ref":"三1(4)","kind":"choice","prompt":"重型機械工廠需要鋼材，哪一項建設最直接供應？","answer":"大煉鋼廠","why":"港口可運鋼，煉鋼廠才負責生產鋼材。","options":["國際機場","臺中港","大煉鋼廠"]},
{"id":"past-social-3-6","src":"s2","ref":"三1(5)","kind":"choice","prompt":"桃園中正國際機場在十大建設中分在哪一類？","answer":"交通","why":"機場提供旅客與貨物的航空運輸。","options":["交通","能源","重工業"]},
{"id":"past-social-3-7","src":"s2","ref":"三1(6)","kind":"text","prompt":"核能發電廠在「六交通、三重工、一□□」中屬於哪兩字？","answer":"能源","why":"發電是供應能源，不是運送旅客或製造船隻。"},

{"id":"past-social-3-8","src":"s2","ref":"三1(7)","kind":"choice","prompt":"港口和造船廠都與船有關。何者負責建造船體？","answer":"大造船廠","why":"看功能分組：造船是製造，港口是運輸。","options":["蘇澳港","臺中港","大造船廠"]},
{"id":"past-social-3-9","src":"s2","ref":"三1(8)","kind":"choice","prompt":"位於宜蘭、屬於十大建設的港口是哪一個？","answer":"蘇澳港","why":"依地區與名單交叉判斷，不是每個大港都是十大建設項目。","options":["蘇澳港","臺中港","高雄港"]},
{"id":"past-social-3-10","src":"s2","ref":"一14","kind":"choice","prompt":"石化工業提供塑膠加工所需原料。它與大煉鋼廠同屬哪類建設？","answer":"重工業","why":"注意題目問原料的工業生產，不是用油發電。","options":["交通","重工業","能源"]},
]},
{id:"past-social-4",title:"多元生活",questions:[
{"id":"past-social-4-1","src":"s1","ref":"一14","kind":"choice","prompt":"車站新增印尼語指標，最直接改善外籍旅客的哪一項需要？","answer":"理解乘車資訊","why":"語言服務降低資訊障礙，而不是改變列車硬體。","options":["理解乘車資訊","增加列車座位","縮短軌道長度"]},
{"id":"past-social-4-2","src":"s1","ref":"一9","kind":"choice","prompt":"部落長者介紹採集野菜的習慣。班上要分享時，哪一句較尊重？","answer":"這是受訪部落與環境互動的一個例子","why":"特定地區的例子不代表所有族群。","options":["所有原住民族的食物都一樣","這是受訪部落與環境互動的一個例子","沒有這種習慣就不算族人"]},
{"id":"past-social-4-3","src":"s1","ref":"三2","kind":"choice","prompt":"帶外國朋友認識臺灣，哪種活動最能理解食物背後的生活？","answer":"請店家分享一道地方小吃的故事","why":"交流包括詢問、傾聽和解釋。","options":["只拍招牌不看說明","要朋友只說和自己相同的想法","請店家分享一道地方小吃的故事"]},
{"id":"past-social-4-4","src":"s1","ref":"三3(2)","kind":"text","prompt":"認識戰後遷來臺灣的軍民及家庭聚居的地方，要找哪種聚落？","answer":"眷村","why":"關鍵是戰後軍民與眷屬居住的歷史。"},
{"id":"past-social-4-5","src":"s2","ref":"二10","kind":"choice","prompt":"傳統購物袋成為旅客紀念品，哪個展覽說明較有內容？","answer":"介紹袋子的原來用途及今日的新用法","why":"文化物件的意義會隨生活改變。","options":["只標價格","介紹袋子的原來用途及今日的新用法","說所有家庭都用同一款"]},
{"id":"past-social-4-6","src":"s2","ref":"二1","kind":"choice","prompt":"要讓不同國家的學生看懂地方文化展，哪種做法較好？","answer":"加上雙語圖說並邀請交流","why":"讓人理解、可以對話，才達到交流目的。","options":["不准提問","只展出沒有任何說明的編號","加上雙語圖說並邀請交流"]},
{"id":"past-social-4-7","src":"s1","ref":"一14","kind":"text","prompt":"臺北車站標示「多國語言服務」。填出服務跨越的主要障礙：□□不同。","answer":"語言","why":"從標示的功能推回它要解決的問題。"},
{"id":"past-social-4-8","src":"s1","ref":"五1(2)","kind":"choice","prompt":"麵包和米飯同時出現在家庭餐桌，最適合說明什麼？","answer":"不同飲食習慣可以並存","why":"增加新選擇不等於原有習慣被全部取代。","options":["米食從臺灣消失","不同飲食習慣可以並存","外來文化完全不會影響生活"]},
{"id":"past-social-4-9","src":"s1","ref":"三3(4)","kind":"choice","prompt":"只憑一張紅磚屋照片，就能斷定它是哪座眷村嗎？","answer":"不能，還須地點或歷史資料","why":"景觀是線索，不是單獨確認身分的充分證據。","options":["可以，紅磚屋只有眷村才有","可以，看磚頭多少即可","不能，還須地點或歷史資料"]},
{"id":"past-social-4-10","src":"s2","ref":"二1","kind":"choice","prompt":"外國訪客沒聽過某族群的節慶，哪個回應適當？","answer":"請熟悉文化的人介紹節慶意義","why":"尊重差異也要提供可靠的理解管道。","options":["請熟悉文化的人介紹節慶意義","笑他沒常識","要求他照做但不解釋"]},
]},
{id:"past-social-5",title:"臺灣與世界",questions:[
{"id":"past-social-5-1","src":"s1","ref":"一17","kind":"choice","prompt":"國外發生強震，臺灣團體先詢問災區需要什麼。這樣做的目的？","answer":"讓援助符合當地需求","why":"救援是否有用取決於需求，不只是數量。","options":["比誰寄的箱子最多","只讓照片好看","讓援助符合當地需求"]},
{"id":"past-social-5-2","src":"s1","ref":"二19","kind":"choice","prompt":"學校和國外姊妹校共同做文化展，說明誰也能參與國際交流？","answer":"學校與民間團體","why":"國際交流不限於政府之間的正式活動。","options":["學校與民間團體","只有外交人員","只有職業運動員"]},
{"id":"past-social-5-3","src":"s1","ref":"三4(2)","kind":"choice","prompt":"舉辦國際蘭展，外國買家可看到臺灣的什麼成果？","answer":"花卉培育與相關產業","why":"展出的內容是園藝產業，不宜過度延伸。","options":["全臺所有家庭的收入","花卉培育與相關產業","高速公路行車時間"]},
{"id":"past-social-5-4","src":"s2","ref":"二13","kind":"choice","prompt":"國際產業展上，哪項做法兼顧交流與尊重？","answer":"經同意與合作廠商分享技術","why":"交流不是任意占用他人的成果。","options":["抄走別人的設計冒稱自己的","拒絕所有技術對話","經同意與合作廠商分享技術"]},
{"id":"past-social-5-5","src":"s1","ref":"二17","kind":"text","prompt":"依題意填一字：臺灣產品銷往海外，這種跨國買賣叫對外貿□。","answer":"易","why":"貿易是商品或服務的交換。"},
{"id":"past-social-5-6","src":"s1","ref":"一15","kind":"choice","prompt":"國際參與遇到限制時，哪種行動仍可維持聯繫？","answer":"持續參與可合作的活動","why":"分清一個管道受限與毫無交流機會。","options":["把所有往來一次中斷","持續參與可合作的活動","否認其他國家的需求"]},
{"id":"past-social-5-7","src":"s2","ref":"一15","kind":"choice","prompt":"臺灣電影在海外影展放映，是哪一類國際交流？","answer":"文化藝術","why":"影片把影像、故事和文化帶到其他地方。","options":["公路建設","幣制改革","文化藝術"]},

{"id":"past-social-5-8","src":"s1","ref":"三4(3)","kind":"choice","prompt":"臺灣設計團隊把地方特色運用在產品上，哪項措施較能幫助他們？","answer":"支持原創設計與海外展示","why":"研發及展示都能讓外界認識本地特色。","options":["支持原創設計與海外展示","規定產品不能說明來源","禁止和買家談話"]},
{"id":"past-social-5-9","src":"s1","ref":"二20","kind":"choice","prompt":"題句「人飢己飢」要提醒我們關心跨國災害的哪一面？","answer":"設身處地理解受災者","why":"同理會引導有用的援助。","options":["把別人的困難當競賽","設身處地理解受災者","只照自己的喜好寄東西"]},
{"id":"past-social-5-10","src":"s1","ref":"三4(2)","kind":"choice","prompt":"展覽有十國買家到場。哪項結論最符合這筆資料？","answer":"展覽吸引了跨國參與","why":"到場不等於成交；只能從證據推出它支持的結論。","options":["每位買家都簽約","所有參展商都獲利","展覽吸引了跨國參與"]},
]},
],
science:[
{id:"past-science-1",title:"人體動作與磁針",questions:[
{"id":"past-science-1-1","src":"a","ref":"1(3)","kind":"choice","prompt":"把前臂抬起來時，上臂前側肌肉主要怎麼改變？","answer":"收縮","why":"彎肘時前側屈肌收縮，拉動前臂。","options":["收縮","變成骨骼","完全停止作用"]},
{"id":"past-science-1-2","src":"a","ref":"6(1)","kind":"choice","prompt":"模型中，拉緊繩子就能讓兩片硬板彎起。繩子比喻什麼？","answer":"肌肉","why":"繩子提供拉力，硬板相當於骨骼。","options":["皮膚","肌肉","骨骼"]},
{"id":"past-science-1-3","src":"a","ref":"6(7)","kind":"text","prompt":"手肘是骨與骨可以相對活動的連接處，稱為什麼？","answer":"關節","why":"肌肉產生拉力，而骨與骨相連處是關節。"},
{"id":"past-science-1-4","src":"a","ref":"6(6)","kind":"choice","prompt":"將肌肉收縮的力量傳給骨骼的構造是什麼？","answer":"肌腱","why":"肌腱連接肌肉與骨骼，不是傳送氣體的構造。","options":["肌腱","氣管","鰓"]},
{"id":"past-science-1-5","src":"a","ref":"6(2)","kind":"choice","prompt":"頭骨包住腦部，這顯示骨骼還有什麼功能？","answer":"保護","why":"要依頭骨的位置判斷其保護作用。","options":["消化","保護","換氣"]},
{"id":"past-science-1-6","src":"t","ref":"一7","kind":"choice","prompt":"讓指北針的指針能隨地磁轉向，需要哪個特性？","answer":"具有磁性","why":"磁針受磁場作用；顏色只是辨認標記。","options":["外表一定紅色","質量一定最大","具有磁性"]},
{"id":"past-science-1-7","src":"b","ref":"一7","kind":"text","prompt":"將指北針水平放穩且遠離磁鐵，N 端大致指向哪方？填一個方位字。","answer":"北","why":"N 是尋北端；不是由外殼的顏色決定方向。"},
{"id":"past-science-1-8","src":"t","ref":"一9","kind":"choice","prompt":"指針靠近磁扣後讀數變了。第一步該做什麼？","answer":"移開磁扣，重新讀取","why":"附近磁性物品會干擾判讀。","options":["把改變的方向當正北","移開磁扣，重新讀取","換一張顏色更深的地圖"]},
{"id":"past-science-1-9","src":"t","ref":"一8","kind":"choice","prompt":"把磁鐵 N 極靠近磁針的 N 端，兩者較傾向如何互動？","answer":"相斥","why":"同極相斥，異極相吸。","options":["相吸","一定熔化","相斥"]},
{"id":"past-science-1-10","src":"b","ref":"一19","kind":"choice","prompt":"要比較哪個物品會干擾指針，哪種做法最公平？","answer":"固定距離，每次只換一種物品","why":"保持位置與距離，才好比較物品的影響。","options":["固定距離，每次只換一種物品","一次堆上所有物品","每次都移到不同教室再猜"]},
]},
{id:"past-science-2",title:"動物移動與電磁力",questions:[
{"id":"past-science-2-1","src":"a","ref":"2(1)","kind":"text","prompt":"蝸牛身體下方用來爬行的部位叫作什麼？請填兩個字。","answer":"腹足","why":"腹足肌肉的收縮與舒張有助爬行。"},
{"id":"past-science-2-2","src":"a","ref":"2(2)","kind":"choice","prompt":"蝸牛在玻璃上留下濕痕，黏液有什麼作用？","answer":"有助順利滑行","why":"黏液配合腹足運動，不等於牠不必用肌肉。","options":["有助順利滑行","讓玻璃變成食物","替代所有肌肉"]},
{"id":"past-science-2-3","src":"a","ref":"2(4)","kind":"choice","prompt":"魚轉彎時可觀察哪類構造的活動？","answer":"鰭","why":"不同的鰭配合身體和尾部，幫助控制水中運動。","options":["鳥喙","鰭","觸角"]},
{"id":"past-science-2-4","src":"a","ref":"2(5)","kind":"choice","prompt":"蚯蚓無法正常收縮肌肉時，單靠地面摩擦能正常前進嗎？","answer":"不能，還需要身體伸縮","why":"附著和摩擦需配合身體的運動。","options":["可以，地面會主動推牠全程移動","可以，只要閉上眼睛","不能，還需要身體伸縮"]},
{"id":"past-science-2-5","src":"a","ref":"2(6)","kind":"choice","prompt":"魚和人在水中都能前進，能據此說兩者靠同一種器官游泳嗎？","answer":"不能，相同運動可由不同構造完成","why":"比較時要看實際使用的部位。","options":["不能，相同運動可由不同構造完成","能，只要同在水裡","能，兩者一定都有鰭"]},
{"id":"past-science-2-6","src":"b","ref":"一3","kind":"choice","prompt":"其他條件相同，線圈放進鐵棒或塑膠棒，哪種通常讓磁力較強？","answer":"鐵棒","why":"鐵心可加強通電線圈的磁效應。","options":["塑膠棒","鐵棒","兩種因為等長就一定相同"]},
{"id":"past-science-2-7","src":"b","ref":"一14","kind":"choice","prompt":"原本鐵釘端吸引磁針 N 端。只把電池正負接法互換，那一端的磁極會怎樣？","answer":"對調","why":"電流方向改變，磁極方向也隨之改變。","options":["消失且永不恢復","仍固定為同一極","對調"]},
{"id":"past-science-2-8","src":"t","ref":"二12","kind":"choice","prompt":"做電磁鐵時只刮去漆包線兩端的絕緣漆，主要是為了什麼？","answer":"使接點能導電","why":"接點要露出金屬，線圈其餘部分仍需絕緣。","options":["使接點能導電","把銅變成鐵","把線圈變輕"]},

{"id":"past-science-2-9","src":"b","ref":"一21","kind":"choice","prompt":"廢鐵吊車要在指定位置放下鐵料，最方便控制哪個條件？","answer":"電流的通斷","why":"斷電後電磁鐵磁力大幅減弱，有利於卸料。","options":["鐵料顏色","電流的通斷","天空亮度"]},
{"id":"past-science-2-10","src":"b","ref":"一24","kind":"choice","prompt":"使用相同電池與線圈，比較串聯與並聯時，一次應改哪個條件？","answer":"電池連接方式","why":"一次只改受測因素才是公平比較。","options":["鐵心和圈數一起換","把吸起物也換成木片","電池連接方式"]},
]},
{id:"past-science-3",title:"呼吸與通電實驗",questions:[
{"id":"past-science-3-1","src":"a","ref":"5(4)","kind":"text","prompt":"藍鯨生活在海裡，卻要浮出水面換氣。牠用什麼器官呼吸？","answer":"肺","why":"藍鯨是哺乳類，不能從水中用鰓取得氧。"},
{"id":"past-science-3-2","src":"a","ref":"5(5)","kind":"choice","prompt":"蝗蟲的氧氣主要經哪套管道到達身體各部位？","answer":"氣管系統","why":"昆蟲可由氣門與氣管系統交換氣體。","options":["血管中的鰓","鳥類的肺","氣管系統"]},
{"id":"past-science-3-3","src":"a","ref":"5(3)","kind":"choice","prompt":"比較吸入與呼出的空氣，哪種氣體在呼氣中所占比例較高？","answer":"二氧化碳","why":"身體利用氧並產生二氧化碳。","options":["二氧化碳","氧","兩者比例都完全不變"]},
{"id":"past-science-3-4","src":"a","ref":"5(6)","kind":"choice","prompt":"在相同條件下，把呼氣通入澄清石灰水，變混濁提供哪種氣體存在的線索？","answer":"二氧化碳","why":"石灰水的變化可用來檢驗二氧化碳。","options":["氮","二氧化碳","氦"]},
{"id":"past-science-3-5","src":"a","ref":"5(4)","kind":"choice","prompt":"「只要生活在水裡就用鰓呼吸。」哪個例子能反駁這句話？","answer":"浮上海面用肺換氣的鯨","why":"找反例時，要同時符合前提卻不符合結論。","options":["以鰓換氣的魚","在水裡游動的魚","浮上海面用肺換氣的鯨"]},
{"id":"past-science-3-6","src":"t","ref":"一10","kind":"choice","prompt":"導線靠近磁針，接通電路後磁針偏轉。這提供哪一項證據？","answer":"通電的導線周圍有磁場","why":"未接上導線的磁針仍會受磁場影響。","options":["通電的導線周圍有磁場","電線把指針染色","磁針已接上電池"]},
{"id":"past-science-3-7","src":"b","ref":"一27","kind":"choice","prompt":"為什麼線圈相鄰各圈的外層絕緣漆應保留？","answer":"避免電流在相鄰銅線之間抄近路","why":"絕緣層讓電流沿預定的導線路徑流動。","options":["防止磁力穿出線圈","避免電流在相鄰銅線之間抄近路","用來識別南北方"]},
{"id":"past-science-3-8","src":"b","ref":"一17","kind":"choice","prompt":"比較乙和丙：只把電流方向反轉，磁針 N 端的偏轉方向有何變化？","answer":"與原來相反","why":"先核對導線位置沒有改變，再看最後一欄：乙偏西、丙偏東，方向相反。甲是未通電的比較基準。","options":["一定不再偏轉","固定向同一邊","與原來相反"],"story":"自編觀察紀錄：導線固定在磁針正上方，磁針每次靜止後才讀取。","table":[["試次","導線中的電流","磁針 N 端"],["甲","無","指北"],["乙","由南向北","偏西"],["丙","由北向南","偏東"]]},
{"id":"past-science-3-9","src":"t","ref":"一9","kind":"choice","prompt":"磁針旁同時有通電線和強磁鐵，能只憑偏轉就說一定是電線造成嗎？","answer":"不能，強磁鐵也會影響","why":"先排除另一個可能原因，才能解釋結果。","options":["不能，強磁鐵也會影響","能，磁鐵無磁場","能，偏轉角度不重要"]},
{"id":"past-science-3-10","src":"t","ref":"一10","kind":"choice","prompt":"線圈沒有通電時已經偏轉。要辨別通電的作用，應留下哪筆資料？","answer":"相同位置通電前與通電後的讀數","why":"比較基準要保留，不能把原有偏轉算作通電造成。","options":["只記最漂亮的一次","相同位置通電前與通電後的讀數","只抄同學猜測"]},
]},
{id:"past-science-4",title:"構造、設計與馬達",questions:[
{"id":"past-science-4-1","src":"a","ref":"4(2)","kind":"choice","prompt":"蛙鞋加寬腳掌的推水面積，模仿青蛙哪個構造？","answer":"蹼","why":"趾間的蹼增加接觸水的面積。","options":["蹼","眼瞼","舌尖"]},
{"id":"past-science-4-2","src":"a","ref":"4(5)","kind":"choice","prompt":"比較章魚和變色龍，吸盤掛鉤的功能較像哪一方的構造？","answer":"章魚腕上的吸盤","why":"比較的是附著功能，不是外形顏色。","options":["變色龍改變體色的皮膚","章魚腕上的吸盤","兩者的眼睛"]},
{"id":"past-science-4-3","src":"a","ref":"4(3)","kind":"choice","prompt":"要從鳥得到飛行設計靈感，哪個觀察最相關？","answer":"翅膀形狀與空氣中運動的關係","why":"找構造與功能之間的連結，並非整隻照抄。","options":["蛋殼的花紋","鳥巢的顏色","翅膀形狀與空氣中運動的關係"]},
{"id":"past-science-4-4","src":"a","ref":"4(6)","kind":"choice","prompt":"設計師想向小昆蟲學習。說「動物太小就不能提供靈感」錯在哪裡？","answer":"關鍵是構造能解決什麼問題","why":"功能是否有用與體型大小不是同一件事。","options":["關鍵是構造能解決什麼問題","靈感只看重量","設計只能參考最大的動物"]},
{"id":"past-science-4-5","src":"a","ref":"4(1)","kind":"choice","prompt":"仿生設計要比較魚鰭和船槳，應先問什麼？","answer":"兩者怎麼作用於水","why":"設計對照要以功能和動作為基礎。","options":["哪一個顏色好看","兩者怎麼作用於水","魚名字有幾個字"]},
{"id":"past-science-4-6","src":"t","ref":"一14","kind":"choice","prompt":"果汁機刀片能旋轉，主要仰賴哪個零件？","answer":"馬達","why":"馬達把電能轉成轉動。","options":["外殼","刻度線","馬達"]},
{"id":"past-science-4-7","src":"b","ref":"一13","kind":"choice","prompt":"哪個用品的主要工作方式最直接用到「通電可產生磁力」？","answer":"電磁起重機","why":"起重機要能吸起及釋放鐵料。","options":["電磁起重機","傳統玻璃溫度計","木尺"]},
{"id":"past-science-4-8","src":"t","ref":"一13","kind":"choice","prompt":"簡易馬達中的通電線圈和永久磁鐵互動，使線圈產生什麼運動？","answer":"轉動","why":"通電線圈在磁場中受力，適當設計可持續旋轉。","options":["熔化","轉動","變長但不移動"]},

{"id":"past-science-4-9","src":"b","ref":"一28","kind":"text","prompt":"兩個電磁鐵相向的一端都是 S 極，它們會如何互動？","answer":"相斥","why":"填入兩字：同極相斥，異極相吸。","accepted":["相斥","排斥","互斥","互相排斥","相互排斥"]},
{"id":"past-science-4-10","src":"b","ref":"一26","kind":"choice","prompt":"磁浮列車的示意圖上，相對的同極產生向上的作用力。用到什麼性質？","answer":"同極相斥","why":"依圖判斷磁極；這不是說所有磁浮設計都只用排斥。","options":["同極相斥","異極相斥","所有金屬互相排斥"]},
]},
{id:"past-science-5",title:"動物照護與證據",questions:[
{"id":"past-science-5-1","src":"a","ref":"3(1)","kind":"choice","prompt":"衣物標籤寫「羊毛」，原料來自哪裡？","answer":"羊的毛","why":"羊毛是動物纖維；棉是植物纖維。","options":["棉花纖維","樹幹","羊的毛"]},
{"id":"past-science-5-2","src":"a","ref":"3(2)","kind":"choice","prompt":"若要比較兩種雞舍是否適合雞活動，哪筆資料最有用？","answer":"每隻雞可用空間及活動紀錄","why":"能移動多少要靠空間和行為證據，而非外觀。","options":["每隻雞可用空間及活動紀錄","雞舍招牌顏色","飼主的鞋碼"]},
{"id":"past-science-5-3","src":"a","ref":"3(3)","kind":"choice","prompt":"利用動物資源時，哪個做法也兼顧環境？","answer":"管理排放並照護飼養環境","why":"生產效益和對動物、環境的責任要一起看。","options":["把廢水直接排入溪流","管理排放並照護飼養環境","只記產量不理會污染"]},
{"id":"past-science-5-4","src":"a","ref":"3(5)","kind":"choice","prompt":"哪組用品的原料都來自動物？","answer":"羊毛襪與牛皮帶","why":"先認原料來源，不是依用品用途分類。","options":["棉布與麻繩","木尺與竹筷","羊毛襪與牛皮帶"]},
{"id":"past-science-5-5","src":"a","ref":"6(4)","kind":"choice","prompt":"同學說「每個關節都能向任何方向轉」。用什麼證據檢查最直接？","answer":"比較手肘和肩膀可活動的方向","why":"不同關節的構造會限制運動方向。","options":["比較手肘和肩膀可活動的方向","量兩人身高","數口袋個數"]},
{"id":"past-science-5-6","src":"b","ref":"一3","kind":"choice","prompt":"甲乙兩組都用相同電池和鐵心，只改變線圈圈數。兩組吸起不同數量的迴紋針，應比較哪個因素？","answer":"線圈圈數","why":"先找唯一變動的條件。","options":["鐵心長度","線圈圈數","電池種類"]},
{"id":"past-science-5-7","src":"b","ref":"一3","kind":"choice","prompt":"甲有鐵心和 50 圈，乙無鐵心且只有 20 圈。甲較強能單獨證明是圈數造成嗎？","answer":"不能，鐵心也不同","why":"兩個條件一起變，無法分辨各自的作用。","options":["能，因為甲有名字","能，只看最多的一組就好","不能，鐵心也不同"]},
{"id":"past-science-5-8","src":"b","ref":"一21","kind":"text","prompt":"起重機的電磁鐵斷電後放下鐵料。要吸起下一批，線圈要重新＿＿（填與「斷電」相反的兩字）。","answer":"通電","why":"線圈有電流才會出現可控制的電磁作用。","accepted":["通電","送電","供電"]},
{"id":"past-science-5-9","src":"b","ref":"一7","kind":"choice","prompt":"磁針受干擾後，移到空曠平臺仍來回擺動。什麼時候讀方向？","answer":"放平並等它穩定後","why":"讓磁針能自由轉動並穩定，方向才有意義。","options":["剛晃動時搶先讀","放平並等它穩定後","用手壓住想要的方向"]},
{"id":"past-science-5-10","src":"b","ref":"一11","kind":"choice","prompt":"通電後指南針偏轉，斷電後回到原方向。這項觀察最支持哪個結論？","answer":"電流會產生磁效應","why":"結論要緊扣通電和斷電之間的差異。","options":["電池會改變地理北方","指針永久失去磁性","電流會產生磁效應"]},
]},
],
math:[
{id:"past-math-1",title:"園遊會",questions:[
{"id":"past-math-1-1","src":"m2","ref":"五2","kind":"number","prompt":"園遊會訂了兩種餐盒，葷、素份數的比是 3：5。葷食有 18 份，素食有幾份？","answer":30,"why":"先求每一份比代表多少：18 ÷ 3＝6。素食有 6 × 5＝30 份。","unit":"份"},
{"id":"past-math-1-2","src":"m2","ref":"二1","kind":"choice","prompt":"袋中有紅球 3 顆、藍球 5 顆。紅球數和全部球數的比值，用哪個算式？","answer":"3 ÷ 8","why":"先合計 3＋5＝8，再用紅球數除以總數。","options":["3 ÷ 5","3 ÷ 8","8 ÷ 3"]},
{"id":"past-math-1-3","src":"m2","ref":"三3","kind":"number","prompt":"半徑 5 公分的圓形標誌，外緣一圈多長？圓周率取 3.14。","answer":31.4,"why":"圓周長＝直徑×圓周率＝5×2×3.14。","unit":"公分"},
{"id":"past-math-1-4","src":"m2","ref":"五1","kind":"number","prompt":"緞帶沿同一個圓繞 4 圈共長 125.6 公分。圓的半徑是多少？圓周率取 3.14。","answer":5,"why":"先除以圈數得一圈長，再除以 3.14 和 2 才是半徑。","unit":"公分"},
{"id":"past-math-1-5","src":"mw","ref":"五2（扇形一圈的邊界）","kind":"number","prompt":"圓心角 90 度、半徑 20 公分的扇形，沿整個邊界一圈有多長？圓周率取 3.14。","answer":71.4,"why":"弧長為整圓周長的 1/4，即 31.4 公分；再加兩條 20 公分的半徑。","unit":"公分"},
{"id":"past-math-1-6","src":"m2","ref":"二4","kind":"number","prompt":"直徑 20 公分的圓形桌墊，面積多少？圓周率取 3.14。","answer":314,"why":"半徑是 10 公分。圓面積＝半徑×半徑×3.14。","unit":"平方公分"},
{"id":"past-math-1-7","src":"m2","ref":"二10","kind":"number","prompt":"將半徑 20 公分的圓均分為 4 個扇形，每一片面積是多少？圓周率取 3.14。","answer":314,"why":"先算整圓面積 20×20×3.14，再除以 4。","unit":"平方公分"},
{"id":"past-math-1-8","src":"ma","ref":"第三關 一(2)","kind":"number","prompt":"車輛時速 54 公里，換算成分速是多少公尺？","answer":900,"why":"距離從公里換成公尺乘 1000；每小時換成每分鐘再除以 60。","unit":"公尺／分"},

{"id":"past-math-1-9","src":"ms","ref":"五1","kind":"number","prompt":"操場一圈 180 公尺，小翔跑三圈共用 6 分鐘。平均分速多少？","answer":90,"why":"用總路程 540 公尺除以總時間 6 分鐘。","unit":"公尺／分"},
{"id":"past-math-1-10","src":"ma","ref":"第三關 三1","kind":"number","prompt":"沿原路往返，去程 36 公里花 3 小時，回程同樣長、花 5 小時。全程平均時速是多少？","answer":9,"why":"總路程是 72 公里，總時間 8 小時；不是把兩段時速相加除以 2。","unit":"公里／時"},
]},
{id:"past-math-2",title:"運動日",questions:[
{"id":"past-math-2-1","src":"m2","ref":"五2","kind":"number","prompt":"運動日訂了兩種餐盒，葷、素份數的比是 4：7。葷食有 16 份，素食有幾份？","answer":28,"why":"先求每一份比代表多少：16 ÷ 4＝4。素食有 4 × 7＝28 份。","unit":"份"},
{"id":"past-math-2-2","src":"m2","ref":"二1","kind":"choice","prompt":"袋中有紅球 4 顆、藍球 7 顆。紅球數和全部球數的比值，用哪個算式？","answer":"4 ÷ 11","why":"先合計 4＋7＝11，再用紅球數除以總數。","options":["4 ÷ 11","4 ÷ 7","11 ÷ 4"]},
{"id":"past-math-2-3","src":"m2","ref":"三3","kind":"number","prompt":"半徑 8 公分的圓形標誌，外緣一圈多長？圓周率取 3.14。","answer":50.24,"why":"圓周長＝直徑×圓周率＝8×2×3.14。","unit":"公分"},
{"id":"past-math-2-4","src":"m2","ref":"五1","kind":"number","prompt":"緞帶沿同一個圓繞 6 圈共長 301.44 公分。圓的半徑是多少？圓周率取 3.14。","answer":8,"why":"先除以圈數得一圈長，再除以 3.14 和 2 才是半徑。","unit":"公分"},
{"id":"past-math-2-5","src":"mw","ref":"五2（扇形一圈的邊界）","kind":"number","prompt":"圓心角 60 度、半徑 48 公分的扇形，沿整個邊界一圈有多長？圓周率取 3.14。","answer":146.24,"why":"弧長為整圓周長的 1/6，即 50.24 公分；再加兩條 48 公分的半徑。","unit":"公分"},
{"id":"past-math-2-6","src":"m2","ref":"二4","kind":"number","prompt":"直徑 32 公分的圓形桌墊，面積多少？圓周率取 3.14。","answer":803.84,"why":"半徑是 16 公分。圓面積＝半徑×半徑×3.14。","unit":"平方公分"},
{"id":"past-math-2-7","src":"m2","ref":"二10","kind":"number","prompt":"將半徑 48 公分的圓均分為 6 個扇形，每一片面積是多少？圓周率取 3.14。","answer":1205.76,"why":"先算整圓面積 48×48×3.14，再除以 6。","unit":"平方公分"},
{"id":"past-math-2-8","src":"ma","ref":"第三關 一(2)","kind":"number","prompt":"車輛時速 36 公里，換算成分速是多少公尺？","answer":600,"why":"距離從公里換成公尺乘 1000；每小時換成每分鐘再除以 60。","unit":"公尺／分"},
{"id":"past-math-2-9","src":"ms","ref":"五1","kind":"number","prompt":"操場一圈 240 公尺，小翔跑三圈共用 8 分鐘。平均分速多少？","answer":90,"why":"用總路程 720 公尺除以總時間 8 分鐘。","unit":"公尺／分"},
{"id":"past-math-2-10","src":"ma","ref":"第三關 三1","kind":"number","prompt":"沿原路往返，去程 45 公里花 3 小時，回程同樣長、花 5 小時。全程平均時速是多少？","answer":11.25,"why":"總路程是 90 公里，總時間 8 小時；不是把兩段時速相加除以 2。","unit":"公里／時"},
]},
{id:"past-math-3",title:"校園步道",questions:[
{"id":"past-math-3-1","src":"m2","ref":"五2","kind":"number","prompt":"校園步道訂了兩種餐盒，葷、素份數的比是 5：8。葷食有 25 份，素食有幾份？","answer":40,"why":"先求每一份比代表多少：25 ÷ 5＝5。素食有 5 × 8＝40 份。","unit":"份"},
{"id":"past-math-3-2","src":"m2","ref":"二1","kind":"choice","prompt":"袋中有紅球 5 顆、藍球 8 顆。紅球數和全部球數的比值，用哪個算式？","answer":"5 ÷ 13","why":"先合計 5＋8＝13，再用紅球數除以總數。","options":["5 ÷ 8","13 ÷ 5","5 ÷ 13"]},
{"id":"past-math-3-3","src":"m2","ref":"三3","kind":"number","prompt":"半徑 10 公分的圓形標誌，外緣一圈多長？圓周率取 3.14。","answer":62.8,"why":"圓周長＝直徑×圓周率＝10×2×3.14。","unit":"公分"},
{"id":"past-math-3-4","src":"m2","ref":"五1","kind":"number","prompt":"緞帶沿同一個圓繞 3 圈共長 188.4 公分。圓的半徑是多少？圓周率取 3.14。","answer":10,"why":"先除以圈數得一圈長，再除以 3.14 和 2 才是半徑。","unit":"公分"},
{"id":"past-math-3-5","src":"mw","ref":"五2（扇形一圈的邊界）","kind":"number","prompt":"圓心角 120 度、半徑 30 公分的扇形，沿整個邊界一圈有多長？圓周率取 3.14。","answer":122.8,"why":"弧長為整圓周長的 1/3，即 62.8 公分；再加兩條 30 公分的半徑。","unit":"公分"},
{"id":"past-math-3-6","src":"m2","ref":"二4","kind":"number","prompt":"直徑 40 公分的圓形桌墊，面積多少？圓周率取 3.14。","answer":1256,"why":"半徑是 20 公分。圓面積＝半徑×半徑×3.14。","unit":"平方公分"},
{"id":"past-math-3-7","src":"m2","ref":"二10","kind":"number","prompt":"將半徑 30 公分的圓均分為 3 個扇形，每一片面積是多少？圓周率取 3.14。","answer":942,"why":"先算整圓面積 30×30×3.14，再除以 3。","unit":"平方公分"},
{"id":"past-math-3-8","src":"ma","ref":"第三關 一(2)","kind":"number","prompt":"車輛時速 72 公里，換算成分速是多少公尺？","answer":1200,"why":"距離從公里換成公尺乘 1000；每小時換成每分鐘再除以 60。","unit":"公尺／分"},
{"id":"past-math-3-9","src":"ms","ref":"五1","kind":"number","prompt":"操場一圈 320 公尺，小翔跑三圈共用 12 分鐘。平均分速多少？","answer":80,"why":"用總路程 960 公尺除以總時間 12 分鐘。","unit":"公尺／分"},

{"id":"past-math-3-10","src":"ma","ref":"第三關 三1","kind":"number","prompt":"沿原路往返，去程 54 公里花 3 小時，回程同樣長、花 5 小時。全程平均時速是多少？","answer":13.5,"why":"總路程是 108 公里，總時間 8 小時；不是把兩段時速相加除以 2。","unit":"公里／時"},
]},
{id:"past-math-4",title:"美術展",questions:[
{"id":"past-math-4-1","src":"m2","ref":"五2","kind":"number","prompt":"美術展訂了兩種餐盒，葷、素份數的比是 3：4。葷食有 24 份，素食有幾份？","answer":32,"why":"先求每一份比代表多少：24 ÷ 3＝8。素食有 8 × 4＝32 份。","unit":"份"},
{"id":"past-math-4-2","src":"m2","ref":"二1","kind":"choice","prompt":"袋中有紅球 3 顆、藍球 4 顆。紅球數和全部球數的比值，用哪個算式？","answer":"3 ÷ 7","why":"先合計 3＋4＝7，再用紅球數除以總數。","options":["3 ÷ 4","3 ÷ 7","7 ÷ 3"]},
{"id":"past-math-4-3","src":"m2","ref":"三3","kind":"number","prompt":"半徑 4 公分的圓形標誌，外緣一圈多長？圓周率取 3.14。","answer":25.12,"why":"圓周長＝直徑×圓周率＝4×2×3.14。","unit":"公分"},
{"id":"past-math-4-4","src":"m2","ref":"五1","kind":"number","prompt":"緞帶沿同一個圓繞 8 圈共長 200.96 公分。圓的半徑是多少？圓周率取 3.14。","answer":4,"why":"先除以圈數得一圈長，再除以 3.14 和 2 才是半徑。","unit":"公分"},
{"id":"past-math-4-5","src":"mw","ref":"五2（扇形一圈的邊界）","kind":"number","prompt":"圓心角 45 度、半徑 32 公分的扇形，沿整個邊界一圈有多長？圓周率取 3.14。","answer":89.12,"why":"弧長為整圓周長的 1/8，即 25.12 公分；再加兩條 32 公分的半徑。","unit":"公分"},
{"id":"past-math-4-6","src":"m2","ref":"二4","kind":"number","prompt":"直徑 16 公分的圓形桌墊，面積多少？圓周率取 3.14。","answer":200.96,"why":"半徑是 8 公分。圓面積＝半徑×半徑×3.14。","unit":"平方公分"},
{"id":"past-math-4-7","src":"m2","ref":"二10","kind":"number","prompt":"將半徑 32 公分的圓均分為 8 個扇形，每一片面積是多少？圓周率取 3.14。","answer":401.92,"why":"先算整圓面積 32×32×3.14，再除以 8。","unit":"平方公分"},
{"id":"past-math-4-8","src":"ma","ref":"第三關 一(2)","kind":"number","prompt":"車輛時速 18 公里，換算成分速是多少公尺？","answer":300,"why":"距離從公里換成公尺乘 1000；每小時換成每分鐘再除以 60。","unit":"公尺／分"},
{"id":"past-math-4-9","src":"ms","ref":"五1","kind":"number","prompt":"操場一圈 160 公尺，小翔跑三圈共用 8 分鐘。平均分速多少？","answer":60,"why":"用總路程 480 公尺除以總時間 8 分鐘。","unit":"公尺／分"},
{"id":"past-math-4-10","src":"ma","ref":"第三關 三1","kind":"number","prompt":"沿原路往返，去程 30 公里花 3 小時，回程同樣長、花 5 小時。全程平均時速是多少？","answer":7.5,"why":"總路程是 60 公里，總時間 8 小時；不是把兩段時速相加除以 2。","unit":"公里／時"},
]},
{id:"past-math-5",title:"班級旅行",questions:[
{"id":"past-math-5-1","src":"m2","ref":"五2","kind":"number","prompt":"班級旅行訂了兩種餐盒，葷、素份數的比是 7：9。葷食有 21 份，素食有幾份？","answer":27,"why":"先求每一份比代表多少：21 ÷ 7＝3。素食有 3 × 9＝27 份。","unit":"份"},
{"id":"past-math-5-2","src":"m2","ref":"二1","kind":"choice","prompt":"袋中有紅球 7 顆、藍球 9 顆。紅球數和全部球數的比值，用哪個算式？","answer":"7 ÷ 16","why":"先合計 7＋9＝16，再用紅球數除以總數。","options":["7 ÷ 16","7 ÷ 9","16 ÷ 7"]},
{"id":"past-math-5-3","src":"m2","ref":"三3","kind":"number","prompt":"半徑 6 公分的圓形標誌，外緣一圈多長？圓周率取 3.14。","answer":37.68,"why":"圓周長＝直徑×圓周率＝6×2×3.14。","unit":"公分"},
{"id":"past-math-5-4","src":"m2","ref":"五1","kind":"number","prompt":"緞帶沿同一個圓繞 4 圈共長 150.72 公分。圓的半徑是多少？圓周率取 3.14。","answer":6,"why":"先除以圈數得一圈長，再除以 3.14 和 2 才是半徑。","unit":"公分"},
{"id":"past-math-5-5","src":"mw","ref":"五2（扇形一圈的邊界）","kind":"number","prompt":"圓心角 90 度、半徑 24 公分的扇形，沿整個邊界一圈有多長？圓周率取 3.14。","answer":85.68,"why":"弧長為整圓周長的 1/4，即 37.68 公分；再加兩條 24 公分的半徑。","unit":"公分"},
{"id":"past-math-5-6","src":"m2","ref":"二4","kind":"number","prompt":"直徑 24 公分的圓形桌墊，面積多少？圓周率取 3.14。","answer":452.16,"why":"半徑是 12 公分。圓面積＝半徑×半徑×3.14。","unit":"平方公分"},
{"id":"past-math-5-7","src":"m2","ref":"二10","kind":"number","prompt":"將半徑 24 公分的圓均分為 4 個扇形，每一片面積是多少？圓周率取 3.14。","answer":452.16,"why":"先算整圓面積 24×24×3.14，再除以 4。","unit":"平方公分"},
{"id":"past-math-5-8","src":"ma","ref":"第三關 一(2)","kind":"number","prompt":"車輛時速 90 公里，換算成分速是多少公尺？","answer":1500,"why":"距離從公里換成公尺乘 1000；每小時換成每分鐘再除以 60。","unit":"公尺／分"},
{"id":"past-math-5-9","src":"ms","ref":"五1","kind":"number","prompt":"操場一圈 210 公尺，小翔跑三圈共用 9 分鐘。平均分速多少？","answer":70,"why":"用總路程 630 公尺除以總時間 9 分鐘。","unit":"公尺／分"},
{"id":"past-math-5-10","src":"ma","ref":"第三關 三1","kind":"number","prompt":"沿原路往返，去程 48 公里花 3 小時，回程同樣長、花 5 小時。全程平均時速是多少？","answer":12,"why":"總路程是 96 公里，總時間 8 小時；不是把兩段時速相加除以 2。","unit":"公里／時"},
]},
],
english:[

{id:"past-english-1",title:"早餐店",questions:[
{"id":"past-english-1-1","src":"e","ref":"Part 5・5","kind":"choice","prompt":"早餐店｜Clerk: What ___ you like to drink? Mia: I'd like milk, please.","answer":"would","why":"禮貌詢問想要什麼，用 What would you like …?","options":["would","are","have"]},
{"id":"past-english-1-2","src":"e","ref":"Part 8・3","kind":"choice","prompt":"Mia 想婉拒第一個選項，再點 noodles。應選哪一句？","answer":"No, thank you. I'd like some noodles, please.","why":"先婉拒，再以 I’d like 表達真正想要的食物。","options":["Yes, please. I don't want noodles.","No, thank you. I'd like some noodles, please.","When is your birthday?"]},
{"id":"past-english-1-3","src":"e","ref":"Part 4・1（量詞，聽題改筆答）","kind":"text","prompt":"訂單：2 杯 milk。在 2 ___ of milk 填入 cup 的正確形式。","answer":"cups","why":"有 2 杯，量詞 cup 要用複數；不是把飲料加 s。","accepted":["cups"]},
{"id":"past-english-1-4","src":"e111","ref":"三、克漏字・39","kind":"text","prompt":"一碗noodles：a bowl ___ noodles。寫出連接量詞與食物的介系詞。","answer":"of","why":"結構是 a bowl of＋食物；of 連接容器和內容物。","accepted":["of"]},
{"id":"past-english-1-5","src":"e","ref":"Part 5・5","kind":"ink","prompt":"手寫點餐：用 I'd like 開頭，向店員要一杯 milk，句末加 please。","answer":"I'd like a cup of milk, please.","why":"I'd like 表示「我想要」；a cup of 後面接飲料。完整寫出 I would like 也正確。"},
{"id":"past-english-1-6","src":"e113","ref":"第 17 題（月份先後）","kind":"choice","prompt":"Mia's birthday is in the month before February. 生日在哪一個月？","answer":"January","why":"January 是 February 的前一個月。","options":["February","December","January"]},
{"id":"past-english-1-7","src":"e112","ref":"第 10 題（月份序數）","kind":"text","prompt":"邀請卡上寫「1 月」。請用英文寫完整月份名稱。","answer":"January","why":"1 月寫作 January；英文月份字首大寫。","accepted":["January","january"]},
{"id":"past-english-1-8","src":"e109","ref":"第 49 題（月份辨認，延伸到日期）","kind":"choice","prompt":"邀請卡日期是 January 1st。若用英文字拼出日序，1st 應寫成哪個字？","answer":"first","why":"日期要用序數；1st 讀作 first。","options":["one","first","oneth"]},
{"id":"past-english-1-9","src":"e114","ref":"第 37 題（詢問時間，改編生日情境）","kind":"text","prompt":"問句「___ is your birthday?」要接上日期答覆 January 1st。句首填什麼？","answer":"When","why":"要問何時用 When；Where 問地點，Who 問人。","accepted":["When","when"]},
{"id":"past-english-1-10","src":"e112","ref":"第 10 題（月份辨認，延伸到生日卡）・自編日期應用","kind":"ink","prompt":"生日卡日期是 1 月 1 日。以 My birthday is on 開頭，用英文手寫一句完整答案。","answer":"My birthday is on January 1st.","why":"指定某月某日用 on；只有月份時用 in。日期也可寫 January first。"},
]},
{id:"past-english-2",title:"校園餐車",questions:[
{"id":"past-english-2-1","src":"e","ref":"Part 5・5","kind":"choice","prompt":"店員問 What would you like to drink? 選出在點飲料而不是點主餐的回答。","answer":"I'd like some juice, please.","why":"drink 指飲品，juice 是果汁。","options":["I'd like some rice.","I'd like some juice, please.","I'd like some noodles."]},
{"id":"past-english-2-2","src":"e","ref":"Part 8・3","kind":"choice","prompt":"Ben 想婉拒第一個選項，再點 rice。應選哪一句？","answer":"No, thank you. I'd like some rice, please.","why":"先婉拒，再以 I’d like 表達真正想要的食物。","options":["No, thank you. I'd like some rice, please.","Yes, please. I don't want rice.","When is your birthday?"]},
{"id":"past-english-2-3","src":"e","ref":"Part 4・1（量詞，聽題改筆答）","kind":"text","prompt":"餐車票券寫 two cups of juice。杯子數量填阿拉伯數字。","answer":"2","why":"two cups 是兩杯；of 後的 juice 是杯中飲料。","accepted":["2"]},
{"id":"past-english-2-4","src":"e111","ref":"三、克漏字・39","kind":"choice","prompt":"客人點 one bowl of rice；廚房卻出了 two bowls。錯在什麼地方？","answer":"份數","why":"餐點一樣，但 one 與 two 不同。","options":["食物種類","份數","用餐日期"]},
{"id":"past-english-2-5","src":"e","ref":"Part 5・5","kind":"ink","prompt":"手寫點餐：用 I'd like 開頭，向店員要一杯 juice，句末加 please。","answer":"I'd like a cup of juice, please.","why":"I'd like 表示「我想要」；a cup of 後面接飲料。完整寫出 I would like 也正確。"},
{"id":"past-english-2-6","src":"e113","ref":"第 17 題（月份先後）","kind":"choice","prompt":"Ben's birthday is in the month before October. 生日在哪一個月？","answer":"September","why":"September 是 October 的前一個月。","options":["October","September","August"]},

{"id":"past-english-2-7","src":"e112","ref":"第 10 題（月份序數）","kind":"text","prompt":"邀請卡上寫「9 月」。請用英文寫完整月份名稱。","answer":"September","why":"9 月寫作 September；英文月份字首大寫。","accepted":["September","september"]},
{"id":"past-english-2-8","src":"e109","ref":"第 49 題（月份辨認，延伸到日期）","kind":"choice","prompt":"邀請卡日期是 September 2nd。若用英文字拼出日序，2nd 應寫成哪個字？","answer":"second","why":"日期要用序數；2nd 讀作 second。","options":["second","two","twoth"]},
{"id":"past-english-2-9","src":"e114","ref":"第 37 題（詢問時間，改編生日情境）","kind":"choice","prompt":"Ben 回答「It’s on September 2nd.」下面哪個問題能接上這個日期？","answer":"When is your birthday?","why":"When 問時間；此處回答一個日期。","options":["When is your birthday?","What would you like to eat?","How many cups?"]},
{"id":"past-english-2-10","src":"e112","ref":"第 10 題（月份辨認，延伸到生日卡）・自編日期應用","kind":"ink","prompt":"生日卡日期是 9 月 2 日。以 My birthday is on 開頭，用英文手寫一句完整答案。","answer":"My birthday is on September 2nd.","why":"指定某月某日用 on；只有月份時用 in。日期也可寫 September second。"},
]},
{id:"past-english-3",title:"生日午餐",questions:[
{"id":"past-english-3-1","src":"e","ref":"Part 5・5","kind":"choice","prompt":"Amy 點茶：「___ like some tea, please.」哪個縮寫是 I would？","answer":"I'd","why":"I would 可縮為 I'd；I'm 是 I am。","options":["I'm","I've","I'd"]},
{"id":"past-english-3-2","src":"e","ref":"Part 8・3","kind":"choice","prompt":"Amy 想婉拒第一個選項，再點 soup。應選哪一句？","answer":"No, thank you. I'd like some soup, please.","why":"先婉拒，再以 I’d like 表達真正想要的食物。","options":["Yes, please. I don't want soup.","When is your birthday?","No, thank you. I'd like some soup, please."]},
{"id":"past-english-3-3","src":"e","ref":"Part 4・1（量詞，聽題改筆答）","kind":"choice","prompt":"訂單上寫 a cup of tea。改成四杯，哪一段要變？","answer":"a cup → four cups","why":"數目超過一要用複數 cups，tea 在這裡不用加 s。","options":["tea → four teas，杯數不變","a cup → four cups","of → ofs"]},
{"id":"past-english-3-4","src":"e111","ref":"三、克漏字・39","kind":"choice","prompt":"訂單：一碗湯和一杯茶。哪種寫法能讓廚房正確出餐？","answer":"a bowl of soup and a cup of tea","why":"碗用 bowl，杯用 cup，兩筆要各自配對。","options":["a cup of soup and a bowl of tea","two cups of tea","a bowl of soup and a cup of tea"]},
{"id":"past-english-3-5","src":"e","ref":"Part 5・5","kind":"ink","prompt":"手寫點餐：用 I'd like 開頭，向店員要一杯 tea，句末加 please。","answer":"I'd like a cup of tea, please.","why":"I'd like 表示「我想要」；a cup of 後面接飲料。完整寫出 I would like 也正確。"},
{"id":"past-english-3-6","src":"e113","ref":"第 17 題（月份先後）","kind":"choice","prompt":"Amy's birthday is in the month before June. 生日在哪一個月？","answer":"May","why":"May 是 June 的前一個月。","options":["May","June","April"]},
{"id":"past-english-3-7","src":"e112","ref":"第 10 題（月份序數）","kind":"text","prompt":"邀請卡上寫「5 月」。請用英文寫完整月份名稱。","answer":"May","why":"5 月寫作 May；英文月份字首大寫。","accepted":["May","may"]},
{"id":"past-english-3-8","src":"e109","ref":"第 49 題（月份辨認，延伸到日期）","kind":"choice","prompt":"邀請卡日期是 May 3rd。若用英文字拼出日序，3rd 應寫成哪個字？","answer":"third","why":"日期要用序數；3rd 讀作 third。","options":["three","thirth","third"]},
{"id":"past-english-3-9","src":"e114","ref":"第 37 題（詢問時間，改編生日情境）","kind":"choice","prompt":"Amy 只記得朋友生日是五月，不知道哪一天。選最精確又不亂猜的回答。","answer":"It's in May.","why":"只有月份用 in；不能另猜一個日期。","options":["It's on May 3rd.","It's in May.","It's at five."]},
{"id":"past-english-3-10","src":"e112","ref":"第 10 題（月份辨認，延伸到生日卡）・自編日期應用","kind":"ink","prompt":"生日卡日期是 5 月 3 日。以 My birthday is on 開頭，用英文手寫一句完整答案。","answer":"My birthday is on May 3rd.","why":"指定某月某日用 on；只有月份時用 in。日期也可寫 May third。"},
]},
{id:"past-english-4",title:"運動日點心",questions:[
{"id":"past-english-4-1","src":"e","ref":"Part 5・5","kind":"choice","prompt":"餐車老闆問的是 What would you like to eat? 哪張單子能直接回答？","answer":"Beef noodles, please.","why":"eat 問想吃的食物，其他選項是日期或飲料。","options":["Beef noodles, please.","Some water, please.","On August 12th."]},

{"id":"past-english-4-2","src":"e","ref":"Part 8・3","kind":"choice","prompt":"Leo 想婉拒第一個選項，再點 beef noodles。應選哪一句？","answer":"No, thank you. I'd like some beef noodles, please.","why":"先婉拒，再以 I’d like 表達真正想要的食物。","options":["Yes, please. I don't want beef noodles.","No, thank you. I'd like some beef noodles, please.","When is your birthday?"]},
{"id":"past-english-4-3","src":"e","ref":"Part 4・1（量詞，聽題改筆答）","kind":"text","prompt":"把「三杯水」的英文字補齊：three cups ___ water。","answer":"of","why":"量詞和內容物之間用 of。","accepted":["of"]},
{"id":"past-english-4-4","src":"e111","ref":"三、克漏字・39","kind":"text","prompt":"Leo 點兩碗牛肉麵，寫成 two bowl of beef noodles。只改寫錯的那個字。","answer":"bowls","why":"two 後的可數量詞要用複數。","accepted":["bowls"]},
{"id":"past-english-4-5","src":"e","ref":"Part 5・5","kind":"ink","prompt":"手寫點餐：用 I'd like 開頭，向店員要一杯 water，句末加 please。","answer":"I'd like a cup of water, please.","why":"I'd like 表示「我想要」；a cup of 後面接飲料。完整寫出 I would like 也正確。"},
{"id":"past-english-4-6","src":"e113","ref":"第 17 題（月份先後）","kind":"choice","prompt":"Leo's birthday is in the month before September. 生日在哪一個月？","answer":"August","why":"August 是 September 的前一個月。","options":["September","July","August"]},
{"id":"past-english-4-7","src":"e112","ref":"第 10 題（月份序數）","kind":"text","prompt":"邀請卡上寫「8 月」。請用英文寫完整月份名稱。","answer":"August","why":"8 月寫作 August；英文月份字首大寫。","accepted":["August","august"]},
{"id":"past-english-4-8","src":"e109","ref":"第 49 題（月份辨認，延伸到日期）","kind":"choice","prompt":"邀請卡日期是 August 12th。若用英文字拼出日序，12th 應寫成哪個字？","answer":"twelfth","why":"日期要用序數；12th 讀作 twelfth。","options":["twelve","twelfth","twelveth"]},
{"id":"past-english-4-9","src":"e114","ref":"第 37 題（詢問時間，改編生日情境）","kind":"text","prompt":"Leo 說：My birthday is ___ August 12th. 要填哪個介系詞？","answer":"on","why":"完整日期前用 on。","accepted":["on"]},
{"id":"past-english-4-10","src":"e112","ref":"第 10 題（月份辨認，延伸到生日卡）・自編日期應用","kind":"ink","prompt":"生日卡日期是 8 月 12 日。以 My birthday is on 開頭，用英文手寫一句完整答案。","answer":"My birthday is on August 12th.","why":"指定某月某日用 on；只有月份時用 in。日期也可寫 August twelfth。"},
]},
{id:"past-english-5",title:"生日野餐",questions:[
{"id":"past-english-5-1","src":"e","ref":"Part 5・5","kind":"choice","prompt":"替 Joy 問朋友想喝什麼。把三段排好：① like to drink ② What ③ would you。","answer":"②③①","why":"疑問詞開頭，接 would you，再接 like to drink。","options":["③①②","②③①","①②③"]},
{"id":"past-english-5-2","src":"e","ref":"Part 8・3","kind":"choice","prompt":"Joy 想婉拒第一個選項，再點 chicken soup。應選哪一句？","answer":"No, thank you. I'd like some chicken soup, please.","why":"先婉拒，再以 I’d like 表達真正想要的食物。","options":["No, thank you. I'd like some chicken soup, please.","Yes, please. I don't want chicken soup.","When is your birthday?"]},
{"id":"past-english-5-3","src":"e","ref":"Part 4・1（量詞，聽題改筆答）","kind":"choice","prompt":"菜單寫 a cup of milk 和 a bowl of soup，哪杯是牛奶？","answer":"a cup of milk","why":"先找飲品 milk，再對應容器。","options":["a cup of milk","a bowl of soup","a bowl of milk"]},
{"id":"past-english-5-4","src":"e111","ref":"三、克漏字・39","kind":"text","prompt":"四人每人要一碗雞湯。訂單要寫 ___ bowls of chicken soup；用英文填數量。","answer":"four","why":"四人各一碗是四碗；four 後接 bowls。","accepted":["four"]},
{"id":"past-english-5-5","src":"e","ref":"Part 5・5","kind":"ink","prompt":"手寫點餐：用 I'd like 開頭，向店員要一杯 orange juice，句末加 please。","answer":"I'd like a cup of orange juice, please.","why":"I'd like 表示「我想要」；a cup of 後面接飲料。完整寫出 I would like 也正確。"},
{"id":"past-english-5-6","src":"e113","ref":"第 17 題（月份先後）","kind":"choice","prompt":"Joy's birthday is in the month before November. 生日在哪一個月？","answer":"October","why":"October 是 November 的前一個月。","options":["November","October","September"]},
{"id":"past-english-5-7","src":"e112","ref":"第 10 題（月份序數）","kind":"text","prompt":"邀請卡上寫「10 月」。請用英文寫完整月份名稱。","answer":"October","why":"10 月寫作 October；英文月份字首大寫。","accepted":["October","october"]},

{"id":"past-english-5-8","src":"e109","ref":"第 49 題（月份辨認，延伸到日期）","kind":"choice","prompt":"邀請卡日期是 October 21st。若用英文字拼出日序，21st 應寫成哪個字？","answer":"twenty-first","why":"日期要用序數；21st 讀作 twenty-first。","options":["twenty-first","twenty-one","twentieth"]},
{"id":"past-english-5-9","src":"e114","ref":"第 37 題（詢問時間，改編生日情境）","kind":"choice","prompt":"Joy 說 My birthday is in October. 若要確定是哪一天，還缺哪個資訊？","answer":"幾號","why":"October 只說十月；同月有多個日期。","options":["幾號","哪個月","哪一年級"]},
{"id":"past-english-5-10","src":"e112","ref":"第 10 題（月份辨認，延伸到生日卡）・自編日期應用","kind":"ink","prompt":"生日卡日期是 10 月 21 日。以 My birthday is on 開頭，用英文手寫一句完整答案。","answer":"My birthday is on October 21st.","why":"指定某月某日用 on；只有月份時用 in。日期也可寫 October twenty-first。"},
]},
],
};
