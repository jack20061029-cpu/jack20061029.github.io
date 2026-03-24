// 占卜結果資料庫 - 集中管理方便修改
const fortunesData = [
    {
        title: "🌟 大吉：星辰眷顧",
        work: "靈感爆發，專案進展順利，長官/客戶對你讚譽有加，有升職加薪的潛力！",
        study: "思緒清晰，學習效率極高，考試或報告都能輕鬆取得好成績。",
        love: "桃花盛開！單身者有機會遇到心儀對象；有伴侶者感情升溫，甜蜜無比。",
        money: "財神爺點名！可能有意外之財，投資理財也能獲得不錯的回報。",
        conclusion: "宇宙正為你開路，放手去達成你的目標吧！"
    },
    {
        title: "✨ 中吉：穩步前行",
        work: "工作按部就班，雖然沒有大驚喜，但進度穩健，是打基礎的好時機。",
        study: "只要付出努力就能看到回報，適合複習和鞏固基礎知識。",
        love: "感情平穩發展。留意身邊的日常小確幸，有助於增進關係。",
        money: "收支平衡，適合規劃長期的理財目標，不宜衝動消費。",
        conclusion: "穩健的步伐勝過一時的爆發，繼續保持！"
    },
    {
        title: "🌙 小吉：微光指引",
        work: "可能會遇到一些小挑戰，但只要保持耐心就能順利解決。",
        study: "學習上偶有卡頓，建議換個環境或稍作休息，靈感自然會來。",
        love: "順其自然是最好的策略。不要急於求成，多給彼此一些空間。",
        money: "小心零碎的花費累積成大數目，今天是個適合記帳的好日子。",
        conclusion: "即使是微弱的光芒，也能照亮前進的方向。"
    },
    {
        title: "🔮 平：沉潛蓄勢",
        work: "日常瑣事較多，保持平常心處理，不要因為急躁而犯錯。",
        study: "適合讀一些課外書籍或培養新興趣，不要給自己太大壓力。",
        love: "平靜如水。單身者先好好愛自己；有伴者享受平凡的陪伴即可。",
        money: "財運平平，守好錢包是關鍵，別輕易被促銷活動誘惑。",
        conclusion: "安靜下來，傾聽內心的聲音，為下次躍起做準備。"
    },
    {
        title: "⚡ 驚喜：意料之外",
        work: "可能會有突發任務交給你，這是個展現危機處理能力的絕佳機會！",
        study: "會意外發現某個科目的樂趣，或是突然解開了一直不懂的難題。",
        love: "意想不到的相遇或是一條來自久未聯繫的人的訊息，充滿驚喜。",
        money: "有機會撿到錢、中發票，或是朋友突然請客！",
        conclusion: "保持開放的心態，迎接生活給你的盲盒！"
    },
    {
        title: "🦋 蛻變：破繭而出",
        work: "面臨轉型或重組的陣痛期，撐過去後將會迎來全新的事業高度。",
        study: "是時候改變學習方法了！舊習慣可能不再適用，尋找新突破口吧。",
        love: "需要解開過去的結，才能迎來新的開始。勇敢面對真實的感受。",
        money: "需要重整財務狀況，斷捨離不必要的開銷，才能累積財富。",
        conclusion: "改變雖然痛苦，但那是成長必經的印記。"
    },
    {
        title: "🔥 熱情：烈火燃燒",
        work: "充滿幹勁！今天你的行動力滿分，適合處理那些拖延已久的事項。",
        study: "對知識充滿渴望，適合參加讀書會或與人討論激盪火花。",
        love: "主動出擊的好時機！把你的心意大膽表達出來吧。",
        money: "有強烈的賺錢慾望，這股動力會引導你發現新的開源機會。",
        conclusion: "讓你的熱情燃燒，今天你是自己的太陽！"
    },
    {
        title: "🌊 療癒：流水淨化",
        work: "不要太過勉強自己，如果感到疲憊，適當的請假或休息是必要的。",
        study: "吸收力較弱，適合聽聽音樂、看看電影，讓大腦放空一下。",
        love: "和在乎的人深談，或是給彼此一個深深的擁抱，能帶來極大安慰。",
        money: "花點錢在自己的身心靈健康上是值得的（例如按摩、美食）。",
        conclusion: "溫柔地對待自己，你已經做得很好了。"
    },
    {
        title: "🍀 幸運：四葉草之吻",
        work: "會遇到貴人相助，難題迎刃而解，甚至有事半功倍的效果。",
        study: "猜題神準！直覺非常強，遇到不會的選擇題相信第一直覺。",
        love: "充滿吸引力的一天。你的微笑就是最好的桃花磁鐵。",
        money: "財運極佳！可能有紅利、獎金落袋，買張彩券試試手氣也不錯。",
        conclusion: "幸運女神正在對你微笑，大步向前走吧！"
    },
    {
        title: "⚖️ 平衡：天秤之境",
        work: "需要在工作與生活間找到平衡點，別讓工作佔據了所有的時間。",
        study: "文理並重，動靜結合。讀書之餘也別忘了運動流流汗。",
        love: "關係需要互相付出，多站在對方的角度思考，能化解許多誤會。",
        money: "收支規劃得當，有進有出才是健康的財務流動。",
        conclusion: "完美的平衡帶來內心的寧靜，享受當下的和諧。"
    }
];

// 取得 DOM 元素
const drawBtn = document.getElementById('draw-btn');
const redrawBtn = document.getElementById('redraw-btn');
const divinationArea = document.getElementById('divination-area');
const resultArea = document.getElementById('result-area');

// 結果文本元素
const resultTitle = document.getElementById('result-title');
const resultWork = document.getElementById('result-work');
const resultStudy = document.getElementById('result-study');
const resultLove = document.getElementById('result-love');
const resultMoney = document.getElementById('result-money');
const resultConclusion = document.getElementById('result-conclusion');

// 抽籤邏輯
function drawFortune() {
    // 簡單的動畫效果 (搖晃水晶球)
    drawBtn.style.animation = 'none';
    // 觸發重繪
    void drawBtn.offsetWidth;
    drawBtn.style.animation = 'float 0.1s ease-in-out 5';

    // 延遲顯示結果以增加期待感
    setTimeout(() => {
        // 隨機選擇結果
        const randomIndex = Math.floor(Math.random() * fortunesData.length);
        const result = fortunesData[randomIndex];

        // 填入資料
        resultTitle.textContent = result.title;
        resultWork.textContent = result.work;
        resultStudy.textContent = result.study;
        resultLove.textContent = result.love;
        resultMoney.textContent = result.money;
        resultConclusion.textContent = result.conclusion;

        // 切換顯示區域
        divinationArea.classList.remove('active');
        divinationArea.classList.add('hidden');
        
        resultArea.classList.remove('hidden');
        resultArea.classList.add('active');
        
        // 恢復水晶球原有動畫
        drawBtn.style.animation = '';
    }, 500);
}

// 返回抽籤邏輯
function resetDivination() {
    resultArea.classList.remove('active');
    resultArea.classList.add('hidden');
    
    divinationArea.classList.remove('hidden');
    divinationArea.classList.add('active');
}

// 綁定事件
drawBtn.addEventListener('click', drawFortune);
redrawBtn.addEventListener('click', resetDivination);
