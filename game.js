// 游戏主逻辑
class ExamGame {
    constructor() {
        // 游戏状态
        this.playerName = "";
        this.week = 1;
        this.day = 1;
        this.dayOfWeek = 1;
        this.gameOver = false;
        this.victory = false;
        this.isExamWeek = false;
        this.isPeExamWeek = false;
        this.isFinalExam = false;
        this.currentExamSubject = null;
        this.examScores = {};
        this.specialNames = ["朱祥瑞", "许鹤轩", "燕星屹", "王子峻", "张梓岳"];
        this.hasSpecialTalent = false;
        
        // 属性初始化
        this.initializeStats();
        
        // 事件日志
        this.eventLog = [];
        
        // 绑定DOM元素
        this.bindElements();
        
        // 初始化事件监听
        this.initEventListeners();
    }
    
    initializeStats() {
        // 初始属性将在设置姓名后确定
        this.energy = 100;
        this.mood = 100;
        this.fitness = 80;
        this.peScore = 0;
        this.peGrade = "";
        this.peFinalScore = 0;
        
        // 科目成绩
        this.chinese = 70;
        this.math = 50;
        this.english = 30;
        this.physics = 60;
        this.chemistry = 70;
        this.morality = 80;
    }
    
    bindElements() {
        // 屏幕
        this.startScreen = document.getElementById('startScreen');
        this.gameScreen = document.getElementById('gameScreen');
        
        // 开始界面
        this.playerNameInput = document.getElementById('playerName');
        this.startButton = document.getElementById('startGame');
        
        // 状态显示
        this.weekDisplay = document.getElementById('weekDisplay');
        this.dayDisplay = document.getElementById('dayDisplay');
        this.energyDisplay = document.getElementById('energy');
        this.moodDisplay = document.getElementById('mood');
        this.fitnessDisplay = document.getElementById('fitness');
        this.specialTalentIndicator = document.getElementById('specialTalentIndicator');
        
        // 科目成绩显示
        this.chineseScore = document.getElementById('chineseScore');
        this.mathScore = document.getElementById('mathScore');
        this.englishScore = document.getElementById('englishScore');
        this.physicsScore = document.getElementById('physicsScore');
        this.chemistryScore = document.getElementById('chemistryScore');
        this.moralityScore = document.getElementById('moralityScore');
        
        // 进度条
        this.chineseProgress = document.getElementById('chineseProgress');
        this.mathProgress = document.getElementById('mathProgress');
        this.englishProgress = document.getElementById('englishProgress');
        this.physicsProgress = document.getElementById('physicsProgress');
        this.chemistryProgress = document.getElementById('chemistryProgress');
        this.moralityProgress = document.getElementById('moralityProgress');
        
        // 事件日志
        this.eventLogElement = document.getElementById('eventLog');
        
        // 操作面板
        this.actionPanel = document.getElementById('actionPanel');
        this.actionsElement = document.getElementById('actions');
        
        // 考试面板
        this.examPanel = document.getElementById('examPanel');
        this.examInfo = document.getElementById('examInfo');
        this.examSubjects = document.getElementById('examSubjects');
        this.examActions = document.getElementById('examActions');
        
        // 体育考试面板
        this.peExamPanel = document.getElementById('peExamPanel');
        this.peInfo = document.getElementById('peInfo');
        this.peResult = document.getElementById('peResult');
        this.peContinueButton = document.getElementById('peContinue');
        
        // 结果面板
        this.resultPanel = document.getElementById('resultPanel');
        this.finalScoresElement = document.getElementById('finalScores');
        this.resultMessageElement = document.getElementById('resultMessage');
        this.restartButton = document.getElementById('restartGame');
        
        // 模式切换
        this.modeToggle = document.getElementById('modeToggle');
    }
    
    initEventListeners() {
        // 开始游戏
        this.startButton.addEventListener('click', () => this.startGame());
        
        // 体育考试继续
        this.peContinueButton.addEventListener('click', () => this.continueAfterPeExam());
        
        // 重新开始
        this.restartButton.addEventListener('click', () => this.restartGame());
        
        // 夜间模式切换
        this.modeToggle.addEventListener('click', () => this.toggleNightMode());
        
        // 允许按Enter键开始游戏
        this.playerNameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.startGame();
            }
        });
    }
    
    startGame() {
        this.playerName = this.playerNameInput.value.trim();
        
        if (!this.playerName) {
            this.addLog("请输入你的姓名！", "warning");
            return;
        }
        
        // 检查是否为特殊天赋学生
        this.hasSpecialTalent = this.specialNames.includes(this.playerName);
        
        // 初始化属性
        if (this.hasSpecialTalent) {
            // 特殊天赋学生
            this.chinese = 120 * 0.95;  // 114
            this.math = 120;
            this.english = 120 * 0.95;  // 114
            this.physics = 100;
            this.chemistry = 100;
            this.morality = 100 * 0.95; // 95
            
            this.addLog(`欢迎，${this.playerName}！你拥有特殊天赋：数理化永久满分！`, "success");
            this.specialTalentIndicator.style.display = "flex";
        } else {
            // 普通学生，随机加减0-5分
            this.chinese = 70 + this.randomInt(-5, 5);
            this.math = 50 + this.randomInt(-5, 5);
            this.english = 30 + this.randomInt(-5, 5);
            this.physics = 60 + this.randomInt(-5, 5);
            this.chemistry = 70 + this.randomInt(-5, 5);
            this.morality = 80 + this.randomInt(-5, 5);
            
            // 确保不超过满分
            this.chinese = Math.min(this.chinese, 120);
            this.math = Math.min(this.math, 120);
            this.english = Math.min(this.english, 120);
            this.physics = Math.min(this.physics, 100);
            this.chemistry = Math.min(this.chemistry, 100);
            this.morality = Math.min(this.morality, 100);
            
            this.addLog(`欢迎，${this.playerName}！距离中考还有14周，加油！`, "info");
        }
        
        // 切换到游戏界面
        this.startScreen.classList.remove('active');
        this.gameScreen.classList.add('active');
        
        // 更新显示
        this.updateDisplay();
        
        // 开始新的一天
        this.startNewDay();
    }
    
    updateDisplay() {
        // 更新周和日
        this.weekDisplay.textContent = `第${this.week}周`;
        this.dayDisplay.textContent = this.getDayOfWeekName();
        
        // 更新属性
        this.energyDisplay.textContent = Math.floor(this.energy);
        this.moodDisplay.textContent = Math.floor(this.mood);
        this.fitnessDisplay.textContent = Math.floor(this.fitness);
        
        // 更新科目成绩
        this.chineseScore.textContent = `${Math.floor(this.chinese)}/120`;
        this.mathScore.textContent = `${Math.floor(this.math)}/120`;
        this.englishScore.textContent = `${Math.floor(this.english)}/120`;
        this.physicsScore.textContent = `${Math.floor(this.physics)}/100`;
        this.chemistryScore.textContent = `${Math.floor(this.chemistry)}/100`;
        this.moralityScore.textContent = `${Math.floor(this.morality)}/100`;
        
        // 更新进度条
        this.chineseProgress.style.width = `${(this.chinese / 120) * 100}%`;
        this.mathProgress.style.width = `${(this.math / 120) * 100}%`;
        this.englishProgress.style.width = `${(this.english / 120) * 100}%`;
        this.physicsProgress.style.width = `${(this.physics / 100) * 100}%`;
        this.chemistryProgress.style.width = `${(this.chemistry / 100) * 100}%`;
        this.moralityProgress.style.width = `${(this.morality / 100) * 100}%`;
        
        // 更新事件日志
        this.updateEventLog();
    }
    
    updateEventLog() {
        this.eventLogElement.innerHTML = '';
        
        // 显示最近10条日志
        const recentLogs = this.eventLog.slice(-10);
        
        recentLogs.forEach(log => {
            const logEntry = document.createElement('div');
            logEntry.className = `log-entry ${log.type}`;
            logEntry.textContent = log.message;
            this.eventLogElement.appendChild(logEntry);
        });
        
        // 滚动到底部
        this.eventLogElement.scrollTop = this.eventLogElement.scrollHeight;
    }
    
    addLog(message, type = "info") {
        const timestamp = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        const logEntry = {
            message: `[${timestamp}] ${message}`,
            type: type
        };
        
        this.eventLog.push(logEntry);
        this.updateEventLog();
    }
    
    getDayOfWeekName() {
        const days = ["星期一", "星期二", "星期三", "星期四", "星期五"];
        return days[this.dayOfWeek - 1];
    }
    
    startNewDay() {
        // 检查游戏是否结束
        if (this.gameOver) {
            this.showResult();
            return;
        }
        
        // 检查是否为最后一周（中考周）
        if (this.week === 14) {
            this.isFinalExam = true;
            this.startFinalExam();
            return;
        }
        
        // 检查是否为体育中考周（第4周）
        if (this.week === 4 && this.day === 1) {
            this.isPeExamWeek = true;
            this.startPeExam();
            return;
        }
        
        // 检查是否为模拟考试周（偶数周的周一周二）
        if (this.week % 2 === 0 && (this.dayOfWeek === 1 || this.dayOfWeek === 2)) {
            this.isExamWeek = true;
            this.startExam();
            return;
        }
        
        // 正常上课日
        this.showDailyActions();
    }
    
    showDailyActions() {
        this.actionsElement.innerHTML = '';
        
        // 上午课程
        this.addActionButton("上午课程", "fas fa-chalkboard-teacher", () => this.runMorningClasses());
        
        // 课间跑操
        this.addActionButton("课间跑操", "fas fa-running", () => this.runMorningExercise());
        
        // 下午课程
        this.addActionButton("下午课程", "fas fa-book", () => this.runAfternoonClasses());
        
        // 下午跑操
        this.addActionButton("下午跑操", "fas fa-running", () => this.runAfternoonExercise());
        
        // 放学后
        this.addActionButton("放学后", "fas fa-home", () => this.runEveningActivity());
        
        // 结束一天
        this.addActionButton("结束一天", "fas fa-bed", () => this.endDay(), "primary");
    }
    
    addActionButton(text, icon, onClick, type = "secondary") {
        const button = document.createElement('button');
        button.className = `btn-${type}`;
        button.innerHTML = `<i class="fas ${icon}"></i> ${text}`;
        button.addEventListener('click', onClick);
        this.actionsElement.appendChild(button);
    }
    
    runMorningClasses() {
        this.actionsElement.innerHTML = '';
        
        // 随机选择一门课程
        const subjects = [
            { name: "语文", key: "chinese", weight: 7 },
            { name: "数学", key: "math", weight: 7 },
            { name: "英语", key: "english", weight: 7 },
            { name: "物理", key: "physics", weight: 4 },
            { name: "化学", key: "chemistry", weight: 4 },
            { name: "道法", key: "morality", weight: 3 }
        ];
        
        // 根据权重选择科目
        const weightedSubjects = [];
        subjects.forEach(subject => {
            for (let i = 0; i < subject.weight; i++) {
                weightedSubjects.push(subject);
            }
        });
        
        const selectedSubject = weightedSubjects[Math.floor(Math.random() * weightedSubjects.length)];
        
        this.addLog(`第一节：${selectedSubject.name}课`, "info");
        
        // 显示选项
        this.addActionButton("放松（精力恢复，成绩略降）", "fas fa-couch", 
            () => this.classChoice(selectedSubject.key, "relax"));
        
        this.addActionButton("认真听讲（成绩略升，精力消耗）", "fas fa-book-reader", 
            () => this.classChoice(selectedSubject.key, "normal"));
        
        this.addActionButton("非常认真（成绩提升，精力大量消耗）", "fas fa-brain", 
            () => this.classChoice(selectedSubject.key, "serious"));
        
        this.addActionButton("与同学玩耍（心情变好，成绩下降）", "fas fa-laugh", 
            () => this.classChoice(selectedSubject.key, "play"));
        
        this.addActionButton("返回", "fas fa-arrow-left", () => this.showDailyActions());
    }
    
    classChoice(subject, choice) {
        let message = "";
        let energyChange = 0;
        let moodChange = 0;
        let scoreChange = 0;
        
        switch(choice) {
            case "relax":
                // 放松：成绩略微减少，精力增加
                scoreChange = -this[subject] * this.energy / 10000;
                energyChange = 10;
                message = "你选择放松，精力恢复了，但成绩略有下降";
                break;
                
            case "normal":
                // 认真：成绩略微增加，精力略微减少
                scoreChange = this[subject] * this.energy / 10000;
                energyChange = -6;
                message = "你选择认真听讲，成绩略有提升，精力消耗";
                break;
                
            case "serious":
                // 非常认真：成绩增加，精力减少
                scoreChange = this[subject] * this.energy / 5000;
                energyChange = -12;
                message = "你非常认真地学习，成绩提升，但消耗了大量精力";
                break;
                
            case "play":
                // 与同学玩耍：成绩减少，精力略微减少，心态略微增加
                scoreChange = -this[subject] * this.energy / 5000;
                energyChange = -3;
                moodChange = 1;
                message = "你和同学玩耍，心情变好，但成绩下降，精力略有消耗";
                break;
        }
        
        // 特殊天赋学生：数理化不能降低
        if (this.hasSpecialTalent && ["math", "physics", "chemistry"].includes(subject) && scoreChange < 0) {
            scoreChange = 0;
            message += "（特殊天赋：数理化成绩不会降低）";
        }
        
        // 应用变化
        this[subject] += scoreChange;
        
        // 确保成绩不超过满分
        const maxScores = {
            chinese: 120,
            math: 120,
            english: 120,
            physics: 100,
            chemistry: 100,
            morality: 100
        };
        
        if (this[subject] > maxScores[subject]) {
            this[subject] = maxScores[subject];
        }
        
        // 更新精力和心态
        this.adjustEnergy(energyChange);
        this.adjustMood(moodChange);
        
        // 显示结果
        this.addLog(message, "info");
        
        if (scoreChange !== 0) {
            const subjectNames = {
                chinese: "语文",
                math: "数学",
                english: "英语",
                physics: "物理",
                chemistry: "化学",
                morality: "道法"
            };
            
            const scoreChangeText = scoreChange > 0 ? `+${scoreChange.toFixed(2)}` : scoreChange.toFixed(2);
            this.addLog(`${subjectNames[subject]}成绩变化：${scoreChangeText}`, "info");
        }
        
        // 返回日常操作
        this.showDailyActions();
        this.updateDisplay();
    }
    
    runMorningExercise() {
        this.actionsElement.innerHTML = '';
        
        this.addLog("第二节与第三节之间有跑操", "info");
        
        this.addActionButton("认真跑操（体育成绩提升，精力大量消耗）", "fas fa-running", 
            () => this.exerciseChoice("run"));
        
        this.addActionButton("偷懒（体育成绩略降，精力可能恢复）", "fas fa-user-secret", 
            () => this.exerciseChoice("lazy"));
        
        this.addActionButton("返回", "fas fa-arrow-left", () => this.showDailyActions());
    }
    
    exerciseChoice(choice) {
        let message = "";
        let energyChange = 0;
        let fitnessChange = 0;
        let peChange = 0;
        
        if (choice === "run") {
            // 跑：体育成绩增加，精力大量减少
            peChange = this.peScore * this.energy / 5000 || 1;
            energyChange = -15;
            fitnessChange = 0.5;
            message = "你认真跑操，体育成绩和身体素质提升，但消耗了大量精力";
        } else {
            // 偷懒：体育成绩略微减少，精力不变或略微增加
            peChange = -0.5;
            
            if (Math.random() > 0.5) {
                energyChange = 5;
                message = "你成功偷懒，精力恢复，体育成绩略有下降";
            } else {
                message = "你偷懒被老师发现，被罚站，精力不变，体育成绩下降";
            }
        }
        
        // 应用变化
        this.peScore += peChange;
        if (this.peScore < 0) this.peScore = 0;
        
        this.adjustEnergy(energyChange);
        this.fitness += fitnessChange;
        if (this.fitness > 100) this.fitness = 100;
        
        // 显示结果
        this.addLog(message, "info");
        
        // 返回日常操作
        this.showDailyActions();
        this.updateDisplay();
    }
    
    runAfternoonClasses() {
        this.actionsElement.innerHTML = '';
        
        // 随机选择两门课程
        const subjects = [
            { name: "语文", key: "chinese", weight: 7 },
            { name: "数学", key: "math", weight: 7 },
            { name: "英语", key: "english", weight: 7 },
            { name: "物理", key: "physics", weight: 4 },
            { name: "化学", key: "chemistry", weight: 4 },
            { name: "道法", key: "morality", weight: 3 }
        ];
        
        // 根据权重选择科目
        const weightedSubjects = [];
        subjects.forEach(subject => {
            for (let i = 0; i < subject.weight; i++) {
                weightedSubjects.push(subject);
            }
        });
        
        // 选择两门不同的课程
        const selectedSubjects = [];
        while (selectedSubjects.length < 2) {
            const subject = weightedSubjects[Math.floor(Math.random() * weightedSubjects.length)];
            if (!selectedSubjects.some(s => s.key === subject.key)) {
                selectedSubjects.push(subject);
            }
        }
        
        this.addLog(`下午有${selectedSubjects[0].name}课和${selectedSubjects[1].name}课`, "info");
        
        // 为每门课创建选项
        selectedSubjects.forEach((subject, index) => {
            const subjectNumber = index === 0 ? "第三" : "第四";
            this.addLog(`${subjectNumber}节：${subject.name}课`, "info");
            
            const actionDiv = document.createElement('div');
            actionDiv.className = 'action-group';
            actionDiv.innerHTML = `<h4>${subject.name}课：</h4>`;
            
            const buttonsDiv = document.createElement('div');
            buttonsDiv.className = 'action-buttons';
            
            const createButton = (text, icon, choice) => {
                const button = document.createElement('button');
                button.className = 'btn-secondary';
                button.innerHTML = `<i class="fas ${icon}"></i> ${text}`;
                button.addEventListener('click', () => {
                    this.classChoice(subject.key, choice);
                    // 移除这个课程组
                    actionDiv.remove();
                });
                buttonsDiv.appendChild(button);
            };
            
            createButton("放松", "fa-couch", "relax");
            createButton("认真", "fa-book-reader", "normal");
            createButton("非常认真", "fa-brain", "serious");
            createButton("玩耍", "fa-laugh", "play");
            
            actionDiv.appendChild(buttonsDiv);
            this.actionsElement.appendChild(actionDiv);
        });
        
        this.addActionButton("返回", "fas fa-arrow-left", () => this.showDailyActions());
    }
    
    runAfternoonExercise() {
        this.actionsElement.innerHTML = '';
        
        this.addLog("第五节与第六节之间有跑操", "info");
        
        this.addActionButton("认真跑操（体育成绩提升，精力大量消耗）", "fas fa-running", 
            () => this.exerciseChoice("run"));
        
        this.addActionButton("偷懒（体育成绩略降，精力可能恢复）", "fas fa-user-secret", 
            () => this.exerciseChoice("lazy"));
        
        this.addActionButton("返回", "fas fa-arrow-left", () => this.showDailyActions());
    }
    
    runEveningActivity() {
        this.actionsElement.innerHTML = '';
        
        this.addLog("放学后，你可以选择：", "info");
        
        this.addActionButton("补课（随机一门科目成绩提升）", "fas fa-user-graduate", 
            () => this.eveningChoice("study"));
        
        this.addActionButton("玩耍（精力略减，心态提升）", "fas fa-gamepad", 
            () => this.eveningChoice("play"));
        
        this.addActionButton("睡觉（精力大量恢复）", "fas fa-bed", 
            () => this.eveningChoice("sleep"));
        
        this.addActionButton("返回", "fas fa-arrow-left", () => this.showDailyActions());
    }
    
    eveningChoice(choice) {
        let message = "";
        
        if (choice === "study") {
            // 补课：随机一门科目略微增加
            const subjects = ["chinese", "math", "english", "physics", "chemistry", "morality"];
            const subject = subjects[Math.floor(Math.random() * subjects.length)];
            
            const subjectNames = {
                chinese: "语文",
                math: "数学",
                english: "英语",
                physics: "物理",
                chemistry: "化学",
                morality: "道法"
            };
            
            const increase = this[subject] * this.energy / 10000;
            this[subject] += increase;
            
            // 确保不超过满分
            const maxScores = {
                chinese: 120,
                math: 120,
                english: 120,
                physics: 100,
                chemistry: 100,
                morality: 100
            };
            
            if (this[subject] > maxScores[subject]) {
                this[subject] = maxScores[subject];
            }
            
            message = `你选择了补课，${subjectNames[subject]}成绩提升了${increase.toFixed(2)}点`;
            
        } else if (choice === "play") {
            // 玩耍：精力略微减少，心态略微增加
            this.adjustEnergy(-3);
            this.adjustMood(3);
            message = "你选择了玩耍，心情变好，但精力略有消耗";
            
        } else {
            // 睡觉：补充大量精力
            this.adjustEnergy(60);
            message = "你选择了睡觉，精力大幅恢复";
        }
        
        // 显示结果
        this.addLog(message, "info");
        
        // 检查心态对精力的影响
        if (this.mood < 30) {
            const energyLoss = this.energy * 0.1;
            this.adjustEnergy(-energyLoss);
            this.addLog(`⚠️ 心态过低，精力额外减少${energyLoss.toFixed(1)}点`, "warning");
        }
        
        // 显示结束一天的按钮
        this.showEndDayButton();
    }
    
    showEndDayButton() {
        this.actionsElement.innerHTML = '';
        this.addActionButton("结束这一天", "fas fa-calendar-check", () => this.endDay(), "primary");
    }
    
    endDay() {
        // 移动到下一天
        this.day++;
        this.dayOfWeek++;
        
        // 如果是一周结束
        if (this.dayOfWeek > 5) {
            this.dayOfWeek = 1;
            this.week++;
            this.day = 1;
            
            this.addLog(`第${this.week-1}周结束，开始第${this.week}周`, "info");
            
            // 检查游戏是否结束
            if (this.week > 14) {
                this.gameOver = true;
                this.showResult();
                return;
            }
        }
        
        // 更新显示并开始新的一天
        this.updateDisplay();
        this.startNewDay();
    }
    
    startExam() {
        this.examPanel.style.display = 'block';
        this.actionPanel.style.display = 'none';
        
        // 初始化考试成绩
        this.examScores = {};
        this.currentExamSubject = null;
        
        // 显示考试信息
        this.examInfo.innerHTML = `<p>第${this.week}周模拟考试（${this.getDayOfWeekName()}）</p>`;
        
        // 显示科目列表（初始为空）
        this.examSubjects.innerHTML = '<p>考试科目将依次显示...</p>';
        
        // 开始第一门考试
        this.startNextExamSubject();
    }
    
    startNextExamSubject() {
        const subjects = [
            { name: "语文", key: "chinese", max: 120 },
            { name: "数学", key: "math", max: 120 },
            { name: "英语", key: "english", max: 120 },
            { name: "物理", key: "physics", max: 100 },
            { name: "化学", key: "chemistry", max: 100 },
            { name: "道法", key: "morality", max: 100 }
        ];
        
        // 找到还未考试的科目
        const remainingSubjects = subjects.filter(subject => !this.examScores[subject.key]);
        
        if (remainingSubjects.length === 0) {
            // 所有科目考完，显示结果
            this.showExamResults();
            return;
        }
        
        // 开始下一门考试
        this.currentExamSubject = remainingSubjects[0];
        
        // 显示当前科目
        this.examInfo.innerHTML = `
            <p>第${this.week}周模拟考试 - ${this.currentExamSubject.name}</p>
            <p>当前精力: ${Math.floor(this.energy)}，心态: ${Math.floor(this.mood)}</p>
        `;
        
        // 显示考试选项
        this.examActions.innerHTML = '';
        
        const restButton = document.createElement('button');
        restButton.className = 'btn-success';
        restButton.innerHTML = '<i class="fas fa-coffee"></i> 休息（精力恢复）';
        restButton.addEventListener('click', () => this.examChoice("rest"));
        
        const reviewButton = document.createElement('button');
        reviewButton.className = 'btn-warning';
        reviewButton.innerHTML = '<i class="fas fa-book"></i> 复习（成绩提升，精力消耗）';
        reviewButton.addEventListener('click', () => this.examChoice("review"));
        
        this.examActions.appendChild(restButton);
        this.examActions.appendChild(reviewButton);
    }
    
    examChoice(choice) {
        if (choice === "rest") {
            // 休息：精力增加
            this.adjustEnergy(10);
            this.addLog(`考${this.currentExamSubject.name}前选择休息，精力恢复`, "info");
        } else {
            // 复习：成绩增加，精力略微减少
            const increase = this[this.currentExamSubject.key] * this.energy / 5000;
            this[this.currentExamSubject.key] += increase;
            
            // 确保不超过满分
            const maxScore = this.currentExamSubject.max;
            if (this[this.currentExamSubject.key] > maxScore) {
                this[this.currentExamSubject.key] = maxScore;
            }
            
            this.adjustEnergy(-6);
            
            this.addLog(`考${this.currentExamSubject.name}前选择复习，成绩提升${increase.toFixed(2)}点，精力消耗`, "info");
        }
        
        // 计算考试分数
        const examScore = this.calculateExamScore(this.currentExamSubject.key, this.currentExamSubject.max);
        this.examScores[this.currentExamSubject.key] = examScore;
        
        this.addLog(`${this.currentExamSubject.name}考试分数：${examScore}/${this.currentExamSubject.max}`, "info");
        
        // 开始下一门考试
        this.startNextExamSubject();
    }
    
    calculateExamScore(subject, maxScore) {
        // 计算公式：min(成绩*心态/100 + (精力-60)/10, 满分)
        let score = this[subject] * (this.mood / 100) + (this.energy - 60) / 10;
        
        if (score > maxScore) {
            score = maxScore;
        }
        
        // 向下取整
        return Math.floor(score);
    }
    
    showExamResults() {
        // 计算总分
        let totalScore = 0;
        const subjectNames = {
            chinese: "语文",
            math: "数学",
            english: "英语",
            physics: "物理",
            chemistry: "化学",
            morality: "道法"
        };
        
        // 显示各科成绩
        this.examSubjects.innerHTML = '';
        
        for (const [key, score] of Object.entries(this.examScores)) {
            const maxScore = key === "chinese" || key === "math" || key === "english" ? 120 : 100;
            totalScore += score;
            
            const subjectDiv = document.createElement('div');
            subjectDiv.className = 'exam-subject';
            subjectDiv.innerHTML = `
                <h4>${subjectNames[key]}</h4>
                <div class="exam-score">${score}/${maxScore}</div>
            `;
            this.examSubjects.appendChild(subjectDiv);
        }
        
        // 显示总分
        const totalDiv = document.createElement('div');
        totalDiv.className = 'exam-total';
        totalDiv.innerHTML = `<h3>总分: ${totalScore}/660</h3>`;
        this.examSubjects.appendChild(totalDiv);
        
        // 与上一次比较
        let moodChange = 0;
        let message = "";
        
        if (this.lastExamTotal !== undefined) {
            const difference = totalScore - this.lastExamTotal;
            
            if (difference > 0) {
                moodChange = 10;
                message = `比上次进步了${difference}分！心态+10`;
            } else {
                moodChange = -10 + Math.floor(difference / 10);
                if (moodChange < -20) moodChange = -20;
                message = `比上次退步了${Math.abs(difference)}分！心态${moodChange}`;
            }
        } else {
            message = "这是第一次模拟考试";
        }
        
        // 更新心态
        this.adjustMood(moodChange);
        
        // 保存本次成绩
        this.lastExamTotal = totalScore;
        
        // 显示比较结果
        this.examInfo.innerHTML += `<p>${message}</p>`;
        
        // 显示继续按钮
        this.examActions.innerHTML = '';
        const continueButton = document.createElement('button');
        continueButton.className = 'btn-primary';
        continueButton.innerHTML = '<i class="fas fa-forward"></i> 继续';
        continueButton.addEventListener('click', () => {
            this.examPanel.style.display = 'none';
            this.actionPanel.style.display = 'block';
            this.isExamWeek = false;
            this.endDay();
        });
        
        this.examActions.appendChild(continueButton);
    }
    
    startPeExam() {
        this.peExamPanel.style.display = 'block';
        this.actionPanel.style.display = 'none';
        
        // 计算体育成绩
        const rawScore = Math.min(this.fitness * (this.mood / 100) + (this.energy - 60) / 10, 100);
        
        // 转换为等级
        let grade, finalScore;
        if (rawScore >= 89.5) {
            grade = "A";
            finalScore = 60;
        } else if (rawScore >= 75) {
            grade = "B";
            finalScore = 56;
        } else if (rawScore >= 60) {
            grade = "C";
            finalScore = 52;
        } else {
            grade = "D";
            finalScore = 48;
        }
        
        this.peGrade = grade;
        this.peFinalScore = finalScore;
        
        // 显示信息
        this.peInfo.innerHTML = `
            <p>第4周 - 体育中考</p>
            <p>身体素质: ${Math.floor(this.fitness)}，心态: ${Math.floor(this.mood)}，精力: ${Math.floor(this.energy)}</p>
            <p>原始体育成绩: ${rawScore.toFixed(1)}/100</p>
        `;
        
        // 显示结果
        this.peResult.innerHTML = `
            <h3 class="grade-${grade}">等级: ${grade}</h3>
            <p>最终体育中考分数: ${finalScore}/60</p>
        `;
        
        this.addLog(`体育中考完成！等级: ${grade}，分数: ${finalScore}/60`, "info");
    }
    
    continueAfterPeExam() {
        this.peExamPanel.style.display = 'none';
        this.actionPanel.style.display = 'block';
        this.isPeExamWeek = false;
        this.endDay();
    }
    
    startFinalExam() {
        this.examPanel.style.display = 'block';
        this.actionPanel.style.display = 'none';
        
        // 中考：连续考6门
        this.examScores = {};
        this.currentExamSubject = null;
        
        // 显示考试信息
        this.examInfo.innerHTML = `<p>中考 - 人生的重要时刻！</p>`;
        this.examSubjects.innerHTML = '<p>中考科目将依次进行...</p>';
        
        // 开始中考
        this.startNextFinalExamSubject();
    }
    
    startNextFinalExamSubject() {
        const subjects = [
            { name: "语文", key: "chinese", max: 120 },
            { name: "数学", key: "math", max: 120 },
            { name: "英语", key: "english", max: 120 },
            { name: "物理", key: "physics", max: 100 },
            { name: "化学", key: "chemistry", max: 100 },
            { name: "道法", key: "morality", max: 100 }
        ];
        
        // 找到还未考试的科目
        const remainingSubjects = subjects.filter(subject => !this.examScores[subject.key]);
        
        if (remainingSubjects.length === 0) {
            // 所有科目考完，显示最终结果
            this.showFinalResults();
            return;
        }
        
        // 开始下一门考试
        this.currentExamSubject = remainingSubjects[0];
        
        // 显示当前科目
        this.examInfo.innerHTML = `
            <p>中考 - ${this.currentExamSubject.name}</p>
            <p>当前精力: ${Math.floor(this.energy)}，心态: ${Math.floor(this.mood)}</p>
            <p>这是最后一场考试，加油！</p>
        `;
        
        // 中考没有休息/复习选项，直接考试
        const examScore = this.calculateExamScore(this.currentExamSubject.key, this.currentExamSubject.max);
        this.examScores[this.currentExamSubject.key] = examScore;
        
        this.addLog(`${this.currentExamSubject.name}中考分数：${examScore}/${this.currentExamSubject.max}`, "info");
        
        // 短暂延迟后开始下一门
        setTimeout(() => {
            this.startNextFinalExamSubject();
        }, 1000);
    }
    
    showFinalResults() {
        // 计算总分（不含体育）
        let totalScore = 0;
        const subjectNames = {
            chinese: "语文",
            math: "数学",
            english: "英语",
            physics: "物理",
            chemistry: "化学",
            morality: "道法"
        };
        
        // 显示各科成绩
        this.examSubjects.innerHTML = '';
        
        for (const [key, score] of Object.entries(this.examScores)) {
            const maxScore = key === "chinese" || key === "math" || key === "english" ? 120 : 100;
            totalScore += score;
            
            const subjectDiv = document.createElement('div');
            subjectDiv.className = 'exam-subject';
            subjectDiv.innerHTML = `
                <h4>${subjectNames[key]}</h4>
                <div class="exam-score">${score}/${maxScore}</div>
            `;
            this.examSubjects.appendChild(subjectDiv);
        }
        
        // 加上体育成绩
        totalScore += this.peFinalScore;
        
        // 显示总分
        const totalDiv = document.createElement('div');
        totalDiv.className = 'exam-total';
        totalDiv.innerHTML = `<h3>中考总分: ${totalScore}/720 (含体育${this.peFinalScore}分)</h3>`;
        this.examSubjects.appendChild(totalDiv);
        
        // 显示结果信息
        this.examInfo.innerHTML += `<p>中考结束！你的总分是: ${totalScore}/720</p>`;
        
        // 显示继续按钮查看最终结果
        this.examActions.innerHTML = '';
        const continueButton = document.createElement('button');
        continueButton.className = 'btn-primary';
        continueButton.innerHTML = '<i class="fas fa-trophy"></i> 查看最终结果';
        continueButton.addEventListener('click', () => {
            this.examPanel.style.display = 'none';
            this.showResult();
        });
        
        this.examActions.appendChild(continueButton);
    }
    
    showResult() {
        this.actionPanel.style.display = 'none';
        this.resultPanel.style.display = 'block';
        
        // 计算最终总分
        let totalScore = 0;
        const subjectNames = {
            chinese: "语文",
            math: "数学",
            english: "英语",
            physics: "物理",
            chemistry: "化学",
            morality: "道法"
        };
        
        // 计算各科中考分数
        const finalScores = {};
        
        for (const [key, name] of Object.entries(subjectNames)) {
            const maxScore = key === "chinese" || key === "math" || key === "english" ? 120 : 100;
            const score = this.calculateExamScore(key, maxScore);
            finalScores[key] = score;
            totalScore += score;
        }
        
        // 加上体育成绩
        totalScore += this.peFinalScore;
        
        // 显示各科成绩
        this.finalScoresElement.innerHTML = '';
        
        for (const [key, score] of Object.entries(finalScores)) {
            const maxScore = key === "chinese" || key === "math" || key === "english" ? 120 : 100;
            
            const subjectDiv = document.createElement('div');
            subjectDiv.className = 'final-subject';
            subjectDiv.innerHTML = `
                <h4>${subjectNames[key]}</h4>
                <div class="exam-score">${score}/${maxScore}</div>
            `;
            this.finalScoresElement.appendChild(subjectDiv);
        }
        
        // 显示体育成绩
        const peDiv = document.createElement('div');
        peDiv.className = 'final-subject';
        peDiv.innerHTML = `
            <h4>体育</h4>
            <div class="exam-score">${this.peFinalScore}/60</div>
            <div>等级: ${this.peGrade}</div>
        `;
        this.finalScoresElement.appendChild(peDiv);
        
        // 显示总分
        const totalDiv = document.createElement('div');
        totalDiv.className = 'final-subject';
        totalDiv.innerHTML = `
            <h4>总分</h4>
            <div class="exam-score">${totalScore}/720</div>
        `;
        this.finalScoresElement.appendChild(totalDiv);
        
        // 显示结果消息
        if (totalScore >= 620) {
            this.victory = true;
            this.resultMessageElement.className = 'result-message success';
            this.resultMessageElement.innerHTML = `
                <h3><i class="fas fa-trophy"></i> 恭喜你！</h3>
                <p>总分${totalScore}分，成功进入一中！</p>
                <p>希望你在未来的高中生活中也能取得优异成绩！</p>
                <p>${this.playerName}，你做到了！</p>
            `;
        } else {
            this.resultMessageElement.className = 'result-message failure';
            this.resultMessageElement.innerHTML = `
                <h3><i class="fas fa-redo"></i> 重开</h3>
                <p>总分${totalScore}分，未能达到620分的录取线。</p>
                <p>中考只是人生的一个阶段，不要气馁！</p>
                <p>${this.playerName}，下次加油！</p>
            `;
        }
        
        this.gameOver = true;
    }
    
    restartGame() {
        // 重置游戏状态
        this.week = 1;
        this.day = 1;
        this.dayOfWeek = 1;
        this.gameOver = false;
        this.victory = false;
        this.isExamWeek = false;
        this.isPeExamWeek = false;
        this.isFinalExam = false;
        this.currentExamSubject = null;
        this.examScores = {};
        this.lastExamTotal = undefined;
        this.eventLog = [];
        
        // 重置属性
        this.initializeStats();
        
        // 隐藏结果面板，显示开始界面
        this.resultPanel.style.display = 'none';
        this.startScreen.classList.add('active');
        this.gameScreen.classList.remove('active');
        
        // 清空姓名输入
        this.playerNameInput.value = '';
        this.playerNameInput.focus();
        
        // 隐藏特殊天赋指示器
        this.specialTalentIndicator.style.display = 'none';
    }
    
    adjustEnergy(amount) {
        this.energy += amount;
        
        if (this.energy > 100) {
            this.energy = 100;
        } else if (this.energy < 0) {
            this.energy = 0;
            this.addLog("⚠️ 警告：精力为0！请及时休息，否则可能会猝死！", "warning");
        }
    }
    
    adjustMood(amount) {
        this.mood += amount;
        
        if (this.mood > 100) {
            this.mood = 100;
        } else if (this.mood < 0) {
            this.mood = 0;
        }
    }
    
    randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    toggleNightMode() {
        document.body.classList.toggle('night-mode');
        
        const icon = this.modeToggle.querySelector('i');
        if (document.body.classList.contains('night-mode')) {
            icon.className = 'fas fa-sun';
            this.modeToggle.innerHTML = '<i class="fas fa-sun"></i> 白天模式';
        } else {
            icon.className = 'fas fa-moon';
            this.modeToggle.innerHTML = '<i class="fas fa-moon"></i> 夜间模式';
        }
    }
}

// 初始化游戏
document.addEventListener('DOMContentLoaded', () => {
    window.game = new ExamGame();
});