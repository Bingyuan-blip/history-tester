// 完整的30个问题数据
const questions = [
    // 第1组：历史动力观 (1-4)
    {
        id: 1,
        category: "歷史動力觀",
        text: "您認為推動歷史發展的最主要動力是什麼？",
        options: [
            "偉大人物的決策與領導，他們在關鍵時刻改變歷史走向",
            "人民群眾的集體力量，歷史是無數普通人共同創造的", 
            "科技發展與經濟基礎，物質條件決定上層建築",
            "思想觀念的變革，新的理念和價值觀引領社會進步"
        ]
    },
    {
        id: 2, 
        category: "歷史動力觀",
        text: "在歷史變革中，您認為制度與文化的關係是？",
        options: [
            "制度塑造文化，好的制度能夠培育先進文化",
            "文化決定制度，深層文化價值觀影響制度設計",
            "兩者相互影響，制度與文化在互動中共同演進",
            "取決於具體歷史情境，不同時期主導因素不同"
        ]
    },
    {
        id: 3,
        category: "歷史動力觀", 
        text: "您如何看待戰爭在歷史發展中的作用？",
        options: [
            "主要是破壞性作用，阻礙文明進步",
            "有積極作用，推動技術革新和制度變革", 
            "複雜雙重作用，既有破壞也有創新推動",
            "本質上是資源爭奪的極端表現"
        ]
    },
    {
        id: 4,
        category: "歷史動力觀",
        text: "地理環境對歷史發展的影響程度如何？",
        options: [
            "決定性影響，地理條件塑造文明特質",
            "重要影響但非決定，人類能克服地理限制",
            "早期影響較大，隨技術發展影響減弱",
            "只是眾多因素之一，與其他因素互動作用"
        ]
    },

    // 第2组：历史规律观 (5-8)
    {
        id: 5,
        category: "歷史規律觀",
        text: "您認為歷史發展是否存在客觀規律？",
        options: [
            "存在確定性規律，歷史發展有必然趨勢",
            "基本是偶然的，充滿不確定性和隨機性",
            "有統計規律，但具體事件具有偶然性", 
            "規律存在但複雜多變，難以簡單概括"
        ]
    },
    {
        id: 6,
        category: "歷史規律觀",
        text: "歷史發展的主要模式是？",
        options: [
            "線性進步，不斷向更高級形態發展",
            "循環往復，文明興衰周而復始", 
            "螺旋上升，總體進步但道路曲折",
            "多元並存，不同文明有不同發展路徑"
        ]
    },
    {
        id: 7,
        category: "歷史規律觀",
        text: "您認為歷史是否可以預測？",
        options: [
            "完全可以預測，掌握了規律就能預見未來",
            "基本不可預測，變數太多無法確定", 
            "可以預測大趨勢，但細節充滿不確定性",
            "預測本身會改變歷史進程"
        ]
    },
    {
        id: 8,
        category: "歷史規律觀",
        text: "歷史發展的方向是由什麼決定的？",
        options: [
            "內在規律決定，有明確發展方向",
            "人類選擇決定，未來取決於當下決策",
            "複雜系統湧現，結果難以預先確定",
            "多重因素互動，方向在動態中形成"
        ]
    },

    // 第3组：文明互动观 (9-12)
    {
        id: 9,
        category: "文明互動觀",
        text: "您如何看待不同文明之間的關係？",
        options: [
            "文明衝突不可避免，競爭是主要關係",
            "文明交流互鑑為主，合作推動進步",
            "既有衝突也有合作，關係複雜多元",
            "文明各自獨立發展，相互影響有限"
        ]
    },
    {
        id: 10,
        category: "文明互動觀",
        text: "文化傳播的主要方式是？",
        options: [
            "強勢文化自然擴散，優勝劣汰",
            "平等交流互鑑，相互學習吸收",
            "通過征服和強制推行",
            "多種方式並存，因時因地而異"
        ]
    },
    {
        id: 11,
        category: "文明互動觀",
        text: "您如何看待文化多樣性的價值？",
        options: [
            "文化多樣性是人類寶貴財富，應該保護",
            "文化趨同是進步表現，優質文化應該推廣",
            "多樣性有利有弊，需要平衡",
            "文化在交流中自然演變，無需刻意干預"
        ]
    },
    {
        id: 12,
        category: "文明互動觀",
        text: "全球化對歷史發展的影響是？",
        options: [
            "積極推動文明進步和人類福祉",
            "導致文化同質化，破壞多樣性",
            "既有積極影響也有負面後果",
            "是歷史發展的必然階段，中性看待"
        ]
    },

    // 第4组：历史评价观 (13-16)
    {
        id: 13,
        category: "歷史評價觀",
        text: "評價歷史人物的最重要標準是？",
        options: [
            "個人品德和道德操守",
            "對歷史進程的實際貢獻",
            "在時代背景下的局限性突破",
            "對普通民眾生活的實際影響"
        ]
    },
    {
        id: 14,
        category: "歷史評價觀",
        text: "您如何看待歷史上的爭議人物？",
        options: [
            "功過分明，客觀評價優缺點",
            "重視歷史貢獻，寬容個人缺陷",
            "強調道德標準，嚴苛評價",
            "放在歷史情境中理解，避免簡單評價"
        ]
    },
    {
        id: 15,
        category: "歷史評價觀",
        text: "歷史評價應該基於什麼時間尺度？",
        options: [
            "當時的時代背景和價值觀",
            "當代的價值標準和認識",
            "長時段的歷史影響",
            "多時間尺度的綜合考量"
        ]
    },
    {
        id: 16,
        category: "歷史評價觀",
        text: "歷史上的\"失敗者\"應該如何評價？",
        options: [
            "同樣值得尊重，歷史不應只記述成功者",
            "重點關注成功者，失敗者的教訓有限",
            "分析失敗原因，從中汲取智慧",
            "理解其歷史處境，同情但不美化"
        ]
    },

    // 第5组：历史意义观 (17-20)
    {
        id: 17,
        category: "歷史意義觀",
        text: "學習歷史的主要價值在於？",
        options: [
            "借鑑經驗教訓，指導現實生活",
            "理解文化傳承，建立身份認同",
            "培養批判思維，認識社會複雜性",
            "滿足求知慾，豐富精神世界"
        ]
    },
    {
        id: 18,
        category: "歷史意義觀",
        text: "歷史對個人生活的意義是？",
        options: [
            "提供人生智慧和處世哲學",
            "幫助理解當代社會的由來",
            "培養宏觀視野和格局",
            "主要是學術興趣，與現實關係不大"
        ]
    },
    {
        id: 19,
        category: "歷史意義觀",
        text: "您如何看待\"歷史重演\"的說法？",
        options: [
            "歷史會重演，人類總犯相同錯誤",
            "歷史不會重演，每個時代都獨特",
            "形式可能重複，但具體內容不同",
            "某些模式會重現，但細節永遠新穎"
        ]
    },
    {
        id: 20,
        category: "歷史意義觀",
        text: "歷史知識在當代社會的作用是？",
        options: [
            "不可或缺，是公民素養的重要組成",
            "重要但非必需，實用性有限",
            "專業領域需要，對大眾作用不大",
            "隨科技發展，歷史知識價值在下降"
        ]
    },

    // 第6组：历史方法论 (21-24)
    {
        id: 21,
        category: "歷史方法論",
        text: "研究歷史應該側重什麼？",
        options: [
            "客觀事實和確鑿證據",
            "歷史意義和價值解釋",
            "理論框架和模式分析",
            "敘事方式和表達藝術"
        ]
    },
    {
        id: 22,
        category: "歷史方法論",
        text: "歷史真相是否可以完全還原？",
        options: [
            "可以通過考證無限接近真相",
            "只能獲得部分真相，永遠有缺失",
            "真相是建構的，不同視角不同真相",
            "根本不存在絕對的歷史真相"
        ]
    },
    {
        id: 23,
        category: "歷史方法論",
        text: "您如何看待歷史記載的可靠性？",
        options: [
            "官方記載相對可靠，經過嚴格審核",
            "民間記載更真實，反映民眾心聲",
            "所有記載都有偏見，需要批判對待",
            "不同類型記載互補，綜合分析"
        ]
    },
    {
        id: 24,
        category: "歷史方法論",
        text: "歷史研究應該追求什麼？",
        options: [
            "絕對的客觀性和科學性",
            "深刻的理解和解釋力",
            "實用價值和現實意義",
            "人文關懷和價值引導"
        ]
    },

    // 第7组：历史进步观 (25-28)
    {
        id: 25,
        category: "歷史進步觀",
        text: "人類歷史總體上是在進步嗎？",
        options: [
            "明顯進步，生活質量不斷提高",
            "有進步也有退步，總體緩慢進步",
            "難說進步，不同方面發展不平衡",
            "進步是假象，本質問題依然存在"
        ]
    },
    {
        id: 26,
        category: "歷史進步觀",
        text: "進步的主要表現是？",
        options: [
            "科技發展和物質豐富",
            "制度完善和社會公正",
            "思想解放和人的發展",
            "文明多樣性和文化繁榮"
        ]
    },
    {
        id: 27,
        category: "歷史進步觀",
        text: "您對人類未來發展的態度是？",
        options: [
            "樂觀，相信會越來越好",
            "謹慎樂觀，面臨挑戰但總體向好",
            "悲觀，問題積重難返",
            "不確定，取決於人類選擇"
        ]
    },
    {
        id: 28,
        category: "歷史進步觀",
        text: "歷史進步的動力來自哪裡？",
        options: [
            "人類理性的不斷發展",
            "技術創新的持續推動",
            "社會矛盾的運動變化",
            "人類對美好生活的追求"
        ]
    },

    // 第8组：历史偶然观 (29-30)
    {
        id: 29,
        category: "歷史偶然觀",
        text: "偶然事件對歷史的影響程度？",
        options: [
            "決定性影響，改變歷史走向",
            "重要影響，加速或延緩進程",
            "有限影響，大趨勢不會改變",
            "表面影響，深層規律依然主導"
        ]
    },
    {
        id: 30,
        category: "歷史偶然觀",
        text: "您如何看待\"歷史如果\"的思考？",
        options: [
            "有意義，幫助理解歷史選擇的重要性",
            "無意義，歷史不能假設",
            "有趣但不嚴肅的思維遊戲",
            "有教育意義，但要謹慎使用"
        ]
    }
];

// 应用状态
let currentPage = 1;
const totalPages = questions.length;
const userAnswers = new Array(totalPages).fill(null);

// 8个维度的计分规则
const dimensionRules = {
    // 历史动力观 - 问题1-4
    'power': {
        questions: [1, 2, 3, 4],
        scores: {
            '1': { 'A': 3, 'B': -2, 'C': -1, 'D': 2 },
            '2': { 'A': 2, 'B': -1, 'C': 1, 'D': 0 },
            '3': { 'A': -2, 'B': 2, 'C': 1, 'D': -1 },
            '4': { 'A': 3, 'B': 1, 'C': -1, 'D': 0 }
        }
    },
    // 历史规律观 - 问题5-8
    'pattern': {
        questions: [5, 6, 7, 8],
        scores: {
            '5': { 'A': 3, 'B': -3, 'C': 1, 'D': 0 },
            '6': { 'A': 2, 'B': -2, 'C': 1, 'D': 0 },
            '7': { 'A': 3, 'B': -3, 'C': 0, 'D': 1 },
            '8': { 'A': 3, 'B': 1, 'C': -2, 'D': 0 }
        }
    },
    // 文明互动观 - 问题9-12
    'interaction': {
        questions: [9, 10, 11, 12],
        scores: {
            '9': { 'A': -2, 'B': 2, 'C': 1, 'D': -1 },
            '10': { 'A': -1, 'B': 2, 'C': -2, 'D': 1 },
            '11': { 'A': 2, 'B': -2, 'C': 0, 'D': 1 },
            '12': { 'A': 2, 'B': -2, 'C': 1, 'D': 0 }
        }
    },
    // 历史评价观 - 问题13-16
    'evaluation': {
        questions: [13, 14, 15, 16],
        scores: {
            '13': { 'A': 2, 'B': 1, 'C': 0, 'D': -1 },
            '14': { 'A': 1, 'B': 2, 'C': -1, 'D': 0 },
            '15': { 'A': 0, 'B': -1, 'C': 2, 'D': 1 },
            '16': { 'A': 2, 'B': -2, 'C': 1, 'D': 0 }
        }
    },
    // 历史意义观 - 问题17-20
    'meaning': {
        questions: [17, 18, 19, 20],
        scores: {
            '17': { 'A': 1, 'B': 2, 'C': 0, 'D': -1 },
            '18': { 'A': 2, 'B': 1, 'C': 0, 'D': -2 },
            '19': { 'A': -1, 'B': 2, 'C': 1, 'D': 0 },
            '20': { 'A': 2, 'B': 0, 'C': -1, 'D': -2 }
        }
    },
    // 历史方法论 - 问题21-24
    'method': {
        questions: [21, 22, 23, 24],
        scores: {
            '21': { 'A': 2, 'B': 0, 'C': 1, 'D': -1 },
            '22': { 'A': 2, 'B': 0, 'C': -1, 'D': -2 },
            '23': { 'A': 0, 'B': 1, 'C': 2, 'D': 1 },
            '24': { 'A': 2, 'B': 1, 'C': 0, 'D': -1 }
        }
    },
    // 历史进步观 - 问题25-28
    'progress': {
        questions: [25, 26, 27, 28],
        scores: {
            '25': { 'A': 2, 'B': 1, 'C': -1, 'D': -2 },
            '26': { 'A': 1, 'B': 2, 'C': 0, 'D': -1 },
            '27': { 'A': 2, 'B': 1, 'C': -2, 'D': 0 },
            '28': { 'A': 1, 'B': 2, 'C': 0, 'D': 1 }
        }
    },
    // 历史偶然观 - 问题29-30
    'contingency': {
        questions: [29, 30],
        scores: {
            '29': { 'A': 2, 'B': 1, 'C': -1, 'D': -2 },
            '30': { 'A': 2, 'B': -2, 'C': -1, 'D': 1 }
        }
    }
};

// 维度名称映射
const dimensionNames = {
    'power': '歷史動力觀',
    'pattern': '歷史規律觀',
    'interaction': '文明互動觀',
    'evaluation': '歷史評價觀',
    'meaning': '歷史意義觀',
    'method': '歷史方法論',
    'progress': '歷史進步觀',
    'contingency': '歷史偶然觀'
};

// 维度描述
const dimensionDescriptions = {
    'power': '評估您對歷史發展動力的理解，包括個人、群眾、經濟和思想等因素的相對重要性',
    'pattern': '分析您對歷史規律性的認識，包括必然性、偶然性、循環性和進步性等觀點',
    'interaction': '考察您對文明交流互動的看法，包括衝突、融合、獨立和擴散等模式',
    'evaluation': '了解您評價歷史人物的標準，包括道德、貢獻、情境和影響等維度',
    'meaning': '探索您對歷史意義的理解，包括借鑑、認同、批判和娛樂等價值取向',
    'method': '分析您研究歷史的方法論傾向，包括實證、解釋、理論和敘事等取向',
    'progress': '評估您對歷史進步性的看法，包括樂觀、悲觀、辯證和不確定等態度',
    'contingency': '考察您對歷史偶然性的認識，包括關鍵事件、人物選擇和隨機因素的作用'
};

// 初始化应用
document.addEventListener('DOMContentLoaded', function() {
    initializeQuestions();
    updateProgress();
    setupEventListeners();
    showPage(currentPage);
});

// 初始化问题页面
function initializeQuestions() {
    const container = document.getElementById('questions-container');
    
    questions.forEach((question, index) => {
        const page = document.createElement('div');
        page.className = 'question-page';
        page.id = `page-${index + 1}`;
        
        page.innerHTML = `
            <div class="question">
                <div class="question-header">
                    <span class="question-number">問題 ${question.id}</span>
                    <span class="question-category">${question.category}</span>
                </div>
                <p class="question-text">${question.text}</p>
                <div class="options-grid">
                    ${question.options.map((option, optIndex) => `
                        <label class="option">
                            <input type="radio" name="q${question.id}" value="${String.fromCharCode(65 + optIndex)}">
                            <span class="option-marker">${String.fromCharCode(65 + optIndex)}</span>
                            <span class="option-text">${option}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `;
        
        container.appendChild(page);
    });
}

// 设置事件监听
function setupEventListeners() {
    // 导航按钮
    document.getElementById('prev-btn').addEventListener('click', goToPreviousPage);
    document.getElementById('next-btn').addEventListener('click', goToNextPage);
    
    // 提交按钮
    document.getElementById('submit-btn').addEventListener('click', submitQuestionnaire);
    
    // 选项选择
    document.addEventListener('change', function(event) {
        if (event.target.type === 'radio') {
            const questionId = parseInt(event.target.name.substring(1)) - 1;
            userAnswers[questionId] = event.target.value;
            updateProgress();
            
            // 更新视觉反馈
            updateOptionVisuals(questionId + 1);
        }
    });
}

// 更新选项视觉反馈
function updateOptionVisuals(questionId) {
    const options = document.querySelectorAll(`input[name="q${questionId}"]`);
    options.forEach(option => {
        const label = option.closest('.option');
        if (option.checked) {
            label.style.background = '#fff8f0';
            label.style.borderColor = '#8b4513';
        } else {
            label.style.background = 'white';
            label.style.borderColor = '#d7ccc8';
        }
    });
}

// 显示指定页面
function showPage(pageNumber) {
    // 隐藏所有页面
    document.querySelectorAll('.question-page').forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示当前页面
    const currentPageElement = document.getElementById(`page-${pageNumber}`);
    if (currentPageElement) {
        currentPageElement.classList.add('active');
    }
    
    // 更新导航状态
    updateNavigation();
    
    // 更新页面指示器
    document.getElementById('page-indicator').textContent = `${pageNumber}/${totalPages}`;
    document.getElementById('question-counter').textContent = `第 ${pageNumber} 題 / 共 ${totalPages} 題`;
}

// 更新导航按钮状态
function updateNavigation() {
    document.getElementById('prev-btn').disabled = currentPage === 1;
    document.getElementById('next-btn').disabled = currentPage === totalPages;
    
    // 显示/隐藏提交区域
    const allAnswered = userAnswers.every(answer => answer !== null);
    document.getElementById('submit-section').style.display = allAnswered ? 'block' : 'none';
}

// 转到上一页
function goToPreviousPage() {
    if (currentPage > 1) {
        currentPage--;
        showPage(currentPage);
    }
}

// 转到下一页
function goToNextPage() {
    if (currentPage < totalPages) {
        currentPage++;
        showPage(currentPage);
    }
}

// 更新进度
function updateProgress() {
    const answeredCount = userAnswers.filter(answer => answer !== null).length;
    const progress = (answeredCount / totalPages) * 100;
    
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('progress-text').textContent = 
        `已完成 ${Math.round(progress)}% (${answeredCount}/${totalPages})`;
}

// 提交问卷
function submitQuestionnaire() {
    const allAnswered = userAnswers.every(answer => answer !== null);
    
    if (!allAnswered) {
        alert('請完成所有問題後再提交！');
        return;
    }
    
    // 显示加载状态
    const submitBtn = document.getElementById('submit-btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '分析中...';
    submitBtn.disabled = true;
    
    // 模拟分析过程
    setTimeout(() => {
        const analysis = calculateAnalysis();
        showResults(analysis);
        
        // 恢复按钮状态
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 1500);
}

// 计算分析结果
function calculateAnalysis() {
    const dimensionScores = {};
    
    // 计算每个维度的分数
    Object.keys(dimensionRules).forEach(dimension => {
        const rule = dimensionRules[dimension];
        let score = 0;
        let maxScore = 0;
        
        rule.questions.forEach(questionId => {
            const answer = userAnswers[questionId - 1];
            if (answer && rule.scores[questionId]) {
                const answerScore = rule.scores[questionId][answer] || 0;
                score += answerScore + 3; // 转换为正分
                maxScore += 6; // 每个问题最大6分
            }
        });
        
        // 转换为百分比
        dimensionScores[dimension] = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
    });
    
    // 计算总分
    const totalScore = Math.round(
        Object.values(dimensionScores).reduce((sum, score) => sum + score, 0) / 
        Object.keys(dimensionScores).length
    );
    
    return {
        totalScore: totalScore,
        dimensions: dimensionScores
    };
}

// 显示结果
function showResults(analysis) {
    // 更新总分
    document.getElementById('total-score').textContent = analysis.totalScore;
    
    // 生成维度分析
    generateDimensionAnalysis(analysis.dimensions);
    
    // 生成个性化解读
    generatePersonalizedInsights(analysis);
    
    // 显示结果页面
    document.getElementById('result-container').style.display = 'block';
    
    // 滚动到顶部
    window.scrollTo(0, 0);
    
    // 动画显示进度条
    setTimeout(() => {
        animateProgressBars(analysis.dimensions);
    }, 300);
}

// 生成维度分析
function generateDimensionAnalysis(dimensions) {
    const grid = document.getElementById('dimensions-grid');
    let html = '';
    
    Object.keys(dimensions).forEach(dimension => {
        const score = dimensions[dimension];
        const name = dimensionNames[dimension];
        const desc = dimensionDescriptions[dimension];
        
        html += `
            <div class="dimension-card">
                <div class="dimension-header">
                    <span class="dimension-name">${name}</span>
                    <span class="dimension-value">${score}%</span>
                </div>
                <div class="dimension-bar">
                    <div class="bar-fill" id="${dimension}-bar" style="width: 0%"></div>
                </div>
                <p class="dimension-desc">${desc}</p>
            </div>
        `;
    });
    
    grid.innerHTML = html;
}

// 动画显示进度条
function animateProgressBars(dimensions) {
    Object.keys(dimensions).forEach(dimension => {
        const bar = document.getElementById(`${dimension}-bar`);
        if (bar) {
            bar.style.width = dimensions[dimension] + '%';
        }
    });
}

// 生成个性化解读
function generatePersonalizedInsights(analysis) {
    const insightsContent = document.getElementById('insights-content');
    const dimensions = analysis.dimensions;
    
    // 找出最高分和最低分的维度
    const dimensionEntries = Object.entries(dimensions);
    const maxDimension = dimensionEntries.reduce((max, current) => current[1] > max[1] ? current : max);
    const minDimension = dimensionEntries.reduce((min, current) => current[1] < min[1] ? current : min);
    
    let insightsHTML = `
        <div class="insight-item">
            <h3>整體評估</h3>
            <p>您的歷史價值觀綜合得分為 <strong>${analysis.totalScore}分</strong>，顯示出${
                analysis.totalScore >= 80 ? '相當成熟和全面' : 
                analysis.totalScore >= 60 ? '良好形成' : 
                '獨特個性化'
            }的歷史思維模式。</p>
        </div>
        
        <div class="insight-item">
            <h3>思維優勢</h3>
            <p>您在 <strong>${dimensionNames[maxDimension[0]]}</strong> 方面表現突出（${maxDimension[1]}%），${
                getDimensionStrengthText(maxDimension[0])
            }</p>
        </div>
        
        <div class="insight-item">
            <h3>發展空間</h3>
            <p>在 <strong>${dimensionNames[minDimension[0]]}</strong> 方面（${minDimension[1]}%），${
                getDimensionImprovementText(minDimension[0])
            }</p>
        </div>
        
        <div class="insight-item">
            <h3>學習建議</h3>
            <p>${
                getLearningRecommendation(analysis.dimensions)
            }</p>
        </div>
    `;
    
    insightsContent.innerHTML = insightsHTML;
}

// 获取维度优势描述
function getDimensionStrengthText(dimension) {
    const texts = {
        'power': '顯示您對歷史發展動力有深刻理解，能夠從多角度分析歷史變遷的複雜原因。',
        'pattern': '表明您對歷史規律性有敏銳洞察，善於把握歷史發展的宏觀趨勢和模式。',
        'interaction': '反映您對文明交流有開放態度，能夠欣賞不同文化的價值和貢獻。',
        'evaluation': '顯示您在歷史評價方面具有平衡視角，能夠客觀看待歷史人物的功過得失。',
        'meaning': '表明您對歷史意義有深刻認識，能夠從歷史中汲取智慧和啟示。',
        'method': '反映您在歷史研究方法上具有嚴謹態度，重視證據和邏輯推理。',
        'progress': '顯示您對歷史發展持積極態度，對人類未來充滿信心和期待。',
        'contingency': '表明您對歷史偶然性有充分認識，理解隨機因素在歷史中的作用。'
    };
    return texts[dimension] || '顯示您在這一領域具有獨特的見解和思考。';
}

// 获取维度改进建议
function getDimensionImprovementText(dimension) {
    const texts = {
        'power': '建議多關注歷史中結構性因素和長期趨勢的影響，豐富對歷史動力的理解。',
        'pattern': '可以進一步思考歷史中的偶然性和不確定性，完善對歷史規律的認識。',
        'interaction': '建議多了解不同文明的獨特發展路徑，深化對文化多樣性的理解。',
        'evaluation': '可以嘗試從更多維度評價歷史人物，建立更全面的歷史評價體系。',
        'meaning': '建議探索歷史與當代生活的聯繫，發掘歷史知識的現實應用價值。',
        'method': '可以嘗試不同的歷史研究方法，豐富研究視角和分析工具。',
        'progress': '建議辯證看待歷史發展，既看到進步也關注挑戰和問題。',
        'contingency': '可以進一步思考必然與偶然的關係，完善對歷史因果的理解。'
    };
    return texts[dimension] || '建議通過廣泛閱讀和深入思考，進一步豐富這一領域的認識。';
}

// 获取学习建议
function getLearningRecommendation(dimensions) {
    const recommendations = [];
    
    if (dimensions.power < 70) {
        recommendations.push('閱讀社會經濟史和日常生活史著作');
    }
    if (dimensions.pattern < 70) {
        recommendations.push('研究歷史哲學和史學理論相關書籍');
    }
    if (dimensions.interaction < 70) {
        recommendations.push('了解世界各主要文明的發展歷程');
    }
    if (dimensions.evaluation < 70) {
        recommendations.push('閱讀不同學派的歷史人物傳記和評價');
    }
    
    if (recommendations.length === 0) {
        return '您的歷史思維已經相當全面，建議保持廣泛的閱讀興趣，繼續深化對各個歷史領域的理解。可以嘗試從更多元的角度思考複雜歷史現象，挑戰自己的思維邊界。';
    }
    
    return `建議您重點關注以下學習方向：${recommendations.join('、')}。通過系統學習，進一步完善您的歷史認知框架，建立更全面深入的歷史觀。`;
}

// 打印报告
function printReport() {
    window.print();
}

// 重新测评
function newQuestionnaire() {
    // 隐藏结果页面
    document.getElementById('result-container').style.display = 'none';
    
    // 重置答案
    userAnswers.fill(null);
    
    // 重置选项视觉状态
    document.querySelectorAll('.option').forEach(option => {
        option.style.background = 'white';
        option.style.borderColor = '#d7ccc8';
    });
    
    // 取消所有选中状态
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.checked = false;
    });
    
    // 重置进度
    currentPage = 1;
    updateProgress();
    showPage(currentPage);
    
    // 滚动到顶部
    window.scrollTo(0, 0);
}