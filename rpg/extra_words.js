/* =====================================================================
   字靈大陸｜擴充單字包（extra_words.js）
   ---------------------------------------------------------------------
   ● 這個檔案要和 index.html 放在「同一個資料夾」。
   ● 每呼叫一次 registerWordPack({...})，世界地圖就會多一個新區域，
     遊戲會自動把單字切成「每章 100 字、每關 10 字」，最後一關是首領。
   ● 用記事本（或 VS Code）編輯後存檔（編碼請選 UTF-8），重新整理網頁即可。
   ● 不想要範例區域？把下面整段 registerWordPack({...}); 刪掉就好。

   單字格式（一行一個字，用逗號分隔，文字要用雙引號 " " 包起來）：
     ["單字", "詞性", "中文意思", "英文例句（選填）", "例句翻譯（選填）"],

   小提醒：
   - 例句裡要出現「原形」單字，遊戲才會自動出「句型填空題」。
     （例：單字 promote，例句寫 promoted 就不會出填空題，但仍會出其他題型）
   - 一個區域至少 4 個字（選擇題需要 4 個選項）。
   - id 不能重複，用英文或數字即可（通關紀錄靠它辨識，發出去之後就不要再改）。
   - 可選欄位：emoji（區域圖示）、sub（副標）、desc（簡介）、atk（怪物攻擊力，預設 16）、
     intro（進場對話，陣列）、mobs（小怪 [["名稱","表情符號"],...]）、bosses（首領，同格式）。
   ===================================================================== */

/* ---------- 發音修正（選用） ----------
   設定裡選「真人錄音」時，單字用的是線上真人錄音，通常最準。
   如果沒網路、改用電腦語音時發現某個字唸錯，可以在這裡用「拼起來像的念法」修正：
     fixPronunciation("原本的單字", "電腦照著唸會比較準的拼法");
   改完重新整理網頁，到圖鑑點 🔊 聽聽看，不對再換一種拼法試。
*/
// fixPronunciation("actual", "ak-chew-ul");

registerWordPack({
  id: "toeic_port_demo",
  name: "多益港都（範例擴充包）",
  emoji: "⚓",
  sub: "TOEIC 職場字・範例",
  desc: "擊敗遺忘魔王後，冒險者搭船來到職場的港口。這裡的字靈都穿著西裝。",
  intro: [
    "歡迎來到多益港都！這裡是學測字靈長大後工作的地方。",
    "這些字在多益的 email、公告、會議題組裡超常出現，好好收服它們！"
  ],
  words: [
    ["invoice", "n.", "發票；請款單", "Please send the invoice to our accounting department.", "請把發票寄到我們的會計部門。"],
    ["agenda", "n.", "議程", "The first item on the agenda is the budget.", "議程的第一項是預算。"],
    ["deadline", "n.", "截止期限", "We must finish the report before the deadline.", "我們必須在截止期限前完成報告。"],
    ["colleague", "n.", "同事", "My colleague will cover my shift tomorrow.", "我同事明天會幫我代班。"],
    ["negotiate", "v.", "協商；談判", "We need to negotiate a better price with the supplier.", "我們需要和供應商協商更好的價格。"],
    ["reimburse", "v.", "核銷；償還（費用）", "The company will reimburse your travel expenses.", "公司會核銷你的差旅費。"],
    ["itinerary", "n.", "行程表", "I have emailed you the itinerary for the business trip.", "我已經把出差的行程表寄給你了。"],
    ["warehouse", "n.", "倉庫", "The products are stored in a warehouse near the port.", "產品存放在港口附近的倉庫。"],
    ["shipment", "n.", "運送的貨物；出貨", "The shipment is expected to arrive on Friday.", "這批貨預計週五抵達。"],
    ["refund", "n.", "退款", "You can ask for a full refund within 30 days.", "你可以在 30 天內要求全額退款。"],
    ["applicant", "n.", "申請人；應徵者", "Each applicant must submit a resume.", "每位應徵者都必須繳交履歷。"],
    ["merger", "n.", "（公司）合併", "The merger created the largest bank in the country.", "這次合併造就了國內最大的銀行。"],
    ["quarterly", "adj.", "每季的", "The quarterly report shows strong sales growth.", "季報顯示銷售強勁成長。"],
    ["revenue", "n.", "營收；收入", "Our revenue increased by ten percent this year.", "我們今年的營收成長了百分之十。"],
    ["estimate", "n.", "估價；估計", "The contractor gave us an estimate for the repairs.", "承包商給了我們維修的估價。"],
    ["inventory", "n.", "存貨；庫存", "We check the inventory every Monday morning.", "我們每週一早上盤點庫存。"],
    ["venue", "n.", "會場；場地", "The venue for the conference has been changed.", "研討會的場地已經變更了。"],
    ["attendee", "n.", "出席者", "Every attendee will receive a name badge.", "每位出席者都會拿到名牌。"],
    ["supervisor", "n.", "主管；監督者", "Please ask your supervisor to sign this form.", "請讓你的主管在這張表上簽名。"],
    ["promote", "v.", "推廣；使升職", "The company hopes to promote its new product online.", "公司希望在網路上推廣新產品。"],
    ["postpone", "v.", "延期", "We have to postpone the meeting until next week.", "我們得把會議延到下週。"],
    ["subscription", "n.", "訂閱", "Your subscription will be renewed automatically.", "您的訂閱將會自動續訂。"],
    ["warranty", "n.", "保固", "The printer comes with a two-year warranty.", "這台印表機附兩年保固。"],
    ["headquarters", "n.", "總部", "Our headquarters is located in Taipei.", "我們的總部位於台北。"],
    ["brochure", "n.", "簡介手冊", "Please take a brochure at the front desk.", "請在櫃檯拿一份簡介手冊。"],
    ["receipt", "n.", "收據", "Keep the receipt in case you need to return the item.", "保留收據，以防你需要退貨。"]
  ]
});

/* ↓↓↓ 想再加一個區域，就複製下面這段，把 /* 和 *\/ 拿掉再修改 ↓↓↓

registerWordPack({
  id: "my_pack_01",
  name: "我的新區域",
  emoji: "🌋",
  words: [
    ["word", "n.", "單字", "This word is easy to remember.", "這個單字很好記。"],
    ["example", "n.", "例子", "Can you give me an example?", "你可以給我一個例子嗎？"],
    ["practice", "v.", "練習", "I practice English every day.", "我每天練習英文。"],
    ["improve", "v.", "改善；進步", "Reading helps you improve your vocabulary.", "閱讀能幫助你增加字彙量。"]
  ]
});

*/
