const elementNotes = {
  木: "木气偏盛，适合学习、整理思路，也适合给计划留出一点生长空间。",
  火: "火气刚刚好，适合表达想法，但不需要急着证明自己。",
  土: "土气偏弱，今天需要一点秩序感。先从桌面或待办清单开始。",
  金: "金气清亮，适合做取舍、复盘和信息归档。",
  水: "水气柔和，适合独处、倾听，让情绪慢慢沉下来。"
};

const elementTasks = {
  木: ["写下最想生长的一个方向。", "找一份资料或一个人，补齐信息。", "给计划留一个不被打扰的 25 分钟。"],
  火: ["先说出真正想表达的一句话。", "把情绪和事实分开写。", "选择一个温和但明确的沟通时机。"],
  土: ["整理桌面上 10 件以内的小物。", "列出今天必须完成的 3 件事。", "先吃一顿稳定、温热的饭。"],
  金: ["删掉一个不必要的待办。", "把文件或聊天记录归档。", "做一个小决定，并写下理由。"],
  水: ["闭眼呼吸 12 次。", "给自己 15 分钟不回复消息。", "睡前写下今天被照顾到的瞬间。"]
};

const fortunes = [
  "缓行之日，先抱抱自己，再求外。",
  "答案不急着出现，先把心里的小毛线球理顺。",
  "今天只完成一件小事也很好，它会成为你往前走的证据。",
  "不必马上变勇敢，先把下一步变小一点。"
];

const featureDetails = {
  style: {
    title: "今日纳气穿搭 · 柔软稳定版",
    intro: "选择一件低饱和浅色上衣，搭配奶油白或浅灰下装。随身带一个粉紫或薄荷色小物，让视觉先帮情绪降噪。",
    scene: "见人、沟通、学习、面试准备。避免太强对比，让自己看起来更安定。",
    steps: ["先选最舒服的一件浅色衣物。", "加一个小面积暖粉或薄荷配饰。", "出门前对镜子说：今天慢一点也可以。"]
  },
  space: {
    title: "微风水调整 · 5 分钟轻空间",
    intro: "不做复杂摆阵，只做能马上看见变化的小调整。让桌面、床头和入口处先变轻。",
    scene: "适合焦虑、拖延、心里堵住的时候。空间先松一点，人也会跟着松一点。",
    steps: ["丢掉或收起眼前最碍眼的一样东西。", "把水杯、纸巾、常用物放到顺手处。", "打开窗或灯 1 分钟，给房间换一口气。"]
  },
  breath: {
    title: "五行调息 · 糖果呼吸",
    intro: "把五行变成五颗软糖：木生长、火表达、土稳定、金清明、水柔韧。今天只选一颗就够。",
    scene: "适合睡前、出门前、沟通前。它不是医疗建议，只是温柔的生活提醒。",
    steps: ["吸气 4 拍，想象一颗小糖慢慢发光。", "停 2 拍，确认身体还在这里。", "呼气 6 拍，把紧绷交还给空气。"]
  },
  list: {
    title: "时运清单 · 三张贴纸待办",
    intro: "把大问题拆成计划、沟通、复盘三张贴纸。完成一张，就给自己盖一个小爪印。",
    scene: "适合需要推进但不想逼迫自己的日子。你只需要看到下一步，不需要一次解决全部。",
    steps: ["计划贴纸：写下今天最小可完成动作。", "沟通贴纸：发出一条不讨好也不攻击的信息。", "复盘贴纸：晚上记录一个已经做到的证据。"]
  }
};

const animals = ["🐼", "🐱", "🐶", "🐰", "🦊", "🐨", "🐻‍❄️", "🦉"];
const plants = ["🌵", "🌸", "🌻", "🍀", "🪴", "🌿", "🌳", "🪷"];

let selectedElement = "木";
let selectedScope = "仅亲密好友";
let selectedAvatarMode = "default";
let selectedAvatar = "default";
let toastTimer;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function burstParticles(x, y, color = "#f7b8ca", count = 8) {
  for (let index = 0; index < count; index += 1) {
    const particle = document.createElement("span");
    const angle = (Math.PI * 2 * index) / count;
    const distance = 34 + Math.random() * 34;
    particle.className = "particle";
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.setProperty("--particle-color", color);
    particle.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--dy", `${Math.sin(angle) * distance}px`);
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 900);
  }
}

function dropLeaves() {
  const leaves = ["🍂", "🍃", "✨", "🌿", "🍀", "🌸", "💮"];
  for (let index = 0; index < 7; index += 1) {
    const leaf = document.createElement("span");
    leaf.className = "leaf";
    leaf.textContent = leaves[Math.floor(Math.random() * leaves.length)];
    leaf.style.left = `${8 + Math.random() * 84}vw`;
    leaf.style.top = "-28px";
    leaf.style.setProperty("--fall-time", `${2.8 + Math.random() * 1.8}s`);
    document.body.appendChild(leaf);
    setTimeout(() => leaf.remove(), 5200);
  }
}

function createTaskCards(tasks) {
  const classes = ["peach-card", "lavender-card", "mint-card"];
  const icons = ["paw-icon", "star-icon", "moon-icon"];
  return tasks.map((task, index) => `
    <article class="small-card ${classes[index]}">
      <span class="tiny-icon ${icons[index]}"></span>
      <h3>贴纸任务 ${index + 1}</h3>
      <p>${task}</p>
    </article>
  `).join("");
}

function renderFeatureDetail(key) {
  const detail = featureDetails[key];
  const panel = $("#featureDetail");
  if (!detail || !panel) return;
  panel.innerHTML = `
    <div>
      <span class="sticker-label">已展开</span>
      <h3>${detail.title}</h3>
      <p>${detail.intro}</p>
    </div>
    <div class="detail-grid">
      <section>
        <h4>适合场景</h4>
        <p>${detail.scene}</p>
      </section>
      <section>
        <h4>三步完成</h4>
        <ol>${detail.steps.map((step) => `<li>${step}</li>`).join("")}</ol>
      </section>
    </div>
  `;
}

function makeHealingReply(question) {
  const q = question.trim();
  const lower = q.toLowerCase();
  let theme = {
    title: "先别急，我们把它拆小一点",
    image: "这像是一团还没有理顺的毛线，不代表你做不好，只代表它需要被温柔地分层。",
    reality: ["先确认这件事里哪些是事实，哪些是担心。", "把今天必须处理的部分圈出来，其余先放到明天。", "你不需要马上给出完美答案。"],
    steps: ["写下一句最真实的感受。", "列出一个你已经拥有的资源。", "做一个 10 分钟内可以完成的小动作。"]
  };

  if (/离职|工作|上班|领导|同事|职业|简历|面试/.test(q)) {
    theme = {
      title: "工作问题先稳住地面，再看远方",
      image: "你像站在一扇半开的门前，风已经吹进来了，但脚下仍需要一块稳稳的垫子。",
      reality: ["想离开的原因，是疲惫、人际、成长停滞，还是价值不匹配？", "先看存款、机会和身体状态，不用用情绪当天做终局决定。", "真正的勇敢不是立刻跳走，而是开始收集能支撑你的信息。"],
      steps: ["今天写下 3 个最想改变的工作处境。", "本周更新简历或作品，不急着投递。", "找 1 位可信的人聊聊行业真实情况。"]
    };
  } else if (/感情|恋爱|分手|喜欢|伴侣|婚|他|她|关系/.test(q)) {
    theme = {
      title: "关系里的不安，先回到自己的心",
      image: "这段关系像一杯被搅动的茶，先等情绪沉一点，你会更看清杯底的答案。",
      reality: ["你需要的是回应、边界、安全感，还是一个明确承诺？", "不要只观察对方有没有变，也听听自己是否一直在委屈。", "爱不是猜谜，温柔表达比反复试探更保护你。"],
      steps: ["写下你最想被理解的一句话。", "把事实和想象分开列两栏。", "选择一个平静时间，用“我感到”开头表达。"]
    };
  } else if (/焦虑|难过|抑郁|失眠|害怕|崩溃|压力|累|烦/.test(q)) {
    theme = {
      title: "先照顾情绪，不急着解决人生",
      image: "你现在像一盏电量偏低的小灯，不是坏掉了，只是需要慢慢充电。",
      reality: ["此刻最重要的是降低负荷，而不是逼自己立刻振作。", "如果情绪已经影响睡眠、饮食或安全，请优先联系可信的人或专业支持。", "你可以把今天缩小到只完成一件必要小事。"],
      steps: ["喝一杯温水，把肩膀放低。", "把让你最焦虑的句子写出来，后面加上“我正在学习处理它”。", "今晚提前 20 分钟远离屏幕。"]
    };
  } else if (/钱|收入|财|消费|债|房|存款|投资/.test(q)) {
    theme = {
      title: "金钱议题需要清明，不需要羞 shame",
      image: "钱像一条需要看清流向的小河，先画出河道，水才不会在心里乱撞。",
      reality: ["先看真实数字，不用先评价自己。", "把必要支出、可延后支出和情绪性支出分开。", "重大投资或借贷决定，留到情绪稳定后再确认。"],
      steps: ["记录今天所有支出，不做批判。", "设一个 24 小时延迟消费清单。", "给本周定一个能做到的小额储蓄目标。"]
    };
  } else if (/学习|考试|论文|目标|拖延|计划|项目/.test(q)) {
    theme = {
      title: "学习和目标，可以从一小格开始",
      image: "这不是一座必须马上翻过去的山，而是一串可以一格一格点亮的台阶。",
      reality: ["拖延常常不是懒，而是任务太大、反馈太远。", "先降低启动难度，比责备自己更有效。", "今天只要把系统重新启动，就已经在变好。"],
      steps: ["把任务拆成 15 分钟版本。", "打开资料，只读第一段或第一页。", "完成后给自己做一个小标记。"]
    };
  } else if (/健康|身体|病|疼|胖|减肥|饮食|运动/.test(q)) {
    theme = {
      title: "身体不是敌人，是正在发信号的朋友",
      image: "身体像一只轻轻拉你袖口的小玄团，提醒你先慢下来听一听。",
      reality: ["生活建议不能替代医生诊断，明显不适请及时就医。", "不要用极端计划惩罚身体，稳定比猛烈更长久。", "先从睡眠、饮水、规律进食这些底层照顾开始。"],
      steps: ["今天多喝一杯水。", "饭后走 8 到 10 分钟。", "睡前记录一个身体已经很努力的地方。"]
    };
  }

  return `
    <div class="answer-title">
      <div class="mini-mascot answer-pet"></div>
      <div>
        <span class="mini-label">小玄团回复</span>
        <h3>${theme.title}</h3>
      </div>
    </div>
    <h4>当下之象</h4>
    <p>${theme.image}</p>
    <h4>现实拆解</h4>
    <ul>${theme.reality.map((item) => `<li>${item}</li>`).join("")}</ul>
    <h4>三步行动</h4>
    <ul>${theme.steps.map((item) => `<li>${item}</li>`).join("")}</ul>
    <p class="soft-note">你问的是：“${q.replace(/[<>&]/g, "")}”。今天先不用把整段路看完，小玄团陪你把下一步照亮。</p>
    <div class="anonymous-help">
      <p>是否需要朋友的能量支持？生成一段匿名求助，让同频的人看见。</p>
      <button class="pill-button soft-button sparkle-button" type="button" id="anonymousHelpInline">✧ 生成匿名求助</button>
      <button class="text-button" type="button">不用了</button>
    </div>
  `;
}

function addDialogMessage(className, text) {
  const thread = $("#dialogThread");
  if (!thread) return;
  const bubble = document.createElement("p");
  bubble.className = className;
  bubble.textContent = text;
  thread.appendChild(bubble);
  thread.scrollTop = thread.scrollHeight;
}

function dialogReplyText(question) {
  const plain = makeHealingReply(question).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  const match = plain.match(/当下之象 (.*?) 现实拆解/);
  const image = match ? match[1] : "我先接住这个问题，再陪你把它拆成能行动的小块。";
  return `${image} 现在先做一件很小的事：写下“我最在意的是什么”，再给自己三次慢呼吸。你不是一个人在面对它。`;
}

function openAskDialog() {
  const dialog = $("#askDialog");
  dialog?.classList.add("open");
  dialog?.setAttribute("aria-hidden", "false");
  $("#dialogQuestion")?.focus();
}

function closeAskDialog() {
  const dialog = $("#askDialog");
  dialog?.classList.remove("open");
  dialog?.setAttribute("aria-hidden", "true");
}

function publishEnergyCard(text, scope, isAnonymous = false) {
  const feed = $("#energyFeed");
  if (!feed) return;
  const card = document.createElement("article");
  card.className = "energy-card calm";
  card.dataset.name = isAnonymous ? "匿名小星球" : "我的能量";
  card.innerHTML = `
    <div class="energy-card-top">
      <span class="energy-avatar gold">${isAnonymous ? "匿" : "☯"}</span>
      <div>
        <strong>${isAnonymous ? "匿名小星球" : "我的能量"}</strong>
        <small>刚刚 · ${scope}</small>
      </div>
      <span class="energy-status">能量平和</span>
    </div>
    <p>${text}</p>
    <div class="energy-actions">
      <button type="button" data-action="light">✧ 点亮</button>
      <button type="button" data-action="reply">◌ 回应</button>
      <button type="button" data-action="send">➤ 传递</button>
      <button type="button" data-action="boost">♨ 鼓励</button>
    </div>
  `;
  feed.prepend(card);
  card.scrollIntoView({ behavior: "smooth", block: "center" });
}

function openSheet(title, content) {
  const sheet = $("#energySheet");
  $("#sheetTitle").textContent = title;
  $("#sheetContent").innerHTML = content;
  sheet?.classList.add("open");
  sheet?.setAttribute("aria-hidden", "false");
}

function closeSheet() {
  const sheet = $("#energySheet");
  sheet?.classList.remove("open");
  sheet?.setAttribute("aria-hidden", "true");
}

function handleEnergyAction(button, event) {
  const card = button.closest(".energy-card");
  const name = card?.dataset.name || "朋友";
  const action = button.dataset.action;
  const rect = button.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  if (action === "light") {
    button.classList.add("social-action--lit");
    const count = Number(button.dataset.count || 0) + 1;
    button.dataset.count = String(count);
    button.textContent = `✧ ${count}人点亮`;
    burstParticles(x, y, "#e8a5b0", 6);
    showToast(`你点亮了 ${name} 的能量 ✧`);
    return;
  }

  if (action === "reply") {
    openSheet(`回应 ${name}`, `
      <div class="sheet-options" data-sheet-name="${name}">
        <button type="button" data-reply="同频了">同频了</button>
        <button type="button" data-reply="给你传递一点木气">给你传递一点木气</button>
        <button type="button" data-reply="今天会好的">今天会好的</button>
        <button type="button" data-reply="感受到你的能量">感受到你的能量</button>
      </div>
      <input class="sheet-input" id="customReply" maxlength="20" placeholder="写下你的回应（最多20字）" />
      <button class="pill-button primary-button full-button" type="button" id="sendCustomReply">发送回应</button>
    `);
    return;
  }

  if (action === "send") {
    openSheet(`传递能量给 ${name}`, `
      <p class="element-note">选择你想传递的五行能量。</p>
      <div class="sheet-options" data-sheet-name="${name}">
        <button class="energy-choice" style="border-left:3px solid #7FB069" type="button" data-send="木" data-color="#7FB069">🌳 木气 · 生长与希望</button>
        <button class="energy-choice" style="border-left:3px solid #E8A87C" type="button" data-send="火" data-color="#E8A87C">🔥 火气 · 热情与勇气</button>
        <button class="energy-choice" style="border-left:3px solid #D4C5A9" type="button" data-send="土" data-color="#D4C5A9">⛰ 土气 · 稳定与滋养</button>
        <button class="energy-choice" style="border-left:3px solid #E8DCC8" type="button" data-send="金" data-color="#E8DCC8">⚜ 金气 · 清明与决断</button>
        <button class="energy-choice" style="border-left:3px solid #A0C4D4" type="button" data-send="水" data-color="#A0C4D4">💧 水气 · 智慧与柔韧</button>
      </div>
    `);
    return;
  }

  if (action === "boost") {
    card?.classList.remove("is-boosted");
    card?.offsetHeight;
    card?.classList.add("is-boosted");
    burstParticles(x, y, "#f4a261", 12);
    dropLeaves();
    showToast(`鼓励已送达 ${name} ♨`);
  }

  event?.preventDefault();
}

function renderAvatarPicker() {
  const picker = $("#avatarPicker");
  const preview = $("#avatarPreview");
  if (!picker || !preview) return;

  if (selectedAvatarMode === "default") {
    picker.hidden = true;
    selectedAvatar = "default";
    preview.innerHTML = `
      <svg class="robot-preview" viewBox="0 0 48 54" role="img" aria-label="小玄团机器人">
        <rect x="8" y="24" width="28" height="20" rx="8" fill="#A8D8EA" stroke="#794f27" stroke-width="1.6"/>
        <rect x="6" y="23" width="32" height="7" rx="4" fill="#A8D8EA" stroke="#794f27" stroke-width="1.2"/>
        <path d="M28 24 L30 35 L33 35" fill="none" stroke="#A8D8EA" stroke-width="5" stroke-linecap="round"/>
        <path d="M28 24 L30 35 L33 35" fill="none" stroke="#794f27" stroke-width="1.2" stroke-linecap="round"/>
        <rect x="5" y="4" width="34" height="22" rx="9" fill="#A8D8EA" stroke="#794f27" stroke-width="1.8"/>
        <rect x="21" y="-2" width="4" height="9" rx="2" fill="#FDD9A4" stroke="#794f27" stroke-width="1.2"/>
        <circle cx="23" cy="-2" r="2.5" fill="#FDD9A4" stroke="#794f27" stroke-width="1.2"/>
        <path d="M11 18 Q15 13 19 18" fill="none" stroke="#794f27" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M23 18 Q27 13 31 18" fill="none" stroke="#794f27" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M16 28 Q21 31 26 28" fill="none" stroke="#794f27" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="9" cy="22" r="3.5" fill="#F7CAC9" opacity="0.5"/>
        <circle cx="35" cy="22" r="3.5" fill="#F7CAC9" opacity="0.5"/>
        <rect x="10" y="41" width="9" height="8" rx="4" fill="#8ec8dc" stroke="#794f27" stroke-width="1.4"/>
        <rect x="25" y="41" width="9" height="8" rx="4" fill="#8ec8dc" stroke="#794f27" stroke-width="1.4"/>
        <rect x="10" y="46" width="9" height="4" rx="3" fill="#FDD9A4" stroke="#794f27" stroke-width="1"/>
        <rect x="25" y="46" width="9" height="4" rx="3" fill="#FDD9A4" stroke="#794f27" stroke-width="1"/>
      </svg>
    `;
    return;
  }

  const items = selectedAvatarMode === "animal" ? animals : plants;
  if (!selectedAvatar.startsWith(`${selectedAvatarMode}:`)) {
    selectedAvatar = `${selectedAvatarMode}:${items[0]}`;
  }
  const current = selectedAvatar.split(":")[1];
  preview.innerHTML = `<span class="avatar-emoji">${current}</span>`;
  picker.hidden = false;
  picker.innerHTML = items.map((item) => `
    <button class="avatar-pick ${item === current ? "selected" : ""}" type="button" data-avatar="${item}">${item}</button>
  `).join("");
}

$$(".element-ball").forEach((button) => {
  button.addEventListener("click", () => {
    $$(".element-ball").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    selectedElement = button.dataset.element || "木";
    const note = $("#elementNote");
    if (note) note.textContent = elementNotes[selectedElement] || elementNotes["木"];
    const preview = $("#sharePreview");
    if (preview) preview.textContent = `今日能量指数 78，${selectedElement}气偏盛。宜学习沟通，忌冲动。缓行之日，先修内，再求外。`;
  });
});

$("#taskButton")?.addEventListener("click", () => {
  const taskStack = $("#taskStack");
  if (!taskStack) return;
  taskStack.innerHTML = createTaskCards(elementTasks[selectedElement] || elementTasks["木"]);
  showToast("三步行动已生成 ✦");
});

$("#shareSwitch")?.addEventListener("change", (event) => {
  const options = $("#shareOptions");
  if (options) options.hidden = !event.target.checked;
});

$$(".visibility-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const row = chip.closest(".visibility-row");
    $$(".visibility-chip", row).forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    if (chip.dataset.scope) selectedScope = chip.dataset.scope;
  });
});

$("#publishEnergy")?.addEventListener("click", () => {
  const text = $("#sharePreview")?.textContent || "今日能量平和，先照顾自己，再慢慢前进。";
  publishEnergyCard(text, selectedScope);
  showToast(`已发布到能量广场 · ${selectedScope} ✧`);
});

$$(".feature-card-button").forEach((card) => {
  const activate = () => {
    $$(".feature-card-button").forEach((item) => item.classList.remove("active"));
    card.classList.add("active");
    renderFeatureDetail(card.dataset.feature);
  };
  card.addEventListener("click", activate);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activate();
    }
  });
});

$("#askButton")?.addEventListener("click", () => {
  const input = $("#questionInput");
  const answerCard = $("#answerCard");
  const value = input?.value.trim();
  if (!value || !answerCard) return;
  answerCard.innerHTML = makeHealingReply(value);
  answerCard.style.animation = "none";
  answerCard.offsetHeight;
  answerCard.style.animation = "";
  showToast("小玄团已生成温柔建议 ✧");
});

$("#openAskDialog")?.addEventListener("click", openAskDialog);
$("#closeAskDialog")?.addEventListener("click", closeAskDialog);
$("#askDialog")?.addEventListener("click", (event) => {
  if (event.target.id === "askDialog") closeAskDialog();
});

$("#dialogAskButton")?.addEventListener("click", () => {
  const input = $("#dialogQuestion");
  const value = input?.value.trim();
  if (!value) return;
  addDialogMessage("user-bubble", value);
  addDialogMessage("pet-bubble", dialogReplyText(value));
  input.value = "";
});

$("#dialogQuestion")?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    $("#dialogAskButton")?.click();
  }
});

document.addEventListener("click", (event) => {
  const anonymousButton = event.target.closest("#anonymousHelp, #anonymousHelpInline");
  if (anonymousButton) {
    const pool = [
      "今日困惑：面临选择，需要一点方向感。不求答案，只求共鸣。",
      "今天能量有些低，不确定下一步该怎么走。如果你看到了，给我一点温暖就好。",
      "有时候迷茫也是一种力量。在这条路上，希望有人能感受到我的频率。"
    ];
    const text = pool[Math.floor(Math.random() * pool.length)];
    publishEnergyCard(text, "匿名可见", true);
    showToast("匿名求助已发布 ✧");
  }

  const actionButton = event.target.closest(".energy-actions button");
  if (actionButton) handleEnergyAction(actionButton, event);

  const replyButton = event.target.closest("[data-reply]");
  if (replyButton) {
    const name = replyButton.closest(".sheet-options")?.dataset.sheetName || "朋友";
    showToast(`已回应 ${name} · "${replyButton.dataset.reply}"`);
    burstParticles(window.innerWidth / 2, window.innerHeight - 120, "#e8a5b0", 8);
    closeSheet();
  }

  const customReply = event.target.closest("#sendCustomReply");
  if (customReply) {
    const input = $("#customReply");
    const name = $(".sheet-options")?.dataset.sheetName || "朋友";
    const text = input?.value.trim() || "感受到你的能量";
    showToast(`已回应 ${name} · "${text}"`);
    closeSheet();
  }

  const sendButton = event.target.closest("[data-send]");
  if (sendButton) {
    const name = sendButton.closest(".sheet-options")?.dataset.sheetName || "朋友";
    const element = sendButton.dataset.send;
    const color = sendButton.dataset.color || "#f6d98b";
    burstParticles(window.innerWidth / 2, window.innerHeight / 2, color, 12);
    showToast(`${element}气已传递给 ${name} ➤`);
    closeSheet();
  }
});

$("#closeSheet")?.addEventListener("click", closeSheet);
$("#energySheet")?.addEventListener("click", (event) => {
  if (event.target.id === "energySheet") closeSheet();
});

$$(".avatar-mode").forEach((button) => {
  button.addEventListener("click", () => {
    $$(".avatar-mode").forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    selectedAvatarMode = button.dataset.avatarMode || "default";
    renderAvatarPicker();
  });
});

$("#avatarPicker")?.addEventListener("click", (event) => {
  const button = event.target.closest(".avatar-pick");
  if (!button) return;
  selectedAvatar = `${selectedAvatarMode}:${button.dataset.avatar}`;
  renderAvatarPicker();
});

$("#saveAvatar")?.addEventListener("click", () => {
  const nickname = $("#nicknameInput")?.value.trim() || "朋友";
  localStorage.setItem("dl_nickname", nickname);
  localStorage.setItem("dl_avatar", selectedAvatar);
  const note = $("#avatarSaveNote");
  if (note) note.textContent = `已保存 ✨ ${nickname} 的形象会陪你继续前进`;
  showToast("数字形象已保存 ✨");
});

$("#skipAvatar")?.addEventListener("click", () => {
  showToast("已跳过，之后也可以回来创建 ✧");
});

const savedNickname = localStorage.getItem("dl_nickname");
if (savedNickname && $("#nicknameInput")) $("#nicknameInput").value = savedNickname;
renderAvatarPicker();

$$(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const view = tab.dataset.view;
    $$(".tab").forEach((item) => item.classList.remove("active"));
    $$(".mini-view").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    $(`#view-${view}`)?.classList.add("active");
  });
});

const fortuneCard = $("#fortuneCard");
const flipFortune = $("#flipFortune");
let fortuneIndex = 0;

if (fortuneCard && flipFortune) {
  flipFortune.addEventListener("click", () => {
    fortuneIndex = (fortuneIndex + 1) % fortunes.length;
    fortuneCard.classList.remove("is-flipping");
    fortuneCard.offsetHeight;
    fortuneCard.classList.add("is-flipping");
    const text = fortuneCard.querySelector("p");
    if (text) text.textContent = fortunes[fortuneIndex];
  });
}

const sendQuestion = $("#sendQuestion");
const appQuestion = $("#appQuestion");
const appChat = $("#appChat");

if (sendQuestion && appQuestion && appChat) {
  sendQuestion.addEventListener("click", () => {
    const value = appQuestion.value.trim();
    if (!value) return;

    const userBubble = document.createElement("p");
    userBubble.className = "user-bubble";
    userBubble.textContent = value;

    const petBubble = document.createElement("p");
    petBubble.className = "pet-bubble";
    petBubble.textContent = dialogReplyText(value);

    appChat.append(userBubble, petBubble);
    appQuestion.value = "";
    appChat.scrollTop = appChat.scrollHeight;
  });
}
