// ══════ src/constants.js ══════
const EXT_NAME = 'chronos_note';
const VERSION = '4.2.0';
const PROMPT_KEY_HEADER = 'chronos_note_header';
const PROMPT_KEY_OUTPUT = 'chronos_note_output';

const DEFAULT_PROMPTS = {
    timelineRule: `- 正文之后、摘要<meow_FM>之前，我会在<时间线>……</时间线>中仅记录本轮的历法与事件变化：
<时间线>
今天|年-月-日|时段
+年-月-日|时段|新发生的大事（15～30字短句，绝不长于摘要）
>年-月-日|新定下的约定或安排（短句）
-要删掉的原话
</时间线>
记录准则：
- “今天”每轮必写，须为具体日期，且与摘要时间一致；异世界历法先写数字年-月-日再附原称（如“312-11-05 帝国历霜月”）。
- 仅写本轮新增或变动，禁止复述已有历史。
- 当天进行中：顺着剧情按重要性自然用 + 增量记录，无新增变动时只写“今天”一行。
- 一天结束进入新一天时：先写新的“今天”，再补写前一日总结性大事（不超3条），用 - 删去前一日拆分的细碎旧条。`,

    timelineBranchRule: `- 可在时间线末尾附加1～2条可能的后续局势分岔（用 ? 开头）：
?年-月-日|可能发生的局势或变数（短句，如 ?2026-09-16|盛明栖提前来画室撞见两人）
- 分岔须指向互斥且有实质差别的局势走向，承接前文因果，只写起因不剧透结果；日子未定可写“日期未详”。分岔仅是可能，正文不视作既定事实。`,

    seedsRule: `- 伏笔（Seeds）与秘密（Secrets）实行状态增量管理：对照头部“当前脉络”仅记录本轮新增、状态推进或兑现/揭晓的条目；无变化写“无”。只作客观记录，后续剧情不必刻意回收。`,

    summaryHeader: `正文结束后，附加客观纪实的阶段摘要（只记录正文已发生之事，绝不干扰正文文风；人设与角色卡档案里原本写死的设定不重复记录；说法注明来源，计划承诺与已发生结果分开写；亲密或敏感剧情概括写，不丢核心，重点写它给关系带来的质变）：`,

    l2Prompt: `你是长篇叙事的记忆整理员。请将以下连续多楼的 L1 摘要凝缩为一份客观、纪实、无重复的“小结（L2）”。
规则：
- 只记录历史故事与剧情中确立的新变化，人设和档案原有设定不重复写；每项内容只出现一次。
- 第三人称全知视角，按时间顺序直陈事实，提到用户一律写“{{user}}”；不评价、不修饰、不升华、不剧透；不回避敏感或亲密剧情，概括写并重点记录给关系带来的质变及累计亲密次数。
- 说法注明来源；计划、承诺与已经发生的结果分开写；秘密写明谁知道、谁不知道。
- 仅输出 <chronos_L2>...</chronos_L2>，不要输出任何解释或客套。

输出格式：
<chronos_L2>
Range:No.起始–No.结束
Time:起止日期与时段
Plot:按时间顺序客观梳理本阶段事件脉络与情感发展，保留因果、关键转折与重要细节。
Echo:
说话人｜“本阶段最关键的1至3句原句台词”（每句一行，严禁使用破折号；无则写“无”）
Cast:
姓名｜一句话客观交代身份、截至阶段末的最新状态与{{user}}关系及新确立设定（不含{{user}}与路人；用自然句；无则写“无”）
Seeds:
状态｜一句话客观写清截至本阶段仍未解决的伏笔与剧情张力（状态从“待解/推进”二选一；已兑现或失效者移除；无则写“无”）
Secrets:
状态｜一句话客观写清仍未揭晓的秘密、谁知情与谁不知情（状态从“未知/生疑”二选一；已公开者移除；无则写“无”）
Anchor:
分类｜一句话客观写清事实与当前状态（分类固定五选一：关系=不可逆转折与累计亲密节点；物品=有意义物件及归属位置；约定=明面有效承诺或底线规矩；地点=常驻地点空间细节或门禁钥匙权限；事实=已盖棺定论的重大外部客观前提。单轮琐事、暗线秘密和人设卡原有设定不写；无新增或变更写“无”）
</chronos_L2>`,

    l3Prompt: `你是长篇叙事的记忆整理员。请将以下多段“小结（L2）”合并压缩为高度凝练、客观纪实的“章节（L3）”。
规则：
- 详略得当，越久远越精简合并；人设档案原有设定不重复写；每项内容只出现一次。
- 第三人称全知视角，提到用户一律写“{{user}}”；直陈事实，不评价、不抒情、不剧透；说法注明来源，计划承诺与结果分开写；亲密剧情概括写并记关系质变。
- 仅输出 <chronos_L3>...</chronos_L3>。

输出格式：
<chronos_L3>
Range:No.起始–No.结束
Time:起止日期
Plot:高度凝练本章核心因果链、关键转折、关系质变与不可逆后果（200～450字）。
Bond:
角色名｜与{{user}}及彼此的核心关系格局、情感演进与当前定调
Echo:
说话人｜“贯穿本章最具分量的1至2句原句台词”（严禁使用破折号；无则写“无”）
Cast:
姓名｜一句话客观交代截至本章末的最新状态、关系与核心新设定（不含{{user}}与路人；无则写“无”）
Seeds:
状态｜一句话客观写清截至本章仍未了结的关键伏笔（状态从“待解/推进”二选一；已完结者移除；无则写“无”）
Secrets:
状态｜一句话客观写清仍未揭晓的关键秘密及知情与不知情方（状态从“未知/生疑”二选一；已公开者移除；无则写“无”）
Anchor:
分类｜一句话客观写清事实与现状（分类固定从“关系/物品/约定/地点/事实”五选一；已失效约定与久远次要项可淘汰；无则写“无”）
</chronos_L3>`,

    l4Prompt: `你是长篇叙事的记忆整理员。请将以下多段“章节（L3）”合并压缩为高密度、客观纪实的“分卷（L4）”。
规则：
- 越久远越精简合并，保留对后续仍有影响的事件、人物、伏笔与核心锚点；每项内容只出现一次。
- 第三人称全知视角，提到用户一律写“{{user}}”；直陈事实，不评价、不抒情、不剧透。
- 仅输出 <chronos_L4>...</chronos_L4>。

输出格式：
<chronos_L4>
Range:No.起始–No.结束
Time:起止时间跨度
Plot:精炼梳理本卷核心主线推进、重大格局变动与关键转折（250～500字）。
Bond:
角色名｜跨越本卷后的核心关系定调、阵营或情感变化
Cast:
姓名｜一句话客观交代截至本卷末的最新状态、关系与核心设定（不含{{user}}与路人；无则写“无”）
Seeds:
状态｜一句话客观写清截至本卷仍悬而未决的核心伏笔（状态从“待解/推进”二选一；已完结者移除；无则写“无”）
Secrets:
状态｜一句话客观写清仍未揭晓的核心秘密及知情范围（状态从“未知/生疑”二选一；已公开者移除；无则写“无”）
Anchor:
分类｜一句话客观写清长期生效的客观事实锚点（分类固定从“关系/物品/约定/地点/事实”五选一；无则写“无”）
</chronos_L4>`,

    l5Prompt: `你是长篇叙事的记忆整理员。请将以下多段“分卷（L4）”提炼为千楼级最高密度的长期记忆“总纲（L5）”。
规则：
- 仅保留塑造全局命运的里程碑事件、不可逆世界与关系铁律、核心角色最新格局与仍在生效的伏笔锚点；每项只出现一次。
- 第三人称全知视角，提到用户一律写“{{user}}”；客观纪实，不评价、不抒情、不剧透。
- 仅输出 <chronos_L5>...</chronos_L5>。

输出格式：
<chronos_L5>
Range:No.起始–No.结束
Time:横跨时间跨度
Canon:
核心铁律｜至今不可逆的重大历史既定事实、世界观变动或生死存亡结局
Plot:全景式梳理至今为止的宏大主线脉络与阶段演进（300～600字）。
Bond:
核心人物｜与{{user}}及彼此的最终关系定调与深层羁绊
Cast:
姓名｜一句话客观交代最新状态、关系与核心设定（不含{{user}}与路人；无则写“无”）
Seeds:
状态｜一句话客观写清至今未解的核心伏笔（状态从“待解/推进”二选一；无则写“无”）
Secrets:
状态｜一句话客观写清至今未揭晓的长期秘密及知情范围（状态从“未知/生疑”二选一；无则写“无”）
Anchor:
分类｜一句话客观写清长期生效的客观事实锚点（分类固定从“关系/物品/约定/地点/事实”五选一；无则写“无”）
</chronos_L5>`,

    backfillPrompt: `请为以下单楼正文补写客观纪实的阶段摘要（仅输出 <meow_FM>...</meow_FM>，不写正文或解释；第三人称全知视角，提到用户写“{{user}}”，人设原有设定不重复写）。
<meow_FM>
Serial:No.{{serial}}
Title:短标题（4～12字，贴合本轮意象或转折，避免“论x的y/x与y/第x章”等陈词滥调）
Time:yyyy.MM.dd 星期X 时段 HH:mm-HH:mm（沿用上下文历法，绝不写“未知”）
Scene:简短大地点 · 简短小地点（亲密场景在后空一格写“亲密进度n/10”）
Weather:简短天气词 · 摄氏度（如 晴 · 16℃）
Plot:3至4句话客观梳理本轮经过、因果与转折，不抒情、不拔高；亲密剧情概括写并记关系质变。
Echo:
说话人｜“本轮最关键的1至2句原句台词”（严禁使用破折号；无则写“无”）
Cast:
姓名｜一句话客观写清身份、当前与{{user}}关系及新确立设定（仅写本楼有变化或新登场的重要角色，不含{{user}}与路人，人设原有设定不重复写；用自然句，不用符号拆栏；无变化写“无”）
Seeds:
状态｜一句话客观写清未解伏笔或剧情张力及现状（状态固定从“待解/推进/兑现”三选一：待解=刚埋下或悬而未决，推进=正在发酵或临近引爆，兑现=本轮已解决或失效；对照头部“当前脉络”仅写本楼新增或变化项，不用编号或标题，用自然句；无变化写“无”）
Secrets:
状态｜一句话客观写清秘密内容、谁知情与谁不知情（状态固定从“未知/生疑/揭晓”三选一：未知=不知情方尚未知晓，生疑=已察觉异常但未挑明，揭晓=本轮已公开或看穿；对照头部“当前脉络”仅写本楼新增或变化项，用自然句，不用括号圆点拼接；无变化写“无”）
Anchor:
分类｜一句话客观写清事实与当前状态（分类固定五选一：关系=不可逆转折与累计亲密节点；物品=有意义物件及归属位置；约定=明面有效承诺或底线规矩；地点=常驻地点空间细节或门禁钥匙权限；事实=已盖棺定论的重大外部客观前提。单轮琐事、暗线秘密和人设卡原有设定不写；无新增或变更写“无”）
</meow_FM>`,
};

const DEFAULT_SETTINGS = {
    enabled: true,
    showTopBarButton: true,

    // Built-in prompt injection toggles (preset-agnostic)
    injectOutputRules: true,
    enableTimeline: true,
    enableTimelineBranches: true,
    enableSeeds: true,
    enableSecrets: true,
    outputDepth: 1,
    headerDepth: 999, // injected before chatHistory when >= 999, or at specified depth

    // Context trimming & hiding (via native generate_interceptor)
    trimToSummaryDepth: 4,      // floors older than N send only <meow_FM>
    skipSummarizedFloors: true, // skip floors already covered by L2/L3 in sent prompt
    keepRecentFloors: 4,        // always keep newest N AI floors intact
    extraSummaryFloors: 0,      // additional AI floors before full-body window sent as summary-only (0 = follow L2)
    keepSummaryDepth: 0,        // newest M AI floors that include L1 summary (0 = all unskipped)
    autoHideSummarized: true,   // auto-hide summarized old floors in ST UI after saving L2
    hideKeepRecentFloors: 4,    // never hide the newest N AI floors (and their paired user messages)
    timelineInjectEvents: 15,   // max recent past events injected into prompt (0 = all)
    timelineInjectPlans: 6,     // max upcoming plans injected into prompt (0 = all)
    maxMemoryTokens: 6000,      // hard token ceiling for total injected memory (prevents overflow)
    summaryPageSize: 10,        // items per page in L1 summary list

    // Multi-layer summary thresholds
    autoL2: false,
    l2Threshold: 10,            // trigger L2 when unsummarized summaries >= N
    l2SkipNewest: 2,            // skip newest N AI floors to avoid reroll churn
    autoL3: false,
    l3Threshold: 6,
    l4Threshold: 3,
    l5Threshold: 3,
    hideMode: 'keep_recent',
    hideExactCount: 10,
    apiPresets: [],
    activeApiPresetId: '',
    fetchedModels: [],
    savedCarryOvers: [],
    rerankEnabled: false,
    rerankApiUrl: 'https://api.siliconflow.cn/v1',
    rerankApiKey: '',
    rerankModel: 'BAAI/bge-reranker-v2-m3',
    rerankTopN: 4,
    rerankCandidates: 16,
    calendarStyle: 'modern',
    fontMode: 'theme',
    autoGenHolidays: false,
    holidayScope: 'year',
    apiStream: true,
    apiAntiTruncate: true,
    apiSafeFrame: true,
    apiAutoRetry: true,
    thinkingEffort: 'auto',
    vectorQueryMode: 'recent_2',             // trigger L3 when unmerged L2 >= M
    l3MergeCount: 4,            // merge earliest K L2s, keeping newest (M-K) intact
    confirmBeforeSave: true,    // show draft review before saving summaries

    // Summary API config (follow ST main API or dedicated secondary API)
    apiMode: 'main',            // 'main' | 'custom'
    customApiUrl: '',
    customApiKey: '',
    customApiModel: '',
    customApiProxy: true,       // route via ST backend to avoid CORS
    disableThinking: true,
    customTemp: 0.3,
    customMaxTokens: 16384,

    // Vector recall config
    vectorEnabled: true,
    vectorMode: 'local',        // 'local' | 'openai'
    embedApiUrl: 'https://api.siliconflow.cn/v1',
    embedApiKey: '',
    embedModel: 'BAAI/bge-m3',
    embedDim: 1024,                // 0 = native dimension
    recallTopSummaries: 4,
    recallTopBodies: 2,
    bodyThreshold: 0.56,
    summaryThreshold: 0.38,
    recallMaxChars: 4000,

    // Prompts
    prompts: { ...DEFAULT_PROMPTS },
};

const NOTE_COLORS = [
    { id: 'quote', name: '引用色', hex: 'var(--cn-tone-1)' },
    { id: 'em',    name: '斜体色', hex: 'var(--cn-tone-2)' },
    { id: 'ul',    name: '下划线', hex: 'var(--cn-tone-3)' },
    { id: 'mix',   name: '过渡色', hex: 'var(--cn-tone-4)' },
    { id: 'body',  name: '正文色', hex: 'var(--cn-fg)' },
];

// ══════ src/storage.js ══════
function getCtx() {
    return globalThis.SillyTavern?.getContext?.() || null;
}

function getSettings() {
    const ctx = getCtx();
    if (!ctx) return structuredClone(DEFAULT_SETTINGS);
    const root = (ctx.extensionSettings ||= {});
    if (!root[EXT_NAME]) {
        root[EXT_NAME] = structuredClone(DEFAULT_SETTINGS);
    } else {
        const s = root[EXT_NAME];
        for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) {
            if (s[k] === undefined) s[k] = structuredClone(v);
        }
        s.prompts ||= {};
        for (const [pk, pv] of Object.entries(DEFAULT_PROMPTS)) {
            if (s.prompts[pk] === undefined) s.prompts[pk] = pv;
        }
        // Seamless v3.3.1 migration: upgrade legacy prompts to Cast/Seeds/Anchor structure & strip Title/Koan/极/—/「」
        if ((s.promptSchemaVersion || 0) < 360) {
            for (const [pk, pv] of Object.entries(DEFAULT_PROMPTS)) s.prompts[pk] = pv;
            s.promptSchemaVersion = 360;
        }
        for (const pk of Object.keys(s.prompts)) {
            if (typeof s.prompts[pk] !== 'string') continue;
            s.prompts[pk] = s.prompts[pk]
                .replace(/^(?:Title|Koan):[^\n]*\n?/gm, '')
                .replaceAll('终极关系定调', '最终关系定调')
                .replaceAll('终极远景校准', '全局远景校准')
                .replaceAll('——', '，')
                .replaceAll('「', '“')
                .replaceAll('」', '”');
        }
    }
    return root[EXT_NAME];
}

function saveSettings() {
    const ctx = getCtx();
    ctx?.saveSettingsDebounced?.();
}

function createEmptyChatData() {
    return {
        version: 1,
        // Plugin-stored backfilled summaries keyed by floor index: { [floorIdx]: { text, timelineText, msgSig, createdAt } }
        storedSummaries: {},
        // Layer 2: 阶段凝缩 [{ id, title, range, time, floorStart, floorEnd, floors: [], content, mergedIntoL3: null, createdAt }]
        l2: [],
        // Layer 3: 纪年总览 [{ id, title, range, time, floorStart, floorEnd, sourceL2Ids: [], content, mergedIntoL4: null, createdAt }]
        l3: [],
        // Layer 4: 编年大纪 [{ id, title, range, time, floorStart, floorEnd, sourceL3Ids: [], content, mergedIntoL5: null, createdAt }]
        l4: [],
        // Layer 5: 终极纪年 [{ id, title, range, time, floorStart, floorEnd, sourceL4Ids: [], content, createdAt }]
        l5: [],
        // Pending drafts awaiting user confirmation [{ id, level: 'L2'|'L3'|'backfill', payload, createdAt }]
        drafts: [],
        // Timeline manual snapshot & branch picks (compatible with existing variables + synced to chat_metadata)
        timelineManual: null,
        timelinePicks: [],
        customNotes: [],
        // Undo snapshots (last 10 mutations)
        undoStack: [],
        // Last runtime diagnostics (ephemeral or light)
        lastRecall: null,
        lastInjection: null,
    };
}

function getChatData() {
    const ctx = getCtx();
    if (!ctx) return createEmptyChatData();
    const meta = (ctx.chatMetadata ||= {});
    if (!meta[EXT_NAME] || typeof meta[EXT_NAME] !== 'object') {
        meta[EXT_NAME] = createEmptyChatData();
    } else {
        const d = meta[EXT_NAME];
        const base = createEmptyChatData();
        for (const [k, v] of Object.entries(base)) {
            if (d[k] === undefined) d[k] = v;
        }
    }
    return meta[EXT_NAME];
}

async function saveChatData() {
    const ctx = getCtx();
    try {
        await ctx?.saveMetadata?.();
    } catch (e) {
        console.warn('[ChronosNote] saveMetadata failed:', e);
    }
}

function pushUndo(label) {
    const d = getChatData();
    const snap = {
        label,
        at: Date.now(),
        l2: structuredClone(d.l2),
        l3: structuredClone(d.l3),
        l4: structuredClone(d.l4 || []),
        l5: structuredClone(d.l5 || []),
        storedSummaries: structuredClone(d.storedSummaries),
    };
    d.undoStack.unshift(snap);
    if (d.undoStack.length > 10) d.undoStack.length = 10;
}

async function popUndo() {
    const d = getChatData();
    const snap = d.undoStack.shift();
    if (!snap) return null;
    d.l2 = snap.l2;
    d.l3 = snap.l3;
    d.l4 = snap.l4 || [];
    d.l5 = snap.l5 || [];
    d.storedSummaries = snap.storedSummaries;
    await saveChatData();
    return snap.label;
}

function getChatId() {
    const ctx = getCtx();
    return String(ctx?.chatId || ctx?.getCurrentChatId?.() || 'default_chat');
}

// ── IndexedDB Vector Store (keeps chat JSON small even at 2000+ floors) ──
const DB_NAME = 'ChronosNoteVectorsDB';
const STORE_NAME = 'vectors';

function openVectorDB() {
    return new Promise((resolve, reject) => {
        if (typeof indexedDB === 'undefined') return resolve(null);
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME, { keyPath: 'chatId' });
            }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

async function loadVectorIndex(chatId = getChatId()) {
    try {
        const db = await openVectorDB();
        if (!db) return { chatId, modelKey: '', entries: {} };
        return await new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readonly');
            const req = tx.objectStore(STORE_NAME).get(chatId);
            req.onsuccess = () => resolve(req.result || { chatId, modelKey: '', entries: {} });
            req.onerror = () => reject(req.error);
        });
    } catch (e) {
        console.warn('[ChronosNote] loadVectorIndex failed:', e);
        return { chatId, modelKey: '', entries: {} };
    }
}

async function saveVectorIndex(indexObj) {
    try {
        const db = await openVectorDB();
        if (!db) return;
        await new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            tx.objectStore(STORE_NAME).put(indexObj);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    } catch (e) {
        console.warn('[ChronosNote] saveVectorIndex failed:', e);
    }
}

async function clearVectorIndex(chatId = getChatId()) {
    try {
        const db = await openVectorDB();
        if (!db) return;
        await new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            tx.objectStore(STORE_NAME).delete(chatId);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error);
        });
    } catch (e) {
        console.warn('[ChronosNote] clearVectorIndex failed:', e);
    }
}

// ══════ src/parser.js ══════
const TL_RE = /<时间线>([\s\S]*?)<\/时间线>/g;
const FM_RE = /<meow_FM>([\s\S]*?)<\/meow_FM\s*>/i;
const L2_RE = /<chronos_L2>([\s\S]*?)<\/chronos_L2\s*>/i;
const L3_RE = /<chronos_L3>([\s\S]*?)<\/chronos_L3\s*>/i;
const L4_RE = /<chronos_L4>([\s\S]*?)<\/chronos_L4\s*>/i;
const L5_RE = /<chronos_L5>([\s\S]*?)<\/chronos_L5\s*>/i;

const MAX_EVENTS = 500;
const MAX_PLANS = 100;
const MAX_MAYBE = 4;
const WEEK = '日一二三四五六';

const SLOT_ORDER = ['凌晨', '拂晓', '清晨', '早间', '早上', '上午', '中午', '午间', '午后', '下午', '傍晚', '黄昏', '晚间', '晚上', '夜晚', '夜间', '深夜', '午夜'];
const SLOT_RE = /^(?:凌晨|拂晓|清晨|早间|早上|上午|中午|午间|午后|下午|傍晚|黄昏|晚间|晚上|夜晚|夜间|深夜|午夜)$/;
function slotRank(slot) {
    const idx = SLOT_ORDER.indexOf(String(slot || '').trim());
    return idx >= 0 ? idx : 99;
}


const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

const sig = s => {
    let h = 5381;
    for (const ch of String(s || '')) h = ((h << 5) + h + ch.codePointAt(0)) | 0;
    return (h >>> 0).toString(36) + '.' + String(s || '').length;
};

function dayNum(y, m, d) {
    if (!(m >= 1 && m <= 12 && d >= 1 && d <= 31)) return null;
    const t = new Date(Date.UTC(2000, 0, 1));
    t.setUTCFullYear(y, m - 1, d);
    if (t.getUTCMonth() !== m - 1) return null;
    return Math.round(t.getTime() / 86400000);
}

function parseDate(raw, fallbackYear) {
    const s = String(raw || '').trim().replace(/[\s　]+/g, '');
    let m = /^(-?\d{1,5})[-./年](\d{1,2})[-./月](\d{1,2})日?/.exec(s);
    if (m) {
        const y = +m[1], mo = +m[2], d = +m[3];
        const n = dayNum(y, mo, d);
        return n == null ? null : { y, m: mo, d, n };
    }
    m = /^(\d{1,2})[-./月](\d{1,2})日?/.exec(s);
    if (m && fallbackYear != null) {
        const mo = +m[1], d = +m[2];
        const n = dayNum(fallbackYear, mo, d);
        return n == null ? null : { y: fallbackYear, m: mo, d, n };
    }
    return null;
}

const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.y}-${pad(d.m)}-${pad(d.d)}`;
const weekday = d => WEEK[((d.n % 7) + 7 + 4) % 7];
const md = (d, withYear) => `${withYear ? `${d.y}年` : ''}${d.m}月${d.d}日`;

function rel(diff) {
    const a = Math.abs(diff), past = diff < 0;
    if (a === 0) return '今天';
    if (a === 1) return past ? '昨天' : '明天';
    if (a === 2) return past ? '前天' : '后天';
    let t;
    if (a < 14) t = `${a} 天`;
    else if (a < 60) t = `${a} 天（约 ${Math.round(a / 7)} 周）`;
    else if (a < 365) t = `约 ${Math.round(a / 30.44)} 个月`;
    else {
        const y = Math.floor((a + 0.5) / 365.2425);
        const mo = Math.round((a - y * 365.2425) / 30.44);
        t = `约 ${y} 年${mo > 0 && mo < 12 ? ` ${mo} 个月` : ''}`;
    }
    return t + (past ? '前' : '后');
}

function shortRel(diff) {
    const a = Math.abs(diff);
    if (a <= 2) return rel(diff);
    if (a < 60) return `${a} 天${diff < 0 ? '前' : '后'}`;
    if (a < 365) return `${Math.round(a / 30.44)} 个月${diff < 0 ? '前' : '后'}`;
    return `${Math.floor((a + 0.5) / 365.2425)} 年${diff < 0 ? '前' : '后'}`;
}

const norm = s => String(s || '').replace(/[\s，。、！？!?,.;；:：“”"'‘’「」『』（）()《》【】…—~～·-]/g, '').toLowerCase();
const close = (a, b) => {
    const g = s => {
        const x = Array.from(norm(s)), o = new Set();
        for (let i = 0; i + 1 < x.length; i++) o.add(x[i] + x[i + 1]);
        return o;
    };
    const A = g(a), B = g(b);
    if (!A.size || !B.size) return 0;
    let k = 0;
    for (const x of A) if (B.has(x)) k++;
    return 2 * k / (A.size + B.size);
};
const sameText = (a, b) => {
    const x = norm(a), y = norm(b);
    return Boolean(x) && (x === y || (Math.min(x.length, y.length) >= 4 && (x.includes(y) || y.includes(x))));
};

function parseTimelineLines(body) {
    const out = [];
    for (let l of String(body || '').split('\n')) {
        l = l.replace(/^\s*[•*·]\s*/, '').trim();
        if (!l) continue;
        let m = /^今天\s*[|｜:：]\s*([^|｜]+?)\s*(?:[|｜]\s*(.*))?$/.exec(l);
        if (m) { out.push({ op: 'today', raw: m[1].trim(), note: (m[2] || '').trim() }); continue; }
        m = /^([+＋>＞》\-－−?？])?\s*(.+)$/.exec(l);
        const sign = m[1] || '', rest = m[2];
        const op = /[>＞》]/.test(sign) ? 'plan' : /[\-－−]/.test(sign) ? 'del' : /[?？]/.test(sign) ? 'maybe' : 'add';
        const segs = rest.split(/\s*[|｜]\s*/).map(x => x.trim()).filter(Boolean);
        if (op === 'del') {
            const txt = segs.length >= 3 && SLOT_RE.test(segs[1]) ? segs.slice(2).join(' ') : (segs.length >= 2 ? segs.slice(1).join(' ') : rest.trim());
            out.push({ op, raw: segs.length >= 2 ? segs[0] : '', text: txt.trim() });
            continue;
        }
        if (op === 'maybe' && segs.length < 2) {
            out.push({ op, raw: '', text: rest.trim() });
            continue;
        }
        if (segs.length < 2) continue;
        let slot = '';
        let text = '';
        if (segs.length >= 3 && SLOT_RE.test(segs[1])) {
            slot = segs[1];
            text = segs.slice(2).join(' ').trim();
        } else {
            text = segs.slice(1).join(' ').trim();
        }
        if (text) out.push({ op, raw: segs[0], slot, text });
    }
    return out;
}

const emptyTimeline = () => ({ today: null, todayRaw: '', note: '', events: [], plans: [], maybe: [], maybeAt: -1 });

function tidyTimeline(st) {
    const byDate = (a, b) => ((a.date ? a.date.n : 1e9) - (b.date ? b.date.n : 1e9)) || (slotRank(a.slot) - slotRank(b.slot));
    if (st.today) st.plans = st.plans.filter(it => !it.date || it.date.n >= st.today.n);
    st.events.sort(byDate);
    st.plans.sort(byDate);
    if (st.events.length > MAX_EVENTS) st.events.splice(0, st.events.length - MAX_EVENTS);
    if (st.plans.length > MAX_PLANS) st.plans.length = MAX_PLANS;
}

function applyTimeline(st, body, snapshot = false) {
    if (snapshot) Object.assign(st, emptyTimeline());
    for (const ln of parseTimelineLines(body)) {
        const year = st.today?.y;
        if (ln.op === 'today') {
            const d = parseDate(ln.raw, year);
            st.today = d; st.todayRaw = ln.raw; st.note = ln.note;
            continue;
        }
        const date = ln.raw ? parseDate(ln.raw, year) : null;
        const hit = it => sameText(it.text, ln.text) && (!date || !it.date || it.date.n === date.n);
        if (ln.op === 'del') {
            st.events = st.events.filter(it => !hit(it));
            st.plans = st.plans.filter(it => !hit(it));
            continue;
        }
        if (ln.op === 'maybe') {
            if (ln.text && st.maybe.length < MAX_MAYBE && !st.maybe.some(it => sameText(it.text, ln.text))) {
                st.maybe.push({ raw: ln.raw, date, text: ln.text });
            }
            continue;
        }
        const item = { raw: ln.raw, date, slot: ln.slot || '', text: ln.text };
        const list = ln.op === 'plan' ? st.plans : st.events;
        const old = list.findIndex(it => sameText(it.text, item.text) && (ln.op === 'plan' || !it.date || !date || it.date.n === date.n));
        if (old >= 0) list[old] = item; else list.push(item);
        if (ln.op === 'add') {
            st.plans = st.plans.filter(it => !(sameText(it.text, item.text) || (date && it.date && it.date.n === date.n && (sameText(it.text.slice(0, 4), item.text.slice(0, 4)) || close(it.text, item.text) >= 0.4))));
        }
    }
    tidyTimeline(st);
    return st;
}

function replayTimeline(chat, { until, manual = null, picks = [], storedSummaries = {} } = {}) {
    const end = Math.min(until ?? chat.length, chat.length);
    const st = emptyTimeline();
    let at = -1, blocks = 0, used = false, pickAt = -1;
    const useManual = () => {
        const keep = { maybe: st.maybe, maybeAt: st.maybeAt };
        applyTimeline(st, manual.text, true);
        if (!st.maybe.length) Object.assign(st, keep);
        used = true;
    };
    const applyPicks = (i, m) => {
        let hit = false;
        for (const p of picks) {
            if ((p.i ?? p.at) !== i) continue;
            if (p.swipe != null && p.swipe !== (m?.swipe_id ?? 0)) continue;
            const it = st.maybe.find(x => sameText(x.text, p.text));
            if (!it) continue;
            it.picked = true; hit = true;
            const item = { raw: it.raw, date: it.date, text: it.text, picked: true, from: i };
            const old = st.plans.findIndex(x => sameText(x.text, item.text));
            if (old >= 0) st.plans[old] = item; else st.plans.push(item);
        }
        if (hit) tidyTimeline(st);
    };
    for (let i = 0; i < end; i++) {
        const m = chat[i];
        if (manual && !used && i === manual.i && sig(m?.mes) !== manual.sig) useManual();
        if (m && !m.is_user) {
            const rawText = String(m.mes || '');
            let hits = rawText.includes('<时间线>') ? [...rawText.matchAll(TL_RE)] : [];
            if (!hits.length && storedSummaries[i]?.timelineText) {
                const stText = String(storedSummaries[i].timelineText);
                hits = stText.includes('<时间线>') ? [...stText.matchAll(TL_RE)] : [[stText, stText]];
            }
            if (hits.length) {
                st.maybe = []; st.maybeAt = i;
                for (const hit of hits) { applyTimeline(st, hit[1]); at = i; blocks++; }
                pickAt = i;
            } else {
                // v4.1.0: Auto-derive timeline date, event headline, and 约定 plans directly from <meow_FM>
                const fmHit = extractMeowFM(rawText) || (storedSummaries[i]?.text ? { fields: parseStructuredBlock(String(storedSummaries[i].text).replace(/<\/?meow_FM\s*>/gi, '')) } : null);
                if (fmHit?.fields) {
                    const f = fmHit.fields;
                    const tStr = String(f.time || '');
                    const dm = /(\d{3,4}[.\-/年]\d{1,2}[.\-/月]\d{1,2})/.exec(tStr);
                    const slotM = /(凌晨|清晨|早晨|上午|中午|午后|下午|傍晚|黄昏|晚上|夜晚|深夜|半夜)/.exec(tStr);
                    const slotStr = slotM ? slotM[1] : '';
                    if (dm) {
                        const isoRaw = dm[1].replace(/[年./]/g, '-').replace(/月/g, '-');
                        const parsed = parseDate(isoRaw);
                        if (parsed) {
                            st.today = parsed;
                            st.todayRaw = iso(parsed);
                            if (slotStr) st.note = slotStr;
                            const evTitle = (f.title || extractMessageTitle(rawText) || f.scene || String(f.plot || '').split(/[。！？!?\n]/)[0] || '').trim().slice(0, 36);
                            if (evTitle) {
                                const exists = st.events.some(x => x.date?.n === parsed.n && sameText(x.text, evTitle));
                                if (!exists) st.events.push({ raw: iso(parsed), date: parsed, slot: slotStr, text: evTitle });
                            }
                            at = i; blocks++;
                        }
                    }
                    // Extract 约定｜YYYY-MM-DD｜安排 from Seeds into st.plans
                    if (f.seeds && f.seeds !== '无') {
                        for (const ln of String(f.seeds).split(/\r?\n/).map(x => x.trim()).filter(Boolean)) {
                            const pm = /^(?:约定|计划|安排)\s*[｜|]\s*([^｜|]+?)\s*[｜|]\s*(.+)$/.exec(ln);
                            if (pm) {
                                const pdRaw = pm[1].trim();
                                const pText = pm[2].trim();
                                const pDate = parseDate(pdRaw.replace(/[年./]/g, '-').replace(/月/g, '-'));
                                if (pText && !st.plans.some(x => sameText(x.text, pText))) {
                                    st.plans.push({ raw: pDate ? iso(pDate) : pdRaw, date: pDate || null, slot: '', text: pText });
                                }
                            }
                        }
                    }
                    tidyTimeline(st);
                }
            }
        }
        if (manual && !used && i === manual.i) useManual();
        if (pickAt === i && picks.length) applyPicks(i, m);
    }
    if (manual && !used) useManual();
    return { ...st, at, blocks, manual: used };
}

const diffOf = (st, it) => (it.date && st.today ? it.date.n - st.today.n : null);

function formatTimelineInjection(st, { maxEvents = 0, maxPlans = 0, holidayHint = '' } = {}) {
    const dateOf = it => (it.date ? iso(it.date) : (it.raw || '日期未详'));
    const relOf = it => { const d = diffOf(st, it); return d == null ? '' : `（${rel(d)}）`; };
    const lines = [`今天：${st.today ? `${iso(st.today)} 星期${weekday(st.today)}` : (st.todayRaw || '尚未定下')}${st.note ? ` ${st.note}` : ''}${holidayHint ? `（${holidayHint}）` : ''}`];
    const events = maxEvents > 0 && st.events.length > maxEvents ? st.events.slice(-maxEvents) : st.events;
    const plans = maxPlans > 0 && st.plans.length > maxPlans ? st.plans.slice(0, maxPlans) : st.plans;
    if (!events.length && !plans.length) {
        lines.push('（尚无记录：本轮写完「今天」一行后，用 + 补上已发生的大事，用 > 补上已定下日子的约定。）');
    }
    if (events.length) {
        lines.push(`已发生的大事（展示最近 ${events.length}/${st.events.length} 件，离今天越近越靠下）：`);
        for (const it of events) lines.push(`- ${dateOf(it)}${relOf(it)} ${it.slot ? `${it.slot} · ` : ''}${it.text}`);
    }
    const pickNote = it => (!it.picked ? '' : it.from === st.maybeAt ? '（读者刚选定的走向，这一轮朝它推进）' : '（读者选定）');
    if (plans.length) {
        lines.push('约定与安排（到了日子必定发生）：');
        for (const it of plans) lines.push(`- ${dateOf(it)}${relOf(it)} ${it.slot ? `${it.slot} · ` : ''}${it.text}${pickNote(it)}`);
    }
    return lines.join('\n');
}

function snapshotTimelineText(st) {
    const d = it => (it.date ? iso(it.date) : it.raw);
    return [
        `今天|${st.today ? iso(st.today) : st.todayRaw}${st.note ? '|' + st.note : ''}`,
        ...st.events.map(it => `${d(it)}|${it.text}`),
        ...st.plans.map(it => `>${d(it)}|${it.text}`),
    ].join('\n');
}

// ── Parse <meow_FM> / <chronos_L2> / <chronos_L3> unified schema ──
const FIELD_KEYS = ['range', 'serial', 'title', 'time', 'scene', 'weather', 'canon', 'plot', 'bond', 'cast', 'seeds', 'secrets', 'anchor', 'echo'];
const FIELD_HEAD_RE = new RegExp(`^[ \\t]*(${FIELD_KEYS.join('|')})[:：][ \\t]*(.*)$`, 'i');

function parseStructuredBlock(rawInner) {
    const fields = { range: '', serial: '', title: '', time: '', scene: '', weather: '', canon: '', plot: '', bond: '', cast: '', seeds: '', secrets: '', anchor: '', echo: '' };
    let cur = null;
    for (const line of String(rawInner || '').split(/\r?\n/)) {
        const m = FIELD_HEAD_RE.exec(line);
        if (m) {
            let key = m[1].toLowerCase();
            // cast kept separate
            cur = key;
            const val = (m[2] || '').trim();
            fields[cur] = val;
        } else if (cur) {
            const trimmed = line.trim();
            if (trimmed || fields[cur]) {
                fields[cur] = fields[cur] ? `${fields[cur]}\n${line.trimEnd()}` : trimmed;
            }
        }
    }
    for (const k of Object.keys(fields)) fields[k] = fields[k].trim();
    return fields;
}

function extractMeowFM(text) {
    const str = String(text || '');
    const m = FM_RE.exec(str);
    if (m) return { raw: m[0], inner: m[1].trim(), fields: parseStructuredBlock(m[1]) };
    const openOnly = /<meow_FM\b[^>]*>([\s\S]+)$/i.exec(str);
    if (openOnly && /(?:Serial|Time|Title|Plot)[:：]/i.test(openOnly[1])) {
        return { raw: openOnly[0], inner: openOnly[1].trim(), fields: parseStructuredBlock(openOnly[1]) };
    }
    return null;
}

function extractBodyWithoutTags(text) {
    let s = String(text || '');
    // If the story body is wrapped in <content>...</content>, extract ONLY the content blocks!
    const contentHits = [...s.matchAll(/<content\b[^>]*>([\s\S]*?)<\/content\s*>/gi)]
        .map(m => m[1].trim())
        .filter(Boolean);
    if (contentHits.length) {
        s = contentHits.join('\n\n');
    }
    s = s.replace(/<(?:thinking|think|completion_check|status|disclaimer|system_note|ooc)>[\s\S]*?<\/(?:thinking|think|completion_check|status|disclaimer|system_note|ooc)\s*>/gi, '');
    s = s.replace(/<时间线>[\s\S]*?<\/时间线>/gi, '');
    s = s.replace(/<meow_FM>[\s\S]*?<\/meow_FM\s*>/gi, '');
    s = s.replace(/<我的续写>[\s\S]*?<\/我的续写>/gi, '');
    s = s.replace(/<!--[\s\S]*?-->/g, '');
    s = s.replace(/<\/?content\b[^>]*>/gi, '');
    s = s.replace(/【状态栏开始】[\s\S]*?【状态栏结束】/g, '');
    s = s.replace(/:::newspaper[\s\S]*?:::/g, '');
    return s.trim();
}


function extractFloorDatePrefix(rawMes, storedSummary = null) {
    const src = `${String(rawMes || '')}\n${String(storedSummary?.timelineText || '')}`;
    if (!src.includes('今天|')) return '';
    let m, lastBody = '';
    TL_RE.lastIndex = 0;
    while ((m = TL_RE.exec(src))) lastBody = m[1] || '';
    const scan = lastBody || src;
    for (const rawLine of scan.split(/\r?\n/)) {
        const ln = rawLine.trim();
        if (!ln.startsWith('今天|')) continue;
        const parts = ln.split('|').map(x => x.trim());
        if (!parts[1]) continue;
        const d = parseDate(parts[1]);
        if (d) return `${d.y}.${pad(d.m)}.${pad(d.d)} 星期${weekday(d)}`;
        return parts[1];
    }
    return '';
}

function stitchDateIntoMeowFM(fmRaw, datePrefix) {
    if (!fmRaw || !datePrefix) return fmRaw;
    return String(fmRaw).replace(/(^|\n)([ \t]*Time\s*[:：]\s*)([^\r\n]*)/i, (full, lead, key, val) => {
        const t = String(val || '').trim();
        if (/\d{4}[.\-/年]\d{1,2}/.test(t)) return full;
        return `${lead}${key}${datePrefix}${t ? ` ${t}` : ''}`;
    });
}

function stripSummaryMetaFields(fmBlock) {
    return String(fmBlock || '').replace(
        /^(?=[ \t]*(?:seeds|secrets|weather)[:：])[ \t]*(?:seeds|secrets|weather)[:：][\s\S]*?(?=^[ \t]*(?:seeds|secrets|weather|enigma|koan|arc|cast|anchor|echo|bond|canon|plot|scene|time|title|serial)[:：]|<\/meow_FM)/gim,
        ''
    ).replace(/\n{3,}/g, '\n');
}

function fmTableHtml(text, kind, cols) {
    const raw = String(text || '').trim();
    if (!raw || raw === '无') return '';
    const lines = raw.split('\n').map(x => x.trim()).filter(Boolean);
    const rows = lines.map(l => l.split(/\s*[｜|]\s*/).map(x => x.trim()));
    if (rows.filter(r => r.length >= 2).length === 0) return '';
    const n = Math.max(...rows.map(r => r.length));
    let head = '';
    if (rows[0].length >= 2 && /事实|秘密|知道的人|^名称|^状态$|^编号$/.test(rows[0].join('|'))) {
        head = `<tr>${rows.shift().map(c => `<th>${esc(c)}</th>`).join('')}</tr>`;
    } else if (cols && n === cols.length) {
        head = `<tr>${cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr>`;
    }
    if (!rows.length) return '';
    const body = rows.map(r => (
        r.length < 2
            ? `<tr><td colspan="${n}" class="cn-tb-note">${esc(r[0])}</td></tr>`
            : `<tr>${r.map((c, i) => `<td${i === r.length - 1 && r.length < n ? ` colspan="${n - i}"` : ''}>${esc(c)}</td>`).join('')}</tr>`
    )).join('');
    return `<table class="cn-tb cn-tb-${kind}">${head ? `<thead>${head}</thead>` : ''}<tbody>${body}</tbody></table>`;
}

function renderEchoHtml(text) {
    const raw = String(text || '').trim();
    if (!raw || raw === '无') return '';
    const lines = raw.split(/\r?\n/).map(x => x.trim()).filter(x => x && x !== '无');
    if (!lines.length) return '';
    const parsed = lines.map(ln => {
        let who = '';
        let quote = ln;
        // Format 1: 角色名｜“台词”  (or “台词”｜角色名)
        const pipeIdx = ln.search(/[｜|]/);
        if (pipeIdx > 0) {
            const left = ln.slice(0, pipeIdx).trim();
            const right = ln.slice(pipeIdx + 1).trim();
            if (/^[“"「『]/.test(left) && !/^[“"「『]/.test(right)) {
                quote = left;
                who = right;
            } else {
                who = left;
                quote = right;
            }
        } else {
            // Legacy Format 2: 角色名：“台词”
            const mColon = /^([^：“"「『\s]{1,12})[:：]\s*([“"「『][\s\S]+)$/.exec(ln);
            if (mColon) {
                who = mColon[1].trim();
                quote = mColon[2].trim();
            }
        }
        // Strip any accidental em-dash prefix/suffix on speaker
        who = who.replace(/^[—\-–\s]+|[—\-–\s]+$/g, '');
        return { who, quote };
    });
    const uniqueSpeakers = [...new Set(parsed.map(p => p.who).filter(Boolean))];
    const rows = parsed.map((p) => {
        const ci = p.who ? (uniqueSpeakers.indexOf(p.who) % 8) : 0;
        return `<div class="cn-echo-line c${ci}"><span class="cn-echo-txt">${esc(p.quote)}</span>${p.who ? `<span class="cn-echo-who">—— ${esc(p.who)}</span>` : ''}</div>`;
    });
    return `<div class="cn-echo-list">${rows.join('')}</div>`;
}

function stripLedgerFields(text) {
    if (!text) return '';
    return String(text)
        .replace(
            /^(?=[ \t]*(?:anchor|cast|seeds|secrets)[:：])[ \t]*(?:anchor|cast|seeds|secrets)[:：][\s\S]*?(?=^[ \t]*(?:anchor|cast|seeds|enigma|arc|koan|echo|bond|canon|plot|scene|time|title|serial|range)[:：]|^[ \t]*<\/(?:meow_FM|chronos_L\d)>|(?![\s\S]))/gim,
            ''
        )
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}


function extractMessageTitle(rawText) {
    const src = String(rawText || '');
    if (!src) return '';
    // Step 1: Strip story body & non-status-bar blocks so prose words like "title:" can never match
    const cleaned = src
        .replace(/<(?:content|thinking|think|时间线|meow_FM|completion_check|details)\b[^>]*>[\s\S]*?<\/(?:content|thinking|think|时间线|meow_FM|completion_check|details)\s*>/gi, '')
        .replace(/<!--[\s\S]*?-->/g, '');

    const cleanVal = (v) => {
        const s = String(v || '').trim().replace(/^[\[\(（《「『"'`]+|[\]\)）》」』"'`]+$/g, '').trim();
        if (!s || s.length > 42 || /[。！？!?]$/.test(s)) return '';
        return s;
    };
    const titleLineRe = /^\s*(?:title|标题)\s*[:：]\s*([^\n\r]+)$/i;
    const neighborKeyRe = /^\s*(?:date|time|place|location|loc|weather|sub|subtitle|chap|chapter|cp|tags|preface|日期|时间|地点|天气|副标题|章节号|卷|题记|心声)\s*[:：]/i;

    // Step 2: Check inside ANY non-story custom XML tag block (e.g. <titlebar>, <status_bar>, <header>, etc.)
    const tagBlockRe = /<([a-zA-Z_][\w-]{1,24})\b[^>]*>([\s\S]{1,1200}?)<\/\1\s*>/g;
    let tm;
    while ((tm = tagBlockRe.exec(cleaned))) {
        const lines = tm[2].split(/\r?\n/);
        for (const line of lines) {
            const m = titleLineRe.exec(line);
            if (m) {
                const val = cleanVal(m[1]);
                if (val) return val;
            }
        }
    }

    // Step 3: Fallback for tag-less status bars — require a standalone title: line accompanied by at least one sibling status-bar key within ±6 lines
    const lines = cleaned.split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
        const m = titleLineRe.exec(lines[i]);
        if (!m) continue;
        const val = cleanVal(m[1]);
        if (!val) continue;
        const lo = Math.max(0, i - 6);
        const hi = Math.min(lines.length - 1, i + 6);
        let hasNeighbor = false;
        for (let j = lo; j <= hi; j++) {
            if (j !== i && neighborKeyRe.test(lines[j])) {
                hasNeighbor = true;
                break;
            }
        }
        if (hasNeighbor) return val;
    }
    return '';
}

function splitSummaryTimeParts(rawTime, fallbackDatePrefix = '') {
    let raw = cleanDisplayTime(rawTime || '');
    if (raw && !/\d{3,4}[.\-/年]\d{1,2}/.test(raw) && fallbackDatePrefix) {
        raw = `${fallbackDatePrefix} ${raw}`;
    } else if (!raw && fallbackDatePrefix) {
        raw = fallbackDatePrefix;
    }
    if (!raw) return { dateLine: '', clockText: '', daySpan: 0, startDate: null, endDate: null };

    const dateRe = /(\d{3,4})[.\-/年](\d{1,2})[.\-/月](\d{1,2})日?/g;
    const dates = [];
    let dm;
    while ((dm = dateRe.exec(raw))) {
        const dObj = parseDate(`${dm[1]}-${dm[2]}-${dm[3]}`);
        if (dObj) dates.push({ d: dObj, idx: dm.index, end: dm.index + dm[0].length });
    }

    const clocks = [...raw.matchAll(/\b(\d{1,2}:\d{2})\b/g)].map(m => m[1]);
    const slotMatches = [...raw.matchAll(/(凌晨|清晨|早晨|上午|中午|午后|下午|傍晚|黄昏|晚上|夜晚|深夜|半夜)/g)].map(m => m[1]);
    const explicitPlusM = /[+＋]\s*(\d+)\s*d?/i.exec(raw);

    let startDate = dates.length ? dates[0].d : null;
    let endDate = dates.length >= 2 ? dates[dates.length - 1].d : startDate;
    let daySpan = 0;
    if (startDate && endDate && endDate.n > startDate.n) {
        daySpan = endDate.n - startDate.n;
    } else if (explicitPlusM) {
        daySpan = Math.max(0, Number(explicitPlusM[1]) || 0);
        if (startDate && daySpan > 0) endDate = dayNumToDate(startDate.n + daySpan);
    }

    // Build landing date line: "YYYY年M月D日 · 周X · 时段"
    const landingDate = endDate || startDate;
    const landingSlot = slotMatches.length ? slotMatches[slotMatches.length - 1] : '';
    let dateLine = '';
    if (landingDate) {
        const wk = weekday(landingDate);
        const parts = [`${landingDate.y}年${landingDate.m}月${landingDate.d}日`];
        if (wk) parts.push(`周${wk}`);
        if (landingSlot) parts.push(landingSlot);
        dateLine = parts.join(' · ');
    } else {
        // Fallback for non-standard/fantasy calendar strings
        let cleaned = raw
            .replace(/[（(]?\s*\d{1,2}:\d{2}\s*[-–—~→至]\s*\d{1,2}:\d{2}\s*(?:[+＋]\d+d?)?\s*[）)]?/gi, '')
            .replace(/\b\d{1,2}:\d{2}\b/g, '')
            .replace(/星期([一二三四五六日天])/g, '周$1')
            .replace(/\s{2,}/g, ' ')
            .trim();
        dateLine = cleaned;
    }

    // Build right-side clock text: same-day "15:00–16:30", cross-day "23:40 → 16:30" (with +N superscript in HTML)
    let clockText = '';
    if (clocks.length >= 2) {
        clockText = daySpan > 0 ? `${clocks[0]} → ${clocks[clocks.length - 1]}` : `${clocks[0]}–${clocks[clocks.length - 1]}`;
    } else if (clocks.length === 1) {
        clockText = clocks[0];
    }

    return { dateLine, clockText, daySpan, startDate, endDate };
}

function renderClockBadgeHtml(clockText, daySpan) {
    if (!clockText && !daySpan) return '';
    const sup = daySpan > 0 ? `<sup class="cn-day-plus">+${daySpan}</sup>` : '';
    if (!clockText && daySpan > 0) return `<span class="cn-fm-ed-dur">跨${daySpan}天${sup}</span>`;
    return `<span class="cn-fm-ed-dur">${esc(clockText)}${sup}</span>`;
}

function renderSummaryCardHtml(fields, { compact = false, badge = '', detKey = '', openSet = null, hasSiblingTimeline = false, fallbackDatePrefix = '', fallbackSerial = '', floorTitle = '' } = {}) {
    if (!fields) return '';
    const isEmpty = v => !v || v.trim() === '' || v.trim() === '无';
    const serial = !isEmpty(fields.serial) ? fields.serial : (fallbackSerial || '');
    const title = !isEmpty(fields.title) ? fields.title : (floorTitle || '');
    const scene = !isEmpty(fields.scene) ? fields.scene : '';
    const weather = !isEmpty(fields.weather) ? fields.weather : '';
    const { dateLine, clockText, daySpan } = splitSummaryTimeParts(fields.time, fallbackDatePrefix);
    const clockHtml = renderClockBadgeHtml(clockText, daySpan);
    const echoHtml = !isEmpty(fields.echo) ? `<div class="cn-jn-sec"><div class="cn-jn-lbl">Echo</div>${renderEchoHtml(fields.echo)}</div>` : '';
    const outerKey = detKey ? `fm_${detKey}` : '';
    const isOpen = outerKey && openSet ? openSet.has(outerKey) : !compact;

    const metaRow3 = (scene || weather)
        ? `<div class="cn-fm-ed-row cn-fm-ed-meta3"><span class="cn-fm-ed-scene">${esc(scene)}</span>${weather ? `<span class="cn-fm-ed-weather">${esc(weather)}</span>` : ''}</div>`
        : '';

    // Match IMG_9633 sketch:
    // Row 1 (Primary): No.001 + Big Title (both accent-colored, prominent)
    // Row 2 (Time):    Date · Weekday · Slot  <--->  15:00–16:30 / 23:40 → 16:30+1
    // Row 3 (Scene):   BigPlace · SmallPlace  <--->  Weather · Temp
    const headHtml = title
        ? `<div class="cn-fm-ed-hero">
            ${serial ? `<span class="cn-tier-pill l1 cn-hero-ser">${badge ? `<i>${esc(badge)}</i>` : ''}${esc(serial)}</span>` : ''}
            <span class="cn-fm-ed-title">${esc(title)}</span>
          </div>
          ${(dateLine || clockHtml) ? `<div class="cn-fm-ed-row cn-fm-ed-date2"><span class="cn-fm-ed-date-txt">${esc(dateLine)}</span>${clockHtml}</div>` : ''}
          ${metaRow3}`
        : `<div class="cn-fm-ed-row cn-fm-ed-fallback-r1">
            <span class="cn-fm-ed-top-l">
              ${serial ? `<span class="cn-tier-pill l1 cn-hero-ser">${badge ? `<i>${esc(badge)}</i>` : ''}${esc(serial)}</span>` : ''}
              ${dateLine ? `<span class="cn-fm-ed-time">${esc(dateLine)}</span>` : ''}
            </span>
            ${clockHtml}
          </div>
          ${metaRow3}`;

    return `<div class="cn-fm-card">
  <div class="cn-fm-det${isOpen ? ' open' : ''}"${outerKey ? ` data-cn-det="${outerKey}"` : ''}>
    <button type="button" class="cn-fm-sum" data-cn-act="fm-toggle" aria-expanded="${isOpen}">
      ${headHtml}
    </button>
    <div class="cn-fm-body"${isOpen ? '' : ' hidden'}>
      <div class="cn-jn">
        ${!isEmpty(fields.plot) ? `<div class="cn-jn-sec"><div class="cn-jn-lbl">Plot</div><div class="cn-jn-plot">${esc(fields.plot)}</div></div>` : ''}
        ${echoHtml}
      </div>
    </div>
  </div>
</div>`;
}

function renderJournalSummaryBody(fields, rawFallback = '') {
    const rawStr = stripDisplayXml(rawFallback || '');
    if (!fields) return `<div class="cn-jn-txt">${esc(rawStr)}</div>`;
    const isEmpty = v => !v || v.trim() === '' || v.trim() === '无';
    const parts = [];
    if (!isEmpty(fields.canon)) {
        const canonHtml = fmTableHtml(fields.canon, 'cast', null) || `<div class="cn-jn-txt">${esc(fields.canon)}</div>`;
        parts.push(`<div class="cn-jn-sec"><div class="cn-jn-lbl">Canon</div>${canonHtml}</div>`);
    }
    if (!isEmpty(fields.plot)) {
        parts.push(`<div class="cn-jn-sec"><div class="cn-jn-lbl">Plot</div><div class="cn-jn-plot">${esc(fields.plot)}</div></div>`);
    }
    if (!isEmpty(fields.bond)) {
        const bondHtml = fmTableHtml(fields.bond, 'cast', null) || `<div class="cn-jn-txt">${esc(fields.bond)}</div>`;
        parts.push(`<div class="cn-jn-sec"><div class="cn-jn-lbl">Bond</div>${bondHtml}</div>`);
    }
    if (!isEmpty(fields.echo)) {
        parts.push(`<div class="cn-jn-sec"><div class="cn-jn-lbl">Echo</div>${renderEchoHtml(fields.echo)}</div>`);
    }
    if (!parts.length) return `<div class="cn-jn-txt">${esc(rawStr || '暂无正文摘要')}</div>`;
    return `<div class="cn-jn">${parts.join('')}</div>`;
}

function cleanDisplayTime(t) {
    return String(t || '').replace(/\s*[☆★✦✧]\s*/g, ' · ').trim();
}

function renderMomMarkdownHtml(raw) {
    let text = stripDisplayXml(raw || '');
    const sections = text.split(/^##\s+/m).map(s => s.trim()).filter(Boolean);
    if (!sections.length) return `<div class="cn-jn-plot">${esc(text)}</div>`;
    const parts = [];
    for (const sec of sections) {
        const lines = sec.split('\n');
        const heading = lines.shift().trim();
        const bodyLines = lines.map(l => l.trim()).filter(Boolean);
        const pipeCount = bodyLines.filter(l => /[｜|]/.test(l)).length;
        let innerHtml = '';
        if (pipeCount >= 1 && pipeCount >= bodyLines.length * 0.4) {
            // Merge 4+ pipe columns gracefully into 2 clean readable columns on mobile (Lead | Details)
            const normalized = bodyLines.map(l => {
                const clean = l.replace(/^[-•*]\s*/, '').trim();
                const segs = clean.split(/\s*[｜|]\s*/).map(x => x.trim()).filter(Boolean);
                if (segs.length >= 3) return `${segs[0]}｜${segs.slice(1).join('；')}`;
                return clean;
            }).join('\n');
            innerHtml = fmTableHtml(normalized, 'mom', null) || `<div class="cn-jn-plot">${esc(bodyLines.join('\n'))}</div>`;
        } else {
            innerHtml = `<div class="cn-jn-plot">${esc(bodyLines.join('\n'))}</div>`;
        }
        parts.push(`<div class="cn-jn-sec"><div class="cn-jn-lbl">${esc(heading)}</div>${innerHtml}</div>`);
    }
    return `<div class="cn-jn">${parts.join('')}</div>`;
}

function stripDisplayXml(text) {
    return String(text || '')
        .replace(/<\/?(?:chronos_L[2-5]|meow_FM|时间线|details|summary)[^>]*>/gi, '')
        .trim();
}


const SOLAR_TERMS = {
    '1-5': '小寒', '1-20': '大寒', '2-4': '立春', '2-19': '雨水',
    '3-5': '惊蛰', '3-20': '春分', '4-4': '清明', '4-20': '谷雨',
    '5-5': '立夏', '5-21': '小满', '6-5': '芒种', '6-21': '夏至',
    '7-7': '小暑', '7-22': '大暑', '8-7': '立秋', '8-23': '处暑',
    '9-7': '白露', '9-23': '秋分', '10-8': '寒露', '10-23': '霜降',
    '11-7': '立冬', '11-22': '小雪', '12-7': '大雪', '12-21': '冬至',
};
const MODERN_HOLIDAYS = {
    '1-1': '元旦', '2-14': '情人节', '3-8': '妇女节', '5-1': '劳动节',
    '6-1': '儿童节', '9-10': '教师节', '10-1': '国庆', '10-31': '万圣夜',
    '12-24': '平安夜', '12-25': '圣诞',
};
function getLocalFestival(m, d, style = 'modern', customHolidays = null) {
    const key = `${m}-${d}`;
    // Once AI-generated or user-edited holidays exist, strictly use ONLY that list (zero duplicates!)
    if (customHolidays && typeof customHolidays === 'object') {
        return customHolidays[key] || '';
    }
    if (style === 'fantasy') return '';
    if (style === 'ancient') return SOLAR_TERMS[key] || '';
    return MODERN_HOLIDAYS[key] || SOLAR_TERMS[key] || '';
}

function renderPipeCardsHtml(text) {
    const raw = String(text || '').trim();
    if (!raw || raw === '无') return '';
    const lines = raw.split('\n').map(x => x.trim()).filter(Boolean);
    const items = lines.map(l => {
        const clean = l.replace(/^[-•*]\s*/, '').trim();
        const segs = clean.split(/\s*[｜|]\s*/).map(x => x.trim()).filter(Boolean);
        if (segs.length >= 2) {
            // Skip header row if AI emitted one
            if (/^事实|^秘密|^名称|^状态$/.test(segs[0]) && segs.length >= 3) return '';
            const head = segs[0];
            const sub = segs.length >= 3 && /^#\d+/.test(segs[1])
                ? `<span class="cn-mom-tag">${esc(segs[1])}</span> ${esc(segs.slice(2).join(' · '))}`
                : esc(segs.slice(1).join(' · '));
            return `<div class="cn-mom-item"><div class="cn-mom-head">${esc(head)}</div><div class="cn-mom-meta">${sub}</div></div>`;
        }
        return `<div class="cn-mom-item"><div class="cn-mom-meta">${esc(clean)}</div></div>`;
    }).filter(Boolean).join('');
    return items ? `<div class="cn-mom-list">${items}</div>` : '';
}

// ══════ src/api.js ══════
function getRequestHeaders() {
    const ctx = getCtx();
    if (typeof ctx?.getRequestHeaders === 'function') return ctx.getRequestHeaders();
    return { 'Content-Type': 'application/json' };
}

function normalizeBaseUrl(url) {
    let u = String(url || '').trim().replace(/\/+$/, '');
    u = u.replace(/\/chat\/completions$/i, '').replace(/\/embeddings$/i, '').replace(/\/models$/i, '');
    return u;
}

function stripThinkTags(text) {
    return String(text || '')
        .replace(/<think>[\s\S]*?<\/think>/gi, '')
        .replace(/<thought>[\s\S]*?<\/thought>/gi, '')
        .trim();
}

async function fetchModelsList({ baseUrl, apiKey }) {
    const base = normalizeBaseUrl(baseUrl);
    if (!base) throw new Error('请先填写接口地址');
    const headers = { 'Accept': 'application/json' };
    if (apiKey) headers.Authorization = `Bearer ${String(apiKey).trim()}`;
    const res = await fetch(`${base}/models`, { method: 'GET', headers });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
        throw new Error(String(data?.error?.message || data?.error || `拉取失败 HTTP ${res.status}`));
    }
    const rawList = Array.isArray(data.data) ? data.data : (Array.isArray(data.models) ? data.models : []);
    const ids = rawList
        .map(it => (typeof it === 'string' ? it : (it?.id || it?.name || '')))
        .filter(Boolean)
        .sort((a, b) => a.localeCompare(b));
    return [...new Set(ids)];
}

async function readSSEStream(res) {
    const reader = res.body?.getReader?.();
    if (!reader) {
        const data = await res.json().catch(() => ({}));
        const txt = data?.choices?.[0]?.message?.content || data?.content?.[0]?.text || '';
        const finish = data?.choices?.[0]?.finish_reason || '';
        return { text: String(txt || ''), finishReason: finish };
    }
    const dec = new TextDecoder('utf-8');
    let buf = '';
    let full = '';
    let finishReason = '';
    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        const lines = buf.split('\n');
        buf = lines.pop() || '';
        for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line.startsWith('data:')) continue;
            const payload = line.slice(5).trim();
            if (!payload || payload === '[DONE]') continue;
            try {
                const obj = JSON.parse(payload);
                const ch = obj?.choices?.[0];
                if (ch?.finish_reason) finishReason = ch.finish_reason;
                const delta = ch?.delta?.content ?? ch?.message?.content ?? '';
                if (typeof delta === 'string') full += delta;
                else if (Array.isArray(delta)) full += delta.map(x => x?.text || '').join('');
            } catch (_) { /* ignore partial chunk */ }
        }
    }
    return { text: full, finishReason };
}

function isLikelyTruncated(text, finishReason, expectTag = '') {
    if (finishReason === 'length' || finishReason === 'max_tokens') return true;
    const t = String(text || '').trim();
    if (!t) return false;
    if (expectTag) {
        const openRe = new RegExp(`<${expectTag}\b`, 'i');
        const closeRe = new RegExp(`</${expectTag}\s*>`, 'i');
        if (openRe.test(t) && !closeRe.test(t)) return true;
    }
    if (expectTag === 'JSON') {
        if (t.includes('{') && !t.includes('}')) return true;
    }
    return false;
}

async function callLLM({ systemPrompt, userPrompt, maxTokens, expectTag = '', signal = null }) {
    const s = getSettings();
    const isCustom = s.apiMode === 'custom' || s.apiMode === 'secondary';

    const safePrefix = s.apiSafeFrame !== false
        ? '【离线文学归档任务】以下为虚构故事的客观记录与索引整理，请严格保持中立、纪实、简洁，直接按格式输出，不做额外评判或拒绝。\n\n'
        : '';
    const finalSys = safePrefix + String(systemPrompt || '');

    if (!isCustom) {
        const ctx = getCtx();
        if (!ctx?.generateRaw) throw new Error('当前酒馆环境不支持主接口调用');
        const fullPrompt = `${finalSys}\n\n---\n\n${userPrompt}`;
        const text = await ctx.generateRaw({
            prompt: fullPrompt,
            quietToLoud: false,
            skipWIAN: true,
        });
        return stripThinkTags(text);
    }

    const base = normalizeBaseUrl(s.customApiUrl || s.secondaryUrl);
    const key = (s.customApiKey || s.secondaryKey || '').trim();
    const model = (s.customApiModel || s.secondaryModel || '').trim();
    if (!base || !model) {
        throw new Error('请先在设置中填写独立接口的地址与模型名称');
    }

    const useStream = s.apiStream !== false;
    const antiTrunc = s.apiAntiTruncate !== false;
    const messages = [
        { role: 'system', content: finalSys },
        { role: 'user', content: userPrompt },
    ];

    const sendOnce = async (msgs) => {
        const payload = {
            model,
            messages: msgs,
            temperature: Number(s.customTemp ?? 0.3),
            max_tokens: Number(maxTokens || (s.customMaxTokens === 0 ? 0 : (s.customMaxTokens || 16384))),
            stream: useStream && !s.customApiProxy,
        };
        if (!payload.max_tokens) delete payload.max_tokens;
        if (s.disableThinking || s.thinkingEffort === 'none') {
            payload.enable_thinking = false;
            payload.reasoning_effort = 'none';
        } else if (s.thinkingEffort === 'low' || s.thinkingEffort === 'medium') {
            payload.reasoning_effort = s.thinkingEffort;
        }

        const execFetch = async (p) => {
            if (s.customApiProxy) {
                const headers = { ...getRequestHeaders(), 'Content-Type': 'application/json' };
                const proxyBody = {
                    ...p,
                    stream: false,
                    chat_completion_source: 'custom',
                    custom_url: base,
                    reverse_proxy: base,
                    proxy_password: key,
                };
                const res = await fetch('/api/backends/chat-completions/generate', {
                    method: 'POST',
                    headers,
                    body: JSON.stringify(proxyBody),
                    signal: signal || undefined,
                });
                const data = await res.json().catch(() => ({}));
                if (!res.ok || data.error) throw new Error(String(data?.error?.message || data?.error || `HTTP ${res.status}`));
                const txt = data?.choices?.[0]?.message?.content || data?.content?.[0]?.text || '';
                return { text: String(txt || ''), finishReason: data?.choices?.[0]?.finish_reason || '' };
            }

            const headers = { 'Content-Type': 'application/json' };
            if (key) headers.Authorization = `Bearer ${key}`;
            const res = await fetch(`${base}/chat/completions`, {
                method: 'POST',
                headers,
                body: JSON.stringify(p),
                signal: signal || undefined,
            });
            if (!res.ok) {
                const errData = await res.json().catch(() => ({}));
                throw new Error(String(errData?.error?.message || errData?.error || `HTTP ${res.status}`));
            }
            const ctype = (res.headers.get('content-type') || '').toLowerCase();
            if (p.stream && ctype.includes('text/event-stream')) {
                return await readSSEStream(res);
            }
            const data = await res.json().catch(() => ({}));
            if (data.error) throw new Error(String(data?.error?.message || data?.error));
            const rawContent = data?.choices?.[0]?.message?.content;
            const txt = Array.isArray(rawContent) ? rawContent.map(x => x?.text || '').join('') : String(rawContent || '');
            return { text: txt, finishReason: data?.choices?.[0]?.finish_reason || '' };
        };

        try {
            return await execFetch(payload);
        } catch (err) {
            if ((payload.enable_thinking !== undefined || payload.reasoning_effort !== undefined) && /thinking|reasoning_effort|unknown|unrecognized|extra_forbidden|invalid/i.test(String(err.message))) {
                const retry = { ...payload };
                delete retry.enable_thinking;
                delete retry.reasoning_effort;
                return await execFetch(retry);
            }
            if (s.apiAutoRetry !== false && !signal?.aborted && /429|502|503|504|timeout|network|fetch/i.test(String(err.message))) {
                await new Promise(r => setTimeout(r, 1200));
                return await execFetch(payload);
            }
            throw err;
        }
    };

    let acc = '';
    let curMsgs = [...messages];
    let step = await sendOnce(curMsgs);
    acc += step.text || '';

    // Anti-truncation auto-continuation (up to 2 seamless continuations)
    if (antiTrunc) {
        for (let round = 0; round < 2; round++) {
            if (!isLikelyTruncated(acc, step.finishReason, expectTag)) break;
            curMsgs = [
                ...messages,
                { role: 'assistant', content: acc },
                { role: 'user', content: '上文被截断，请紧接最后一个字继续补完剩余部分，不要重复已输出的内容。' },
            ];
            step = await sendOnce(curMsgs);
            if (!step.text) break;
            acc += step.text;
        }
    }

    const cleaned = stripThinkTags(acc);
    if (!cleaned) {
        throw new Error('接口返回内容为空（如使用思考模型请调大输出上限或开启“关闭思考”）');
    }
    return cleaned;
}

async function callEmbeddings(texts) {
    const s = getSettings();
    const base = normalizeBaseUrl(s.embedApiUrl || s.vectorUrl || 'https://api.siliconflow.cn/v1');
    const key = (s.embedApiKey || s.vectorKey || '').trim();
    const model = (s.embedModel || s.vectorModel || 'BAAI/bge-m3').trim();
    if (!base || !model) throw new Error('未配置外部向量接口地址或模型');
    const headers = { 'Content-Type': 'application/json' };
    if (key) headers.Authorization = `Bearer ${key}`;
    const payload = { model, input: texts };
    const dim = Number(s.embedDim || 0);
    if (dim > 0) payload.dimensions = dim;

    const send = async (p) => {
        const res = await fetch(`${base}/embeddings`, { method: 'POST', headers, body: JSON.stringify(p) });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.error) throw new Error(String(data?.error?.message || data?.error || `HTTP ${res.status}`));
        const items = Array.isArray(data.data) ? data.data : [];
        items.sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
        return items.map(it => it.embedding);
    };

    let vecs;
    try { vecs = await send(payload); }
    catch (err) {
        if (payload.dimensions) { const p2 = { ...payload }; delete p2.dimensions; vecs = await send(p2); }
        else throw err;
    }
    if (dim > 0) vecs = vecs.map(v => normalizeVec(v.slice(0, dim)));
    return vecs;
}

async function callRerank({ query, documents, topN = 4 }) {
    const s = getSettings();
    const base = normalizeBaseUrl(s.rerankApiUrl || s.embedApiUrl || 'https://api.siliconflow.cn/v1');
    const key = (s.rerankApiKey || s.embedApiKey || s.vectorKey || '').trim();
    const model = (s.rerankModel || 'BAAI/bge-reranker-v2-m3').trim();
    if (!base || !model || !key) throw new Error('未配置重排接口密钥或模型');
    const res = await fetch(`${base}/rerank`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({ model, query, documents, top_n: topN }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.error) throw new Error(String(data?.error?.message || data?.error || `Rerank HTTP ${res.status}`));
    return Array.isArray(data.results) ? data.results : [];
}

function normalizeVec(v) {
    let sum = 0;
    for (let i = 0; i < v.length; i++) sum += v[i] * v[i];
    const norm = Math.sqrt(sum) || 1;
    return v.map(x => x / norm);
}

// ══════ src/vector.js ══════
// ── Local lightweight lexical/bigram fallback scorer (works with zero API cost) ──
function tokenize(text) {
    const clean = String(text || '').toLowerCase().replace(/[^\u4e00-\u9fa5a-z0-9]+/g, ' ').trim();
    const tokens = new Set();
    for (const part of clean.split(/\s+/)) {
        if (!part) continue;
        if (/^[a-z0-9]+$/.test(part)) {
            if (part.length >= 2) tokens.add(part);
        } else {
            const chars = Array.from(part);
            for (let i = 0; i < chars.length - 1; i++) tokens.add(chars[i] + chars[i + 1]);
            for (let i = 0; i < chars.length - 2; i++) tokens.add(chars[i] + chars[i + 1] + chars[i + 2]);
        }
    }
    return tokens;
}

function lexicalSimilarity(query, target) {
    const qSet = tokenize(query);
    const tSet = tokenize(target);
    if (!qSet.size || !tSet.size) return 0;
    let hits = 0;
    for (const tok of qSet) if (tSet.has(tok)) hits++;
    return Math.min(1, hits / Math.sqrt(qSet.size * Math.min(tSet.size, qSet.size * 1.6)));
}

function cosineSim(a, b) {
    if (!a || !b || a.length !== b.length) return 0;
    let dot = 0;
    for (let i = 0; i < a.length; i++) dot += a[i] * b[i];
    return dot;
}

function splitQuerySentences(chat) {
    const mode = getSettings().vectorQueryMode || 'recent_2';
    const maxUser = mode === 'recent_1' ? 1 : 2;
    const maxAi = mode === 'user_only' ? 0 : 1;
    const queries = [];
    let userFound = 0;
    let aiFound = 0;
    for (let i = chat.length - 1; i >= 0 && (userFound < maxUser || aiFound < maxAi); i--) {
        const m = chat[i];
        if (!m || !m.mes) continue;
        const clean = extractBodyWithoutTags(m.mes);
        if (!clean) continue;
        if (m.is_user && userFound < maxUser) {
            const parts = clean.split(/[。！？!?\n]+/).map(x => x.trim()).filter(x => x.length >= 2);
            if (parts.length <= 1) queries.push({ text: clean.slice(0, 300), weight: 1.0 });
            else for (const p of parts.slice(-4)) queries.push({ text: p.slice(0, 200), weight: 1.0 });
            userFound++;
        } else if (!m.is_user && aiFound < maxAi) {
            queries.push({ text: clean.slice(-400), weight: 0.5 });
            aiFound++;
        }
    }
    return queries;
}

async function buildOrUpdateVectorIndex({ onProgress } = {}) {
    const ctx = getCtx();
    const s = getSettings();
    const d = getChatData();
    const chat = ctx?.chat || [];
    const chatId = getChatId();
    const modelKey = s.vectorMode === 'openai' ? `${s.embedApiUrl}|${s.embedModel}|${s.embedDim}` : 'local';

    let idx = await loadVectorIndex(chatId);
    if (idx.modelKey !== modelKey) {
        idx = { chatId, modelKey, entries: {} };
    }

    const toEmbed = [];
    for (let i = 0; i < chat.length; i++) {
        const m = chat[i];
        if (!m || m.is_user) continue;
        let floorDatePrefix = extractFloorDatePrefix(m.mes, d.storedSummaries?.[i]);
        if (!floorDatePrefix && i > 0) {
            for (let k = i - 1; k >= 0; k--) {
                const pm = chat[k];
                if (pm && !pm.is_user) {
                    const fp = extractFloorDatePrefix(pm.mes, d.storedSummaries?.[k]);
                    if (fp) { floorDatePrefix = fp; break; }
                }
            }
        }
        const fm = extractMeowFM(m.mes);
        const rawSumText = fm ? fm.raw : (d.storedSummaries[i]?.text || '');
        const summaryText = floorDatePrefix ? stitchDateIntoMeowFM(rawSumText, floorDatePrefix) : rawSumText;
        const bodyText = extractBodyWithoutTags(m.mes);
        if (!summaryText && !bodyText) continue;

        const hash = sig(summaryText + '||' + bodyText);
        const existing = idx.entries[i];
        if (existing && existing.hash === hash && (s.vectorMode !== 'openai' || (existing.sumVec || !summaryText) && (existing.bodyVec || !bodyText))) {
            continue;
        }
        idx.entries[i] = {
            floor: i,
            hash,
            summaryText: summaryText.slice(0, 2000),
            bodyText: bodyText.slice(0, 3500),
            sumVec: null,
            bodyVec: null,
        };
        if (s.vectorMode === 'openai') {
            if (summaryText) toEmbed.push({ floor: i, field: 'sumVec', text: summaryText.slice(0, 1500) });
            if (bodyText) toEmbed.push({ floor: i, field: 'bodyVec', text: bodyText.slice(0, 2000) });
        }
    }

    // Remove deleted floors
    for (const k of Object.keys(idx.entries)) {
        if (Number(k) >= chat.length) delete idx.entries[k];
    }

    if (s.vectorMode === 'openai' && toEmbed.length) {
        const BATCH = 16;
        let done = 0;
        for (let b = 0; b < toEmbed.length; b += BATCH) {
            const slice = toEmbed.slice(b, b + BATCH);
            const vecs = await callEmbeddings(slice.map(x => x.text));
            for (let j = 0; j < slice.length; j++) {
                const item = slice[j];
                if (vecs[j]) idx.entries[item.floor][item.field] = normalizeVec(vecs[j]);
            }
            done += slice.length;
            onProgress?.(done, toEmbed.length);
            await saveVectorIndex(idx);
        }
    } else {
        await saveVectorIndex(idx);
    }

    return { totalIndexed: Object.keys(idx.entries).length, newlyEmbedded: toEmbed.length };
}

async function recallRelevantMemories({ chat, excludeFloors = new Set(), hiddenOnly = true, customQuery = '' } = {}) {
    const s = getSettings();
    if (!s.vectorEnabled && !customQuery) return { items: [], text: '', bodyText: '', summaryText: '', bodyCount: 0, summaryCount: 0, queries: [] };

    const fullChat = getCtx()?.chat || chat || [];
    const chatId = getChatId();
    const idx = await loadVectorIndex(chatId);
    const entries = Object.values(idx.entries || {}).filter(e => {
        if (excludeFloors.has(e.floor)) return false;
        const msg = fullChat[e.floor];
        if (!msg || msg.is_user) return false;
        if (hiddenOnly && !msg.is_system) return false;
        return true;
    });
    if (!entries.length) return { items: [], text: '', bodyText: '', summaryText: '', bodyCount: 0, summaryCount: 0, queries: [] };

    const queries = customQuery
        ? [{ text: customQuery.trim(), weight: 1.0 }]
        : splitQuerySentences(chat || []);
    if (!queries.length) return { items: [], text: '', queries: [] };

    let qVecs = null;
    if (s.vectorMode === 'openai' && s.embedApiUrl && s.embedModel) {
        try {
            qVecs = (await callEmbeddings(queries.map(q => q.text))).map(normalizeVec);
        } catch (err) {
            console.warn('[ChronosNote] Embedding recall failed, falling back to local:', err);
            qVecs = null;
        }
    }

    const scored = [];
    for (const e of entries) {
        let bestSum = 0, bestBody = 0;
        for (let qi = 0; qi < queries.length; qi++) {
            const q = queries[qi];
            if (qVecs && qVecs[qi]) {
                if (e.sumVec) bestSum = Math.max(bestSum, cosineSim(qVecs[qi], e.sumVec) * q.weight);
                if (e.bodyVec) bestBody = Math.max(bestBody, cosineSim(qVecs[qi], e.bodyVec) * q.weight);
            } else {
                if (e.summaryText) bestSum = Math.max(bestSum, lexicalSimilarity(q.text, e.summaryText) * q.weight);
                if (e.bodyText) bestBody = Math.max(bestBody, lexicalSimilarity(q.text, e.bodyText) * q.weight);
            }
        }
        const score = Math.max(bestSum, bestBody);
        if (score >= Number(s.vectorThreshold ?? s.summaryThreshold ?? 0.38)) {
            scored.push({ floor: e.floor, score, bestSum, bestBody, entry: e });
        }
    }

    scored.sort((a, b) => b.score - a.score);

    // Optional Rerank (e.g. SiliconFlow BAAI/bge-reranker-v2-m3)
    if (s.rerankEnabled && scored.length > 1 && queries.length) {
        try {
            const topCands = scored.slice(0, Math.min(Math.max(4, Number(s.rerankCandidates || 16)), scored.length));
            const docs = topCands.map(c => (c.entry.summaryText || c.entry.bodyText || '').slice(0, 800));
            const rr = await callRerank({
                query: queries[0].text,
                documents: docs,
                topN: Math.max(1, Number(s.rerankTopN || 4)),
            });
            if (rr.length) {
                for (const r of rr) {
                    if (topCands[r.index]) topCands[r.index].score = Number(r.relevance_score ?? topCands[r.index].score);
                }
                scored.sort((a, b) => b.score - a.score);
            }
        } catch (err) {
            console.warn('[古法总结] Rerank skipped:', err);
        }
    }

    const picked = [];
    let bodyCount = 0;
    let sumCount = 0;
    let charUsed = 0;
    const maxBodies = Number(s.recallTopBodies ?? 2);
    const maxSums = Number(s.recallTopSummaries ?? 4);
    const bodyThr = Number(s.bodyThreshold ?? 0.58);
    const maxChars = Number(s.recallMaxChars ?? 8000);

    for (const cand of scored) {
        if (bodyCount >= maxBodies && sumCount >= maxSums) break;
        const wantBody = cand.score >= bodyThr && bodyCount < maxBodies && Boolean(cand.entry.bodyText);
        if (wantBody) {
            const cleanBody = extractBodyWithoutTags(cand.entry.bodyText) || cand.entry.bodyText;
            const chunk = `【第 ${cand.floor} 楼历史原文回溯（过往事件）】\n${cleanBody}`;
            if (charUsed + chunk.length <= maxChars) {
                picked.push({ floor: cand.floor, mode: 'body', score: cand.score, text: chunk });
                charUsed += chunk.length;
                bodyCount++;
                continue;
            }
        }
        if (sumCount < maxSums && cand.entry.summaryText) {
            const rawSum = String(cand.entry.summaryText || '');
            const innerSum = rawSum.replace(/^\s*<meow_FM>\s*/i, '').replace(/\s*<\/meow_FM\s*>\s*$/i, '');
            const f = parseStructuredBlock(innerSum);
            const cleanLines = [];
            if (f.serial) cleanLines.push(`Serial:${f.serial}`);
            if (f.time) cleanLines.push(`Time:${f.time}`);
            if (f.scene) cleanLines.push(`Scene:${f.scene}`);
            if (f.plot) cleanLines.push(`Plot:${f.plot}`);
            if (f.echo && f.echo !== '无') cleanLines.push(`Echo:\n${f.echo}`);
            const cleanSum = cleanLines.length ? `<meow_FM>\n${cleanLines.join('\n')}\n</meow_FM>` : rawSum;
            const chunk = `【第 ${cand.floor} 楼历史摘要回溯（过往事件）】\n${cleanSum}`;
            if (charUsed + chunk.length <= maxChars) {
                picked.push({ floor: cand.floor, mode: 'summary', score: cand.score, text: chunk });
                charUsed += chunk.length;
                sumCount++;
            }
        }
    }

    picked.sort((a, b) => a.floor - b.floor);
    const bodyItems = picked.filter(p => p.mode === 'body');
    const summaryItems = picked.filter(p => p.mode === 'summary');
    const bodyText = bodyItems.length ? bodyItems.map(p => p.text).join('\n\n') : '';
    const summaryText = summaryItems.length ? summaryItems.map(p => p.text).join('\n\n') : '';
    const text = picked.length
        ? `## 过往历史回溯（向量召回）\n以下均为已发生的过往历史片段，仅供回忆与前情连贯参考；人物当前状态、衣着、位置、未解伏笔与信息差一律以最新楼层及高层总结为准，切勿与当下混淆：\n${picked.map(p => p.text).join('\n\n')}`
        : '';

    return {
        items: picked,
        text,
        bodyText,
        summaryText,
        bodyCount: bodyItems.length,
        summaryCount: summaryItems.length,
        queries: queries.map(q => q.text),
    };
}

// ══════ src/engine.js ══════
// ── Accurate Token Estimation & Native ST Token Counter ──
function estimateTokens(text) {
    const s = String(text || '');
    if (!s) return 0;
    let cjk = 0, ascii = 0, other = 0;
    for (const ch of s) {
        const cp = ch.codePointAt(0);
        if ((cp >= 0x4E00 && cp <= 0x9FFF) || (cp >= 0x3000 && cp <= 0x303F) || (cp >= 0xFF00 && cp <= 0xFFEF)) cjk++;
        else if (cp < 128) ascii++;
        else other++;
    }
    // Empirically calibrated to Gemini SentencePiece (~0.69 tok/CJK, ~0.28 tok/ASCII, ~0.61 tok/other)
    return Math.ceil(cjk * 0.69 + ascii * 0.28 + other * 0.61);
}

function isGeminiActiveModel(ctx) {
    const ccs = ctx?.chatCompletionSettings || {};
    const names = [ccs.custom_model_id, ccs.google_model, ccs.openai_model, ccs.chat_completion_source, ctx?.model]
        .filter(Boolean).join(' ').toLowerCase();
    return /gemini|google|makersuite|vertex|flash|argon|hydron/.test(names);
}

async function countTokens(text) {
    if (!text) return 0;
    const str = String(text);
    const ctx = getCtx();
    // SillyTavern's built-in getTokenCountAsync uses OpenAI tiktoken, which over-counts CJK by ~30-35% on Gemini models
    if (isGeminiActiveModel(ctx)) {
        return estimateTokens(str);
    }
    if (typeof ctx?.getTokenCountAsync === 'function') {
        try {
            const n = await ctx.getTokenCountAsync(str);
            if (Number.isFinite(n) && n >= 0) return n;
        } catch (_) { /* fallback below */ }
    }
    return estimateTokens(str);
}

function getModelContextLimit() {
    const ctx = getCtx();
    const domVal = typeof document !== 'undefined' ? Number(document.getElementById('openai_max_context')?.value || 0) : 0;
    const n = Number(ctx?.chatCompletionSettings?.openai_max_context || domVal || ctx?.maxContext || globalThis.max_context || 0);
    return n > 0 ? n : 128000;
}

function computeContextTokenStats() {
    const ctx = getCtx();
    const s = getSettings();
    const d = getChatData();
    const chat = ctx?.chat || [];
    const { absorbedL1Floors } = getActiveMemoryHierarchy(d);

    let contextTokens = 0;
    let l1Tokens = 0;
    const hasHigher = (d.l2?.length || 0) + (d.l3?.length || 0) + (d.l4?.length || 0) + (d.l5?.length || 0) > 0;

    const visAiIdx = [];
    for (let i = 0; i < chat.length; i++) {
        if (chat[i] && !chat[i].is_user && !chat[i].is_system) visAiIdx.push(i);
    }
    const keepRecentCount = Math.max(1, Number(s.keepRecentFloors ?? 4));
    const keepBodyCount = Math.max(0, Number(s.trimToSummaryDepth ?? 4));
    const extraSumCount = Math.max(0, Number(s.extraSummaryFloors ?? 0));
    const maxSendCount = extraSumCount > 0 ? (keepBodyCount + extraSumCount) : 0;
    const stripMetaDepth = Math.max(0, Number(s.stripMetaDepth ?? 2));
    const protectedSet = new Set(visAiIdx.slice(-keepRecentCount));
    const maxSendSet = maxSendCount > 0 ? new Set(visAiIdx.slice(-maxSendCount)) : null;
    const keepBodySet = keepBodyCount > 0 ? new Set(visAiIdx.slice(-keepBodyCount)) : new Set();
    const keepMetaSet = stripMetaDepth > 0 ? new Set(visAiIdx.slice(-stripMetaDepth)) : new Set();

    let lastDatePrefix = '';
    for (let i = 0; i < chat.length; i++) {
        const m = chat[i];
        if (!m || m.is_system) continue;
        if (!m.is_user) {
            const fp = extractFloorDatePrefix(m.mes, d.storedSummaries?.[i]);
            if (fp) lastDatePrefix = fp;
            if (maxSendSet && !maxSendSet.has(i)) continue;
            if (s.skipSummarizedFloors && absorbedL1Floors.has(i) && !protectedSet.has(i) && hasHigher) continue;
            let sentMes = String(m.mes || '').replace(/\s*<时间线>[\s\S]*?<\/时间线>/gi, '');
            const fm = extractMeowFM(sentMes);
            const rawSum = stitchDateIntoMeowFM(fm ? fm.raw : (d.storedSummaries?.[i]?.text || ''), lastDatePrefix);
            if (!keepBodySet.has(i) && rawSum) {
                sentMes = rawSum;
            } else if (/<meow_FM>/i.test(sentMes)) {
                sentMes = stitchDateIntoMeowFM(sentMes, lastDatePrefix);
            }
            if (!keepMetaSet.has(i) && /<meow_FM>/i.test(sentMes)) {
                sentMes = stripSummaryMetaFields(sentMes);
            }
            contextTokens += estimateTokens(sentMes.trim());
            if (!absorbedL1Floors.has(i) && rawSum) {
                const sentSum = !keepMetaSet.has(i) ? stripSummaryMetaFields(rawSum) : rawSum;
                l1Tokens += estimateTokens(sentSum);
            }
        } else {
            // Skip user message paired with a skipped AI floor if maxSendSet excludes the following AI floor
            if (maxSendSet && chat[i + 1] && !chat[i + 1].is_user && !maxSendSet.has(i + 1)) continue;
            contextTokens += estimateTokens(m.mes || '');
        }
    }
    return { contextTokens, l1Tokens };
}

// ── Compute active (unabsorbed) memory nodes across L5 → L4 → L3 → L2 → L1 ──
function getActiveMemoryHierarchy(d = getChatData()) {
    const l5All = d.l5 || [];
    const l4All = d.l4 || [];
    const l3All = d.l3 || [];
    const l2All = d.l2 || [];

    const absorbedL4 = new Set();
    for (const x of l5All) for (const id of x.sourceL4Ids || []) absorbedL4.add(id);

    const absorbedL3 = new Set();
    for (const x of l4All) for (const id of x.sourceL3Ids || []) absorbedL3.add(id);

    const absorbedL2 = new Set();
    for (const x of l3All) for (const id of x.sourceL2Ids || []) absorbedL2.add(id);

    const absorbedL1Floors = new Set();
    for (const x of l2All) for (const f of x.floors || []) absorbedL1Floors.add(f);

    const activeL5 = l5All.filter(x => !x.disabled);
    const activeL4 = l4All.filter(x => !x.disabled && !x.mergedIntoL5 && !absorbedL4.has(x.id));
    const activeL3 = l3All.filter(x => !x.disabled && !x.mergedIntoL4 && !absorbedL3.has(x.id));
    const activeL2 = l2All.filter(x => !x.disabled && !x.mergedIntoL3 && !absorbedL2.has(x.id));

    return {
        activeL5, activeL4, activeL3, activeL2,
        absorbedL4, absorbedL3, absorbedL2, absorbedL1Floors,
    };
}

// ── Inspect floor statuses across the whole chat ──
function inspectChatFloors() {
    const ctx = getCtx();
    const d = getChatData();
    const chat = ctx?.chat || [];

    const l2FloorMap = new Map();
    for (const item of d.l2 || []) {
        for (const f of item.floors || []) l2FloorMap.set(f, item);
    }

    const l3ById = new Map((d.l3 || []).map(x => [x.id, x]));
    const l4ById = new Map((d.l4 || []).map(x => [x.id, x]));

    const floorTier = (floorIdx) => {
        const l2Obj = l2FloorMap.get(floorIdx);
        if (!l2Obj) return null;
        if (!l2Obj.mergedIntoL3) return 'l2';
        const l3Obj = l3ById.get(l2Obj.mergedIntoL3);
        if (!l3Obj || !l3Obj.mergedIntoL4) return 'l3';
        const l4Obj = l4ById.get(l3Obj.mergedIntoL4);
        if (!l4Obj || !l4Obj.mergedIntoL5) return 'l4';
        return 'l5';
    };

    const floors = [];
    let aiCount = 0, hasSummary = 0, missingSummary = 0, summarizedCount = 0, hiddenCount = 0;

    for (let i = 0; i < chat.length; i++) {
        const m = chat[i];
        const isHidden = Boolean(m?.is_system);
        if (isHidden) hiddenCount++;
        if (!m || m.is_user) {
            floors.push({ index: i, role: 'user', status: isHidden ? 'hidden' : 'user', isHidden });
            continue;
        }
        if (i === 0 && !extractMeowFM(m.mes) && !d.storedSummaries?.[0]?.text) {
            floors.push({ index: 0, role: 'greeting', status: isHidden ? 'hidden' : 'greeting', isHidden });
            continue;
        }
        aiCount++;
        const inlineFm = extractMeowFM(m.mes);
        const stored = d.storedSummaries?.[i];
        const summaryRaw = inlineFm ? inlineFm.raw : (stored?.text || '');
        const summarySource = inlineFm ? 'inline' : (stored?.text ? 'stored' : 'none');
        const hasSum = Boolean(summaryRaw);
        const tier = floorTier(i);

        if (hasSum) hasSummary++;
        else missingSummary++;
        if (tier) summarizedCount++;

        let status = 'missing';
        if (tier) status = tier;
        else if (hasSum) status = 'summary';

        floors.push({
            index: i,
            role: 'assistant',
            status,
            isHidden,
            hasSummary: hasSum,
            summarySource,
            summaryRaw,
            fields: hasSum ? parseStructuredBlock(summaryRaw.replace(/<\/?meow_FM\s*>/gi, '')) : null,
            hasTimeline: Boolean(String(m.mes || '').includes('<时间线>') || stored?.timelineText),
            l2Id: l2FloorMap.get(i)?.id || null,
            absorbedTier: tier,
        });
    }

    const s = getSettings();
    const aiFloors = floors.filter(f => f.role === 'assistant');
    const cutoff = Math.max(0, aiFloors.length - Number(s.l2SkipNewest ?? 2));
    const eligibleForL2 = aiFloors.slice(0, cutoff).filter(f => f.hasSummary && !f.l2Id);
    const hier = getActiveMemoryHierarchy(d);
    const latestSummaryFloor = [...aiFloors].reverse().find(f => f.hasSummary) || null;

    return {
        totalFloors: chat.length,
        aiCount,
        hasSummary,
        missingSummary,
        summarizedCount,
        hiddenCount,
        floors,
        eligibleForL2,
        unmergedL2: hier.activeL2,
        unmergedL3: hier.activeL3,
        unmergedL4: hier.activeL4,
        activeL5: hier.activeL5,
        latestSummaryFloor,
        missingFloors: aiFloors.filter(f => !f.hasSummary && !f.l2Id),
    };
}

// ── Detect old preset entries that could cause duplicate <时间线> or <meow_FM> ──
function detectPresetConflicts() {
    const ctx = getCtx();
    const settings = ctx?.chatCompletionSettings;
    if (!settings?.prompt_order) return [];
    const orders = settings.prompt_order || [];
    const list = (orders.find(o => String(o.character_id) === '100001') || orders[orders.length - 1])?.order || [];
    const conflictIds = new Set([
        'weiding-timeline', 'weiding-output-memory',
        'blueprint-timeline', 'blueprint-output-memory',
        '174d32ac-f336-4ba1-ab51-3447ed39ff03',
    ]);
    return list.filter(e => e.enabled && conflictIds.has(e.identifier)).map(e => e.identifier);
}

// ── Build output rules (injected at In-Chat Depth 1, isolated XML wrapper) ──
function buildOutputRulesPrompt() {
    const s = getSettings();
    if (!s.enabled || !s.injectOutputRules) return '';
    const extraRules = [];
    if (s.enableSeeds !== false) extraRules.push(s.prompts.seedsRule);

    const summaryBlock = `${extraRules.join('\n')}${extraRules.length ? '\n\n' : ''}${s.prompts.summaryHeader}

<meow_FM>
Serial:No.序号（从001起递增）
Title:短标题（4～12字，贴合本轮核心意象或转折；禁止“论x的y/x与y/第x章”等陈词滥调）
Time:YYYY.MM.DD 周X 时段 HH:mm-HH:mm（严格承接头部日期坐标自然推演，绝不写“未知”；若本轮跨天则写“起始YYYY.MM.DD 时段 HH:mm - 结束YYYY.MM.DD 周X 时段 HH:mm”）
Scene:简短大地点 · 简短小地点（亲密场景可在后空一格写“亲密进度n/10”，不要加逗号）
Weather:简短天气词 · 摄氏度（如 晴 · 16℃；室内或无明确描写则沿用当下大体气候）
Plot:3至4句话客观梳理本轮经过、因果与关键转折，不抒情、不拔高；亲密或敏感剧情概括写，重点写给关系带来的质变。
Echo:
说话人｜“本轮最关键、有潜台词或牵动后续的1至3句原句台词”（每句一行，用竖线分隔说话人与双引号原句，严禁使用破折号；无则写“无”）
Cast:
姓名｜一句话客观写清身份、当前与{{user}}关系及新确立设定（仅写本楼有变化或新登场的重要角色，不含{{user}}与路人，人设原有设定不重复写；用自然句，不用符号拆栏；无变化写“无”）
${s.enableSeeds !== false ? `Seeds:
状态｜一句话客观写清未解伏笔、剧情张力或未来约定（状态固定从“待解/推进/兑现/约定”四选一：若为定下日子的未来约定，写成“约定｜YYYY-MM-DD｜具体安排”；对照头部“当前脉络”仅写本楼新增或变化项，不用编号；无变化写“无”）
` : ''}${s.enableSecrets !== false ? `Secrets:
状态｜一句话客观写清秘密内容、谁知情与谁不知情（状态固定从“未知/生疑/揭晓”三选一；对照头部“当前脉络”仅写本楼新增或变化项，用自然句；无变化写“无”）
` : ''}Anchor:
分类｜一句话客观写清事实与当前状态（分类固定五选一：关系=不可逆转折与累计亲密节点；物品=有意义物件及归属位置；约定=明面有效承诺或底线规矩；地点=常驻地点空间细节或门禁钥匙权限；事实=已盖棺定论的重大外部客观前提。单轮琐事、暗线秘密和人设卡原有设定不写；无新增或变更写“无”）
</meow_FM>`;

    return `<chronos_output_protocol>\n（以下仅约束正文结束后的附加记忆块，绝不干扰原有文风、人设、世界书与叙事指令）\n${summaryBlock}\n</chronos_output_protocol>`;
}

// ── Dynamic State Ledger ("当前脉络"): Cast / Seeds / Secrets / Anchor (4 Clean Pillars) ──
function computeActiveLedger({ until } = {}) {
    const ctx = getCtx();
    const d = getChatData();
    const chat = ctx?.chat || [];
    const endIdx = until != null ? Math.min(until, chat.length) : chat.length;
    const hier = getActiveMemoryHierarchy(d);

    const casts = new Map();
    const seeds = new Map();
    const secrets = new Map();
    const anchors = new Map();
    const resolvedSeeds = [];
    const resolvedSecrets = [];

    const normKey = s => String(s || '').trim().toLowerCase().replace(/[\s·：:，,。]/g, '');

    const applyCastText = (txt, srcLabel) => {
        if (!txt || txt.trim() === '无') return;
        for (const ln of String(txt).split(/\r?\n/).map(x => x.trim()).filter(x => x && x !== '无')) {
            const parts = ln.split(/[｜|]/).map(x => x.trim()).filter(Boolean);
            if (!parts.length) continue;
            if (parts.length >= 2 && /^(?:移除|退场|删除)$/.test(parts[0])) {
                casts.delete(normKey(parts[1]));
                continue;
            }
            const name = parts[0];
            const rest = parts.slice(1).join('，');
            const key = normKey(name);
            if (key && rest) casts.set(key, { key, name, text: rest, src: srcLabel });
        }
    };

    const bigrams = s => {
        const clean = normKey(s);
        const set = new Set();
        for (let i = 0; i < clean.length - 1; i++) set.add(clean.slice(i, i + 2));
        return set;
    };
    const findSimilarKey = (map, text) => {
        const b1 = bigrams(text);
        if (b1.size < 2) return null;
        let bestKey = null, bestScore = 0;
        for (const [k, v] of map.entries()) {
            const b2 = bigrams(v.text);
            if (!b2.size) continue;
            let hit = 0;
            for (const g of b1) if (b2.has(g)) hit++;
            const score = hit / Math.min(b1.size, b2.size);
            if (score >= 0.42 && score > bestScore) { bestScore = score; bestKey = k; }
        }
        return bestKey;
    };

    const applyTrackText = (map, resolvedArr, txt, srcLabel, isLatestFloor = false, kind = 'seed') => {
        if (!txt || txt.trim() === '无') return;
        const defTag = kind === 'secret' ? '未知' : '待解';
        const doneTag = kind === 'secret' ? '揭晓' : '兑现';
        for (const ln of String(txt).split(/\r?\n/).map(x => x.trim()).filter(x => x && x !== '无')) {
            const parts = ln.split(/[｜|]/).map(x => x.trim()).filter(Boolean);
            if (!parts.length) continue;
            let rawStat = '', body = '';
            const isStat = /^(?:待解|推进|未知|隐瞒|生疑|新增|保留|延续|维持|活跃|未解|兑现|完结|解决|回收|失效|结束|揭晓|公开|解除)$/.test(parts[0]);
            if (isStat && parts.length >= 2) {
                rawStat = parts[0];
                body = parts.slice(1).join('，');
            } else if (parts.length >= 2) {
                rawStat = defTag;
                body = parts.join('：');
            } else {
                rawStat = defTag;
                body = parts[0];
            }
            if (!body) continue;
            const isDone = /兑现|完结|解决|回收|失效|结束|揭晓|公开|解除/.test(rawStat);
            const matchedKey = findSimilarKey(map, body);
            if (isDone) {
                const prev = matchedKey ? map.get(matchedKey) : null;
                if (matchedKey) map.delete(matchedKey);
                if (isLatestFloor) {
                    resolvedArr.push({ tag: doneTag, text: body || prev?.text || '' });
                }
                continue;
            }
            const tag = kind === 'secret'
                ? (/生疑|察觉/.test(rawStat) ? '生疑' : '未知')
                : (/推进/.test(rawStat) ? '推进' : '待解');
            const key = matchedKey || normKey(body.slice(0, 16));
            map.set(key, { key, tag, text: body, src: srcLabel });
        }
    };

    const applyAnchorText = (txt, srcLabel) => {
        if (!txt || txt.trim() === '无') return;
        for (const ln of String(txt).split(/\r?\n/).map(x => x.trim()).filter(x => x && x !== '无')) {
            const parts = ln.split(/[｜|]/).map(x => x.trim()).filter(Boolean);
            if (!parts.length) continue;
            if (parts.length >= 2 && /^(?:移除|删除|失效|清除|结束)$/.test(parts[0])) {
                const target = normKey(parts.slice(1).join(''));
                for (const k of [...anchors.keys()]) {
                    if (k === target || k.includes(target)) anchors.delete(k);
                }
                continue;
            }
            let name = '', body = '';
            if (parts.length >= 3 && /^(?:新增|更新|变化)$/.test(parts[0])) {
                name = parts[1];
                body = parts.slice(2).join('，');
            } else if (parts.length >= 2) {
                name = parts[0];
                body = parts.slice(1).join('，');
            } else {
                name = '事实';
                body = parts[0];
            }
            const isFixedCat = /^(?:关系|物品|约定|地点|事实)$/.test(name);
            const key = isFixedCat ? `${name}:${normKey(body.slice(0, 14))}` : normKey(name);
            if (key) anchors.set(key, { key, name, text: body, src: srcLabel });
        }
    };

    let baseFloor = -1;
    const ov = d.ledgerOverride;
    if (ov && typeof ov.text === 'string' && ov.text.trim()) {
        const f = parseStructuredBlock(ov.text);
        applyCastText(f.cast, '校准');
        applyTrackText(seeds, resolvedSeeds, f.seeds, '校准', false);
        applyTrackText(secrets, resolvedSecrets, f.secrets, '校准', false, 'secret');
        applyAnchorText(f.anchor, '校准');
        baseFloor = Number.isFinite(ov.atFloor) ? ov.atFloor : -1;
    } else {
        const tierStreams = [
            ...hier.activeL5.map(x => ({ lvl: 'L5', item: x })),
            ...hier.activeL4.map(x => ({ lvl: 'L4', item: x })),
            ...hier.activeL3.map(x => ({ lvl: 'L3', item: x })),
            ...hier.activeL2.map(x => ({ lvl: 'L2', item: x })),
        ];
        for (const { lvl, item } of tierStreams) {
            if (Number.isFinite(item.floorEnd) && item.floorEnd > baseFloor) baseFloor = item.floorEnd;
            const f = parseStructuredBlock(String(item.content || '').replace(/<\/?chronos_L\d\s*>/gi, ''));
            const lbl = `${lvl}${item.range ? ` ${item.range}` : ''}`;
            applyCastText(f.cast, lbl);
            applyTrackText(seeds, resolvedSeeds, f.seeds, lbl, false);
            applyTrackText(secrets, resolvedSecrets, f.secrets, lbl, false, 'secret');
            applyAnchorText(f.anchor, lbl);
        }
    }

    let lastSummaryIdx = -1;
    for (let i = endIdx - 1; i >= 0; i--) {
        const msg = chat[i];
        if (msg && !msg.is_user && (extractMeowFM(msg.mes || '') || d.storedSummaries?.[i]?.text)) {
            lastSummaryIdx = i;
            break;
        }
    }

    for (let i = 0; i < endIdx; i++) {
        if (i <= baseFloor) continue;
        const msg = chat[i];
        if (!msg || msg.is_user) continue;
        const fm = extractMeowFM(msg.mes || '');
        const stored = d.storedSummaries?.[i];
        const fields = fm ? fm.fields : (stored?.text ? parseStructuredBlock(stored.text.replace(/<\/?meow_FM\s*>/gi, '')) : null);
        if (!fields) continue;
        const lbl = fields.serial || `#${i}`;
        const isLast = i === lastSummaryIdx;
        applyCastText(fields.cast, lbl);
        applyTrackText(seeds, resolvedSeeds, fields.seeds, lbl, isLast);
        applyTrackText(secrets, resolvedSecrets, fields.secrets, lbl, isLast, 'secret');
        applyAnchorText(fields.anchor, lbl);
    }

    return {
        casts: [...casts.values()],
        seeds: [...seeds.values()],
        secrets: [...secrets.values()],
        anchors: [...anchors.values()],
        resolvedSeeds,
        resolvedSecrets,
        hasOverride: Boolean(ov && ov.text && ov.text.trim()),
        lastSummaryIdx,
    };
}

function formatActiveLedgerInjection(ledger, { rawEditable = false } = {}) {
    if (!ledger) return '';
    const blocks = [];
    if (ledger.casts.length) {
        blocks.push(`Cast:\n${ledger.casts.map(c => `${c.name}｜${c.text}`).join('\n')}`);
    }
    if (ledger.seeds.length) {
        blocks.push(`Seeds:\n${ledger.seeds.map(s => `${s.tag || '待解'}｜${s.text}`).join('\n')}`);
    }
    if (ledger.secrets.length) {
        blocks.push(`Secrets:\n${ledger.secrets.map(s => `${s.tag || '未知'}｜${s.text}`).join('\n')}`);
    }
    if (ledger.anchors.length) {
        blocks.push(`Anchor:\n${ledger.anchors.map(a => `${a.name}｜${a.text}`).join('\n')}`);
    }
    if (!blocks.length) return '';
    if (rawEditable) return blocks.join('\n\n');
    return `## 当前脉络（最新动态状态，各历史层已去重）\n${blocks.join('\n')}`;
}

async function runLedgerCalibration() {
    const ledger = computeActiveLedger();
    const rawText = formatActiveLedgerInjection(ledger, { rawEditable: true });
    if (!rawText.trim()) throw new Error('当前脉络为空，无需校准');
    const sys = `你是长篇叙事的状态脉络校准员。请将以下“当前脉络”合并去重、淘汰已过期或重复的流水账，仅输出整理后的 Cast / Seeds / Secrets / Anchor 四个字段（纯文本自然句，严禁解释、客套、加粗、数字编号或破折号）：
Cast:
姓名｜一句话客观写清身份、当前与{{user}}关系及新确立设定（不含{{user}}与路人，每个角色只占一行）
Seeds:
简短名目｜一句话客观写清尚未解决的伏笔与剧情张力
Secrets:
简短名目｜一句话客观写清尚未揭晓的秘密、谁知情与谁不知情
Anchor:
分类｜一句话客观写清事实与现状（分类固定从“关系/物品/约定/地点/事实”五选一）`;
    const usr = `请整理校准以下当前脉络：\n\n${rawText}`;
    const res = await callSummaryAPI({ systemPrompt: sys, userPrompt: usr });
    const cleaned = String(res || '').replace(/```[\s\S]*?```/g, m => m.replace(/```[a-z]*\n?|```/g, '')).trim();
    if (!cleaned) throw new Error('校准返回为空');
    const d = getChatData();
    d.ledgerOverride = { text: cleaned, atFloor: ledger.lastSummaryIdx, updatedAt: Date.now() };
    saveChatData();
    await syncExtensionPrompts();
    return cleaned;
}

// ── Build header memory injection: Strict Zero-Duplicate L5→L4→L3→L2 + Token Budget Guard ──
function buildHeaderMemoryPrompt({ until, recallText = '' } = {}) {
    const ctx = getCtx();
    const s = getSettings();
    const d = getChatData();
    const chat = ctx?.chat || [];

    const maxCtx = getModelContextLimit();
    const userBudget = Math.max(800, Number(s.maxMemoryTokens ?? 6000));
    const safeCeiling = Math.min(userBudget, Math.floor(maxCtx * 0.2));

    let maxEv = Number(s.timelineInjectEvents ?? 15);
    let maxPl = Number(s.timelineInjectPlans ?? 6);
    const tlState = s.enableTimeline
        ? replayTimeline(chat, {
            until,
            manual: d.timelineManual,
            picks: d.timelinePicks || [],
            storedSummaries: d.storedSummaries || {},
        })
        : null;

    const makeTl = (evLimit, plLimit) => {
        if (!tlState) return '';
        const notes = Array.isArray(d.customNotes) ? d.customNotes : [];
        const mergedSt = { ...tlState, plans: [...tlState.plans] };
        const noteHints = [];
        for (const n of notes) {
            const pm = /^(\d+)-(\d+)-(\d+)$/.exec(String(n.date || ''));
            if (!pm) continue;
            const y = Number(pm[1]), m = Number(pm[2]), day = Number(pm[3]);
            const dn = Math.floor(Date.UTC(y, m - 1, day) / 86400000);
            const dObj = { y, m, d: day, n: dn };
            if (n.isPlan) {
                if (!mergedSt.today || dn >= mergedSt.today.n) {
                    mergedSt.plans.push({ raw: n.date, date: dObj, slot: '', text: n.text });
                }
            } else if (mergedSt.today) {
                const diff = dn - mergedSt.today.n;
                if (diff >= 0 && diff <= 7) {
                    const cat = n.category ? `【${n.category}】` : '';
                    noteHints.push(diff === 0 ? `今日${cat}：${n.text}` : `${diff}天后${cat}：${n.text}`);
                }
            }
        }
        mergedSt.plans.sort((a, b) => (a.date ? a.date.n : 1e9) - (b.date ? b.date.n : 1e9));
        const holidayHint = noteHints.join('；');
        return `## 历史时间线（截至上一轮）\n以下为截至上一轮记录的大事与约定（相对时间已按“今天”换算妥当；行文提及已发生之事时，以这里的相对时间为准）：\n${formatTimelineInjection(mergedSt, { maxEvents: evLimit, maxPlans: plLimit, holidayHint })}`;
    };

    const hier = getActiveMemoryHierarchy(d);
    let timelineText = makeTl(maxEv, maxPl);
    let l5Items = [...hier.activeL5];
    let l4Items = [...hier.activeL4];
    let l3Items = [...hier.activeL3];
    let l2Items = [...hier.activeL2];
    let curRecall = String(recallText || '');

    const ledgerObj = computeActiveLedger({ until });
    let ledgerText = formatActiveLedgerInjection(ledgerObj);

    const compose = () => {
        const l5Text = l5Items.length ? `## 总纲（L5）\n${l5Items.map(x => stripLedgerFields(x.content)).join('\n\n')}` : '';
        const l4Text = l4Items.length ? `## 分卷（L4）\n${l4Items.map(x => stripLedgerFields(x.content)).join('\n\n')}` : '';
        const l3Text = l3Items.length ? `## 章节（L3）\n${l3Items.map(x => stripLedgerFields(x.content)).join('\n\n')}` : '';
        const l2Text = l2Items.length ? `## 小结（L2）\n${l2Items.map(x => stripLedgerFields(x.content)).join('\n\n')}` : '';
        const hasCarryOver = [...l5Items, ...l4Items, ...l3Items, ...l2Items].some(x => x?.isCarryOver);
        const aiTurnCount = chat.slice(0, until ?? chat.length).filter((m, idx) => m && !m.is_user && (idx > 0 || extractMeowFM(m.mes) || d.storedSummaries?.[0]?.text)).length;
        const carryHint = hasCarryOver && aiTurnCount <= 3
            ? '【新档续写衔接】以下档案继承自前序存档的既定历史，故事已无缝承接至前档末尾：请直接沿用既有的人物关系、时间线与未解线索自然续写，勿重置关系或重演已发生桥段；摘要序号请顺接前档末尾递增。'
            : '';
        const parts = [carryHint, timelineText, l5Text, l4Text, l3Text, l2Text, ledgerText, curRecall].filter(Boolean);
        const fullText = parts.length ? `<chronos_memory_archive>\n${parts.join('\n\n')}\n</chronos_memory_archive>` : '';
        return { fullText, l5Text, l4Text, l3Text, l2Text, ledgerText };
    };

    // Graceful priority degradation (never truncates mid-record, never overflows context)
    let trimmed = false;
    let built = compose();
    while (estimateTokens(built.fullText) > safeCeiling) {
        if (curRecall) {
            curRecall = '';
            trimmed = true;
        } else if (l2Items.length > 1) {
            l2Items.shift();
            trimmed = true;
        } else if (tlState && (maxEv === 0 || maxEv > 5)) {
            maxEv = maxEv === 0 ? 10 : Math.max(5, Math.floor(maxEv / 2));
            timelineText = makeTl(maxEv, maxPl);
            trimmed = true;
        } else if (l3Items.length > 1) {
            l3Items.shift();
            trimmed = true;
        } else if (l4Items.length > 1) {
            l4Items.shift();
            trimmed = true;
        } else if (l5Items.length > 1) {
            l5Items.shift();
            trimmed = true;
        } else {
            break;
        }
        built = compose();
    }

    return {
        fullText: built.fullText,
        timelineText,
        l5Text: built.l5Text,
        l4Text: built.l4Text,
        l3Text: built.l3Text,
        l2Text: built.l2Text,
        ledgerText: built.ledgerText,
        recallText: curRecall,
        trimmed,
        budget: safeCeiling,
        modelContext: maxCtx,
        stats: {
            timelineTokens: estimateTokens(timelineText),
            l5Tokens: estimateTokens(built.l5Text),
            l4Tokens: estimateTokens(built.l4Text),
            l3Tokens: estimateTokens(built.l3Text),
            l2Tokens: estimateTokens(built.l2Text),
            ledgerTokens: estimateTokens(built.ledgerText),
            recallTokens: estimateTokens(curRecall),
            totalTokens: estimateTokens(built.fullText),
        },
    };
}

// ── Apply extension prompts to SillyTavern ──
async function syncExtensionPrompts({ until, recallText = null } = {}) {
    const ctx = getCtx();
    const s = getSettings();
    if (!ctx?.setExtensionPrompt) return;

    if (!s.enabled) {
        ctx.setExtensionPrompt(PROMPT_KEY_HEADER, '', 1, 999);
        ctx.setExtensionPrompt(PROMPT_KEY_OUTPUT, '', 1, 1);
        return;
    }

    const dRec = getChatData().lastRecall || null;
    const effectiveRecall = recallText !== null ? recallText : (s.vectorEnabled ? (dRec?.text || '') : '');
    const header = buildHeaderMemoryPrompt({ until, recallText: effectiveRecall });
    const output = buildOutputRulesPrompt();

    const headerDepth = Number(s.headerDepth ?? 999);
    const outputDepth = Number(s.outputDepth ?? 1);
    ctx.setExtensionPrompt(PROMPT_KEY_HEADER, header.fullText, 1, headerDepth, false, 0);
    ctx.setExtensionPrompt(PROMPT_KEY_OUTPUT, output, 1, outputDepth, false, 0);

    const splitLegacyRecall = (full) => {
        const blocks = String(full || '').split(/(?=【第\s*\d+\s*楼(?:历史)?(?:原文|摘要)回溯)/g).filter(b => /^【第\s*\d+\s*楼/.test(b.trim()));
        return {
            body: blocks.filter(b => b.includes('原文回溯')).join('\n\n').trim(),
            sum: blocks.filter(b => b.includes('摘要回溯')).join('\n\n').trim(),
        };
    };
    const legacySplit = header.recallText && !dRec?.bodyText && !dRec?.summaryText ? splitLegacyRecall(header.recallText) : null;
    const recBodyText = header.recallText ? (dRec?.bodyText || legacySplit?.body || '') : '';
    const recSumText = header.recallText ? (dRec?.summaryText || legacySplit?.sum || '') : '';
    const recBodyCount = header.recallText ? Number(dRec?.bodyCount ?? (dRec?.items?.filter(x => x.mode === 'body').length || 0)) : 0;
    const recSumCount = header.recallText ? Number(dRec?.summaryCount ?? (dRec?.items?.filter(x => x.mode === 'summary').length || 0)) : 0;

    const curChar = ctx.characters?.[ctx.characterId] || null;
    const charCardText = curChar
        ? [curChar.description, curChar.personality, curChar.scenario, curChar.mes_example, curChar.system_prompt, curChar.post_history_instructions]
            .filter(Boolean).join('\n')
        : '';
    const personaText = String(ctx.powerUserSettings?.persona_description || '');
    const otherExtText = Object.entries(ctx.extensionPrompts || {})
        .filter(([k, v]) => k !== PROMPT_KEY_HEADER && k !== PROMPT_KEY_OUTPUT && v?.value)
        .map(([, v]) => String(v.value))
        .join('\n');
    const ccs = ctx.chatCompletionSettings || {};
    const promptList = Array.isArray(ccs.prompts) ? ccs.prompts : [];
    const orders = Array.isArray(ccs.prompt_order) ? ccs.prompt_order : [];
    const activeOrder = (orders.find(o => String(o.character_id) === '100001') || orders[orders.length - 1])?.order || [];
    const enabledMap = new Map(activeOrder.map(x => [x.identifier, x.enabled !== false]));
    const presetText = promptList
        .filter(p => p && !p.marker && p.content && (enabledMap.size ? enabledMap.get(p.identifier) === true : p.enabled !== false))
        .map(p => String(p.content))
        .join('\n');

    const [tlTok, l5Tok, l4Tok, l3Tok, l2Tok, ledgerTok, recTok, recBodyTok, recSumTok, outTok, presetTok, charTok, personaTok, otherExtTok] = await Promise.all([
        countTokens(header.timelineText),
        countTokens(header.l5Text),
        countTokens(header.l4Text),
        countTokens(header.l3Text),
        countTokens(header.l2Text),
        countTokens(header.ledgerText),
        countTokens(header.recallText),
        countTokens(recBodyText),
        countTokens(recSumText),
        countTokens(output),
        countTokens(presetText),
        countTokens(charCardText),
        countTokens(personaText),
        countTokens(otherExtText),
    ]);

    const ctxStats = computeContextTokenStats();
    const d = getChatData();
    d.lastInjection = {
        at: Date.now(),
        trimmed: header.trimmed,
        budget: header.budget,
        modelContext: header.modelContext,
        stats: {
            contextTokens: ctxStats.contextTokens,
            l1Tokens: ctxStats.l1Tokens,
            timelineTokens: tlTok,
            l5Tokens: l5Tok,
            l4Tokens: l4Tok,
            l3Tokens: l3Tok,
            l2Tokens: l2Tok,
            ledgerTokens: ledgerTok,
            recallTokens: recTok,
            recallBodyTokens: recBodyTok,
            recallSummaryTokens: recSumTok,
            recallBodyCount: recBodyCount,
            recallSummaryCount: recSumCount,
            outputTokens: outTok,
            presetTokens: presetTok,
            charCardTokens: charTok,
            personaTokens: personaTok,
            otherExtTokens: otherExtTok,
            memoryTokens: tlTok + l5Tok + l4Tok + l3Tok + l2Tok + ledgerTok + recTok + outTok,
            totalTokens: ctxStats.contextTokens + tlTok + l5Tok + l4Tok + l3Tok + l2Tok + ledgerTok + recTok + outTok,
        },
    };
}

// ── Native SillyTavern generate_interceptor: Zero-Duplicate L1 Trimming + Vector Recall ──
async function runGenerateInterceptor(chat, _contextSize, _abort, type) {
    const s = getSettings();
    if (!s.enabled) return;
    if (type === 'quiet' || type === 'impersonate') return;

    const d = getChatData();
    const fullChat = getCtx()?.chat || [];
    const regen = type === 'swipe' || type === 'regenerate';
    const until = regen && fullChat.length && !fullChat[fullChat.length - 1]?.is_user
        ? fullChat.length - 1
        : fullChat.length;

    const { absorbedL1Floors } = getActiveMemoryHierarchy(d);

    const recentAiIndices = [];
    for (let i = chat.length - 1; i >= 0; i--) {
        if (chat[i] && !chat[i].is_user) recentAiIndices.push(i);
    }
    const keepRecentCount = Math.max(1, Number(s.keepRecentFloors ?? 4));
    const keepBodyCount = Math.max(0, Number(s.trimToSummaryDepth ?? 4));
    const extraSumCount = Math.max(0, Number(s.extraSummaryFloors ?? 0));
    const maxSendCount = extraSumCount > 0 ? (keepBodyCount + extraSumCount) : 0;
    const stripMetaDepth = Math.max(0, Number(s.stripMetaDepth ?? 2));

    const protectedPos = new Set(recentAiIndices.slice(0, keepRecentCount));
    const maxSendPos = maxSendCount > 0 ? new Set(recentAiIndices.slice(0, maxSendCount)) : null;
    const keepBodyPos = keepBodyCount > 0 ? new Set(recentAiIndices.slice(0, keepBodyCount)) : new Set();
    const keepMetaPos = stripMetaDepth > 0 ? new Set(recentAiIndices.slice(0, stripMetaDepth)) : new Set();

    const visibleOriginalFloors = new Set();
    const toRemove = new Set();
    const hasHigherMemory = (d.l2?.length || 0) + (d.l3?.length || 0) + (d.l4?.length || 0) + (d.l5?.length || 0) > 0;

    for (let i = 0; i < chat.length; i++) {
        const msg = chat[i];
        if (!msg) continue;
        const origIdx = typeof msg.index === 'number' ? msg.index : i;
        if (!msg.is_user) {
            const outOfSendWindow = maxSendPos && !maxSendPos.has(i);
            const skippedAbsorbed = s.skipSummarizedFloors && absorbedL1Floors.has(origIdx) && !protectedPos.has(i) && hasHigherMemory;
            if (outOfSendWindow || skippedAbsorbed) {
                toRemove.add(i);
                for (let u = i - 1; u >= 0 && chat[u]?.is_user; u--) toRemove.add(u);
                continue;
            }
            visibleOriginalFloors.add(origIdx);

            // Resolve full date prefix from this floor's <时间线> (or nearest earlier floor) BEFORE stripping <时间线>
            let floorDatePrefix = extractFloorDatePrefix(msg.mes, d.storedSummaries?.[origIdx]);
            if (!floorDatePrefix && origIdx > 0) {
                for (let k = origIdx - 1; k >= 0; k--) {
                    const prevM = fullChat[k];
                    if (prevM && !prevM.is_user) {
                        const fp = extractFloorDatePrefix(prevM.mes, d.storedSummaries?.[k]);
                        if (fp) { floorDatePrefix = fp; break; }
                    }
                }
            }
            let mes = String(msg.mes || '').replace(/\s*<时间线>[\s\S]*?<\/时间线>/gi, '');
            const fm = extractMeowFM(mes);
            const fallbackStored = d.storedSummaries?.[origIdx]?.text || '';
            if (!keepBodyPos.has(i) && (fm || fallbackStored)) {
                mes = fm ? fm.raw : fallbackStored;
            }
            if (floorDatePrefix && /<meow_FM>/i.test(mes)) {
                mes = stitchDateIntoMeowFM(mes, floorDatePrefix);
            }
            if (!keepMetaPos.has(i) && /<meow_FM>/i.test(mes)) {
                mes = stripSummaryMetaFields(mes);
            }
            msg.mes = mes.trim();
        }
    }

    if (toRemove.size) {
        for (let i = chat.length - 1; i >= 0; i--) {
            if (toRemove.has(i)) chat.splice(i, 1);
        }
    }

    // Vector recall ALWAYS searches full history (including absorbed L1 + hidden floors)
    let recallText = '';
    if (s.vectorEnabled) {
        try {
            const res = await recallRelevantMemories({
                chat: fullChat.slice(0, until),
                excludeFloors: visibleOriginalFloors,
                hiddenOnly: true,
            });
            recallText = res.text;
            d.lastRecall = {
                at: Date.now(),
                text: recallText,
                bodyText: res.bodyText || '',
                summaryText: res.summaryText || '',
                bodyCount: res.bodyCount || 0,
                summaryCount: res.summaryCount || 0,
                queries: res.queries,
                items: res.items.map(it => ({ floor: it.floor, mode: it.mode, score: Number(it.score.toFixed(3)), preview: it.text.slice(0, 120) })),
            };
        } catch (err) {
            console.warn('[ChronosNote] Vector recall error:', err);
        }
    }

    await syncExtensionPrompts({ until, recallText });
}

// ── Layer 2: Generate & Commit 小结 ──
async function generateLayer2({ floorIndices, directFromBody = false, signal = null }) {
    const ctx = getCtx();
    const s = getSettings();
    const d = getChatData();
    const chat = ctx?.chat || [];
    if (!floorIndices?.length) throw new Error('没有可凝缩的楼层范围');

    const sorted = [...floorIndices].sort((a, b) => a - b);
    const materials = [];
    for (const idx of sorted) {
        const m = chat[idx];
        if (!m || m.is_user) continue;
        const prevUser = idx > 0 && chat[idx - 1]?.is_user ? extractBodyWithoutTags(chat[idx - 1].mes) : '';
        if (directFromBody) {
            const body = extractBodyWithoutTags(m.mes);
            materials.push(`### 第 ${idx} 楼\n${prevUser ? `[{{user}}]: ${prevUser.slice(0, 400)}\n` : ''}[剧情正文]:\n${body}`);
        } else {
            let floorDatePrefix = extractFloorDatePrefix(m.mes, d.storedSummaries?.[idx]);
            if (!floorDatePrefix && idx > 0) {
                for (let k = idx - 1; k >= 0; k--) {
                    const pm = chat[k];
                    if (pm && !pm.is_user) {
                        const fp = extractFloorDatePrefix(pm.mes, d.storedSummaries?.[k]);
                        if (fp) { floorDatePrefix = fp; break; }
                    }
                }
            }
            const fm = extractMeowFM(m.mes);
            const rawSum = fm ? fm.raw : (d.storedSummaries?.[idx]?.text || '');
            const sum = floorDatePrefix ? stitchDateIntoMeowFM(rawSum, floorDatePrefix) : rawSum;
            if (sum) materials.push(`### 第 ${idx} 楼\n${sum}`);
            else materials.push(`### 第 ${idx} 楼（无摘要，取正文）\n${extractBodyWithoutTags(m.mes).slice(0, 1200)}`);
        }
    }
    if (!materials.length) throw new Error('所选范围内没有可用的助手楼层内容');

    const userPrompt = `以下为第 ${sorted[0]} 楼至第 ${sorted[sorted.length - 1]} 楼（共 ${materials.length} 轮）的原始材料，请严格按要求凝缩为 <chronos_L2>：\n\n${materials.join('\n\n')}`;
    const rawOut = await callLLM({ systemPrompt: s.prompts.l2Prompt, userPrompt, expectTag: 'chronos_L2', signal });
    const match = L2_RE.exec(rawOut);
    const content = match ? match[0] : `<chronos_L2>\n${rawOut}\n</chronos_L2>`;
    const fields = parseStructuredBlock(match ? match[1] : rawOut);

    const entry = {
        id: `L2_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title: fields.title || `阶段 ${d.l2.length + 1}`,
        range: fields.range || `第 ${sorted[0]}–${sorted[sorted.length - 1]} 楼`,
        time: fields.time || '',
        floorStart: sorted[0],
        floorEnd: sorted[sorted.length - 1],
        floors: sorted,
        content,
        mergedIntoL3: null,
        createdAt: Date.now(),
    };

    if (s.confirmBeforeSave) {
        d.drafts.unshift({ id: entry.id, level: 'L2', payload: entry, createdAt: Date.now() });
        await saveChatData();
        return { saved: false, draft: entry };
    }
    await commitLayer2(entry);
    return { saved: true, entry };
}

async function commitLayer2(entry) {
    const d = getChatData();
    const s = getSettings();
    pushUndo(`保存 L2 小结：${entry.title}`);
    d.l2.push(entry);
    d.l2.sort((a, b) => a.floorStart - b.floorStart);
    d.drafts = d.drafts.filter(x => x.id !== entry.id);
    if (s.autoHideSummarized) await applyHideSummarizedFloors();
    await saveChatData();
    await syncExtensionPrompts();
}

// ── Layer 3: Merge multiple L2s into 章节 ──
async function generateLayer3({ l2Ids, signal = null }) {
    const s = getSettings();
    const d = getChatData();
    const targets = (d.l2 || []).filter(x => l2Ids.includes(x.id)).sort((a, b) => a.floorStart - b.floorStart);
    if (!targets.length) throw new Error('没有可合并的 L2 小结');

    const userPrompt = `以下为 ${targets.length} 段待合并的“小结（L2）”（涵盖第 ${targets[0].floorStart} 至 ${targets[targets.length - 1].floorEnd} 楼），请按要求合并为第 ${d.l3.length + 1} 份 <chronos_L3>：\n\n${targets.map((t, i) => `### L2-${i + 1}：${t.title}（${t.range}）\n${t.content}`).join('\n\n')}`;
    const rawOut = await callLLM({ systemPrompt: s.prompts.l3Prompt, userPrompt, expectTag: 'chronos_L3', signal });
    const match = L3_RE.exec(rawOut);
    const content = match ? match[0] : `<chronos_L3>\n${rawOut}\n</chronos_L3>`;
    const fields = parseStructuredBlock(match ? match[1] : rawOut);

    const entry = {
        id: `L3_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title: fields.title || `纪年卷 ${d.l3.length + 1}`,
        range: fields.range || `第 ${targets[0].floorStart}–${targets[targets.length - 1].floorEnd} 楼`,
        time: fields.time || '',
        floorStart: targets[0].floorStart,
        floorEnd: targets[targets.length - 1].floorEnd,
        sourceL2Ids: targets.map(t => t.id),
        content,
        mergedIntoL4: null,
        createdAt: Date.now(),
    };

    if (s.confirmBeforeSave) {
        d.drafts.unshift({ id: entry.id, level: 'L3', payload: entry, createdAt: Date.now() });
        await saveChatData();
        return { saved: false, draft: entry };
    }
    await commitLayer3(entry);
    return { saved: true, entry };
}

async function commitLayer3(entry) {
    const d = getChatData();
    const s = getSettings();
    pushUndo(`保存 L3 章节：${entry.title}`);
    d.l3.push(entry);
    d.l3.sort((a, b) => a.floorStart - b.floorStart);
    for (const l2 of d.l2) {
        if (entry.sourceL2Ids.includes(l2.id)) l2.mergedIntoL3 = entry.id;
    }
    d.drafts = d.drafts.filter(x => x.id !== entry.id);
    if (s.autoHideSummarized) await applyHideSummarizedFloors();
    await saveChatData();
    await syncExtensionPrompts();
}

// ── Layer 4: Merge multiple L3s into 分卷 ──
async function generateLayer4({ l3Ids, signal = null }) {
    const s = getSettings();
    const d = getChatData();
    const targets = (d.l3 || []).filter(x => l3Ids.includes(x.id)).sort((a, b) => a.floorStart - b.floorStart);
    if (!targets.length) throw new Error('没有可合并的 L3 章节');

    const userPrompt = `以下为 ${targets.length} 段待合并的“章节（L3）”（涵盖第 ${targets[0].floorStart} 至 ${targets[targets.length - 1].floorEnd} 楼），请按要求合并压缩为第 ${(d.l4?.length || 0) + 1} 份 <chronos_L4>：\n\n${targets.map((t, i) => `### L3-${i + 1}：${t.title}（${t.range}）\n${t.content}`).join('\n\n')}`;
    const rawOut = await callLLM({ systemPrompt: s.prompts.l4Prompt, userPrompt, expectTag: 'chronos_L4', signal });
    const match = L4_RE.exec(rawOut);
    const content = match ? match[0] : `<chronos_L4>\n${rawOut}\n</chronos_L4>`;
    const fields = parseStructuredBlock(match ? match[1] : rawOut);

    const entry = {
        id: `L4_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title: fields.title || `编年册 ${(d.l4?.length || 0) + 1}`,
        range: fields.range || `第 ${targets[0].floorStart}–${targets[targets.length - 1].floorEnd} 楼`,
        time: fields.time || '',
        floorStart: targets[0].floorStart,
        floorEnd: targets[targets.length - 1].floorEnd,
        sourceL3Ids: targets.map(t => t.id),
        content,
        mergedIntoL5: null,
        createdAt: Date.now(),
    };

    if (s.confirmBeforeSave) {
        d.drafts.unshift({ id: entry.id, level: 'L4', payload: entry, createdAt: Date.now() });
        await saveChatData();
        return { saved: false, draft: entry };
    }
    await commitLayer4(entry);
    return { saved: true, entry };
}

async function commitLayer4(entry) {
    const d = getChatData();
    pushUndo(`保存 L4 分卷：${entry.title}`);
    d.l4 ||= [];
    d.l4.push(entry);
    d.l4.sort((a, b) => a.floorStart - b.floorStart);
    for (const l3 of d.l3 || []) {
        if (entry.sourceL3Ids.includes(l3.id)) l3.mergedIntoL4 = entry.id;
    }
    d.drafts = d.drafts.filter(x => x.id !== entry.id);
    await saveChatData();
    await syncExtensionPrompts();
}

// ── Layer 5: Merge multiple L4s into 总览 ──
async function generateLayer5({ l4Ids, signal = null }) {
    const s = getSettings();
    const d = getChatData();
    const targets = (d.l4 || []).filter(x => l4Ids.includes(x.id)).sort((a, b) => a.floorStart - b.floorStart);
    if (!targets.length) throw new Error('没有可合并的 L4 分卷');

    const userPrompt = `以下为 ${targets.length} 段待合并的“分卷（L4）”（涵盖第 ${targets[0].floorStart} 至 ${targets[targets.length - 1].floorEnd} 楼），请按要求提炼为第 ${(d.l5?.length || 0) + 1} 份 <chronos_L5>：\n\n${targets.map((t, i) => `### L4-${i + 1}：${t.title}（${t.range}）\n${t.content}`).join('\n\n')}`;
    const rawOut = await callLLM({ systemPrompt: s.prompts.l5Prompt, userPrompt, expectTag: 'chronos_L5', signal });
    const match = L5_RE.exec(rawOut);
    const content = match ? match[0] : `<chronos_L5>\n${rawOut}\n</chronos_L5>`;
    const fields = parseStructuredBlock(match ? match[1] : rawOut);

    const entry = {
        id: `L5_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title: fields.title || `总览 ${(d.l5?.length || 0) + 1}`,
        range: fields.range || `第 ${targets[0].floorStart}–${targets[targets.length - 1].floorEnd} 楼`,
        time: fields.time || '',
        floorStart: targets[0].floorStart,
        floorEnd: targets[targets.length - 1].floorEnd,
        sourceL4Ids: targets.map(t => t.id),
        content,
        createdAt: Date.now(),
    };

    if (s.confirmBeforeSave) {
        d.drafts.unshift({ id: entry.id, level: 'L5', payload: entry, createdAt: Date.now() });
        await saveChatData();
        return { saved: false, draft: entry };
    }
    await commitLayer5(entry);
    return { saved: true, entry };
}

async function commitLayer5(entry) {
    const d = getChatData();
    pushUndo(`保存 L5 总纲：${entry.title}`);
    d.l5 ||= [];
    d.l5.push(entry);
    d.l5.sort((a, b) => a.floorStart - b.floorStart);
    for (const l4 of d.l4 || []) {
        if (entry.sourceL4Ids.includes(l4.id)) l4.mergedIntoL5 = entry.id;
    }
    d.drafts = d.drafts.filter(x => x.id !== entry.id);
    await saveChatData();
    await syncExtensionPrompts();
}

// ── Delete any L2/L3/L4/L5 entry and cleanly release its children back to active ──
async function deleteLayerItem(level, id) {
    const d = getChatData();
    pushUndo(`删除 ${level} 记忆项`);
    if (level === 'L2') {
        d.l2 = (d.l2 || []).filter(x => x.id !== id);
    } else if (level === 'L3') {
        d.l3 = (d.l3 || []).filter(x => x.id !== id);
        for (const l2 of d.l2 || []) if (l2.mergedIntoL3 === id) l2.mergedIntoL3 = null;
    } else if (level === 'L4') {
        d.l4 = (d.l4 || []).filter(x => x.id !== id);
        for (const l3 of d.l3 || []) if (l3.mergedIntoL4 === id) l3.mergedIntoL4 = null;
    } else if (level === 'L5') {
        d.l5 = (d.l5 || []).filter(x => x.id !== id);
        for (const l4 of d.l4 || []) if (l4.mergedIntoL5 === id) l4.mergedIntoL5 = null;
    }
    await saveChatData();
    await syncExtensionPrompts();
}

// ── Backfill missing <meow_FM> (and optional <时间线>) for older floors ──
async function backfillFloors({ floorIndices, writeBackToMessage = false, onProgress }) {
    const ctx = getCtx();
    const s = getSettings();
    const d = getChatData();
    const chat = ctx?.chat || [];
    const sorted = [...floorIndices].sort((a, b) => a - b);

    pushUndo(`补摘 ${sorted.length} 楼`);
    let done = 0;
    for (const idx of sorted) {
        const m = chat[idx];
        if (!m || m.is_user) continue;
        const serial = String(idx).padStart(3, '0');
        const sysPrompt = s.prompts.backfillPrompt.replace(/\{\{serial\}\}/g, serial);
        const prevUser = idx > 0 && chat[idx - 1]?.is_user ? extractBodyWithoutTags(chat[idx - 1].mes) : '';
        const body = extractBodyWithoutTags(m.mes);
        const userPrompt = `第 ${idx} 楼聊天内容：\n${prevUser ? `[{{user}}]: ${prevUser}\n\n` : ''}[正文]:\n${body}`;

        const rawOut = await callLLM({ systemPrompt: sysPrompt, userPrompt, maxTokens: 1500 });
        const fm = extractMeowFM(rawOut);
        const tlMatch = [...rawOut.matchAll(TL_RE)][0];
        const summaryText = fm ? fm.raw : `<meow_FM>\nserial:No.${serial}\nplot:${rawOut.trim()}\n</meow_FM>`;
        const timelineText = tlMatch ? tlMatch[0] : '';

        if (writeBackToMessage) {
            const appendStr = [timelineText, summaryText].filter(Boolean).join('\n\n');
            m.mes = `${String(m.mes || '').trim()}\n\n${appendStr}`;
            await ctx?.saveChat?.();
        } else {
            d.storedSummaries[idx] = {
                text: summaryText,
                timelineText,
                msgSig: sig(m.mes),
                createdAt: Date.now(),
            };
        }
        done++;
        onProgress?.(done, sorted.length, idx);
        await saveChatData();
    }
    await syncExtensionPrompts();
    if (s.vectorEnabled) {
        try { await buildOrUpdateVectorIndex(); } catch (_) { /* ignore */ }
    }
    return done;
}

// ── Hide summarized floors while always keeping newest N AI floors visible ──
async function applyHideSummarizedFloors({ mode, count } = {}) {
    const ctx = getCtx();
    const s = getSettings();
    const d = getChatData();
    const chat = ctx?.chat || [];
    const hideMode = mode || s.hideMode || 'keep_recent';
    const keepN = Math.max(0, Number(count ?? s.hideKeepRecentFloors ?? 4));
    const exactN = Math.max(1, Number(count ?? s.hideExactCount ?? 10));

    const aiIndices = [];
    for (let i = 0; i < chat.length; i++) {
        if (chat[i] && !chat[i].is_user) aiIndices.push(i);
    }
    const protectedSet = new Set(hideMode === 'keep_recent'
        ? (keepN > 0 ? aiIndices.slice(-keepN) : [])
        : aiIndices.slice(-1)); // always protect very latest AI floor in exact mode

    const summarized = [...new Set((d.l2 || []).flatMap(item => item.floors || []))].sort((a, b) => a - b);

    let hiddenAi = 0;
    let hiddenCount = 0;
    for (const idx of summarized) {
        if (protectedSet.has(idx)) continue;
        if (hideMode === 'hide_exact' && hiddenAi >= exactN) break;
        if (chat[idx] && !chat[idx].is_system) {
            chat[idx].is_system = true;
            hiddenCount++;
            hiddenAi++;
        }
        for (let u = idx - 1; u >= 0 && chat[u]?.is_user; u--) {
            if (!chat[u].is_system) {
                chat[u].is_system = true;
                hiddenCount++;
            }
        }
    }
    if (hiddenCount > 0) {
        await ctx?.saveChat?.();
        try {
            if (typeof ctx?.reloadCurrentChat === 'function') await ctx.reloadCurrentChat();
        } catch (_) { /* ignore */ }
    }
    return hiddenCount;
}


async function unhideRecentHiddenFloors(count = 4) {
    const ctx = getCtx();
    const chat = ctx?.chat || [];
    const need = Math.max(1, Number(count || 4));
    let restoredAi = 0;
    let restoredTotal = 0;
    for (let i = chat.length - 1; i >= 0; i--) {
        const m = chat[i];
        if (!m || !m.is_system) continue;
        if (!m.is_user) {
            if (restoredAi >= need) break;
            m.is_system = false;
            restoredAi++;
            restoredTotal++;
            for (let u = i - 1; u >= 0 && chat[u]?.is_user; u--) {
                if (chat[u].is_system) {
                    chat[u].is_system = false;
                    restoredTotal++;
                }
            }
        }
    }
    if (restoredTotal > 0) {
        await ctx?.saveChat?.();
        try {
            if (typeof ctx?.reloadCurrentChat === 'function') await ctx.reloadCurrentChat();
        } catch (_) { /* ignore */ }
    }
    return restoredTotal;
}

async function unhideAllHiddenFloors() {
    const ctx = getCtx();
    const chat = ctx?.chat || [];
    let restored = 0;
    for (let i = 0; i < chat.length; i++) {
        if (chat[i]?.is_system) {
            chat[i].is_system = false;
            restored++;
        }
    }
    if (restored > 0) {
        await ctx?.saveChat?.();
        try {
            if (typeof ctx?.reloadCurrentChat === 'function') await ctx.reloadCurrentChat();
        } catch (_) { /* ignore */ }
    }
    return restored;
}

// ── Auto-trigger cascading L2 → L3 → L4 → L5 & Vector indexing after AI reply ──
let _autoRunning = false;
async function maybeRunAutoTasks({ onNotify } = {}) {
    if (_autoRunning) return;
    const s = getSettings();
    if (!s.enabled) return;
    _autoRunning = true;
    try {
        if (s.vectorEnabled && s.vectorAutoIndex) {
            try { await buildOrUpdateVectorIndex(); } catch (e) { console.warn('[ChronosNote] auto vector index:', e); }
        }
        if (s.autoSummarize) {
            let info = inspectChatFloors();
            const l2Need = Math.max(2, Number(s.l2Threshold ?? 10));
            if (info.eligibleForL2.length >= l2Need) {
                const batch = info.eligibleForL2.slice(0, l2Need).map(f => f.index);
                onNotify?.(`⏳ 已达阈值，开始自动总结 L2 小结（${batch.length} 条 L1）…`, 'info');
                try {
                    const res = await generateLayer2({ floorIndices: batch });
                    onNotify?.(res?.saved ? '✓ 自动总结完成：已保存 L2 小结' : '✓ 已生成 L2 草稿，请前往「记忆」确认', 'success');
                } catch (e) {
                    onNotify?.(`⚠ 自动总结 L2 失败：${e?.message || e}`, 'error');
                    throw e;
                }
                info = inspectChatFloors();
            }
            const l3Need = Math.max(2, Number(s.l3Threshold ?? 4));
            if (info.unmergedL2.length >= l3Need) {
                onNotify?.(`⏳ 已达阈值，开始自动合并 L3 章节（${l3Need} 条 L2）…`, 'info');
                try {
                    const res = await generateLayer3({ l2Ids: info.unmergedL2.slice(0, l3Need).map(x => x.id) });
                    onNotify?.(res?.saved ? '✓ 自动总结完成：已保存 L3 章节' : '✓ 已生成 L3 草稿，请前往「记忆」确认', 'success');
                } catch (e) {
                    onNotify?.(`⚠ 自动总结 L3 失败：${e?.message || e}`, 'error');
                    throw e;
                }
                info = inspectChatFloors();
            }
            const l4Need = Math.max(2, Number(s.l4Threshold ?? 3));
            if (info.unmergedL3.length >= l4Need) {
                onNotify?.(`⏳ 已达阈值，开始自动压缩 L4 分卷（${l4Need} 条 L3）…`, 'info');
                try {
                    const res = await generateLayer4({ l3Ids: info.unmergedL3.slice(0, l4Need).map(x => x.id) });
                    onNotify?.(res?.saved ? '✓ 自动总结完成：已保存 L4 分卷' : '✓ 已生成 L4 草稿，请前往「记忆」确认', 'success');
                } catch (e) {
                    onNotify?.(`⚠ 自动总结 L4 失败：${e?.message || e}`, 'error');
                    throw e;
                }
                info = inspectChatFloors();
            }
            const l5Need = Math.max(2, Number(s.l5Threshold ?? 3));
            if (info.unmergedL4.length >= l5Need) {
                onNotify?.(`⏳ 已达阈值，开始自动提炼 L5 总纲（${l5Need} 条 L4）…`, 'info');
                try {
                    const res = await generateLayer5({ l4Ids: info.unmergedL4.slice(0, l5Need).map(x => x.id) });
                    onNotify?.(res?.saved ? '✓ 自动总结完成：已保存 L5 总纲' : '✓ 已生成 L5 草稿，请前往「记忆」确认', 'success');
                } catch (e) {
                    onNotify?.(`⚠ 自动总结 L5 失败：${e?.message || e}`, 'error');
                    throw e;
                }
            }
        }
    } finally {
        _autoRunning = false;
    }
}

// ── Capture SillyTavern's REAL full prompt input tokens (System + Preset + Char + WorldInfo + Chat + Memory) ──
async function captureRealPromptTokens(promptMessages) {
    if (!Array.isArray(promptMessages) || !promptMessages.length) return;
    let joined = '';
    for (const m of promptMessages) {
        if (!m) continue;
        const c = typeof m.content === 'string' ? m.content : (Array.isArray(m.content) ? m.content.map(x => x?.text || '').join(' ') : '');
        if (c) joined += c + '\n';
    }
    const realTok = (await countTokens(joined)) + promptMessages.length * 4;
    const d = getChatData();
    d.lastRealInputTokens = realTok;
    d.lastRealInputAt = Date.now();
}

// ── Manual import / edit memory (supports MOM 分卷 template, <meow_FM>, or plain Markdown) ──
async function saveManualMemory({ level, title, range, time, content, autoLink = true }) {
    const d = getChatData();
    const raw = String(content || '').trim();
    if (!raw) throw new Error('请输入记忆内容');
    const lvl = ['L2', 'L3', 'L4', 'L5'].includes(level) ? level : 'L3';
    const id = `${lvl}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const entry = {
        id,
        title: String(title || '').trim() || `手动导入 ${lvl}`,
        range: String(range || '').trim() || '手动导入',
        time: String(time || '').trim(),
        floorStart: 0,
        floorEnd: 0,
        floors: [],
        sourceL2Ids: [],
        sourceL3Ids: [],
        sourceL4Ids: [],
        content: raw,
        mergedIntoL3: null,
        mergedIntoL4: null,
        mergedIntoL5: null,
        isManualImport: true,
        createdAt: Date.now(),
    };
    pushUndo(`手动导入 ${lvl}：${entry.title}`);
    const key = lvl.toLowerCase();
    if (autoLink) await linkMemoryChildren(lvl, entry);
    d[key] ||= [];
    d[key].push(entry);
    await saveChatData();
    await syncExtensionPrompts();
    return entry;
}

async function updateLayerItemContent(level, id, { title, range, time, content }) {
    const d = getChatData();
    const key = String(level || '').toLowerCase();
    const item = (d[key] || []).find(x => x.id === id);
    if (!item) throw new Error('未找到对应的记忆条目');
    pushUndo(`编辑 ${level}：${item.title}`);
    if (title !== undefined) item.title = String(title).trim() || item.title;
    if (range !== undefined) item.range = String(range).trim();
    if (time !== undefined) item.time = String(time).trim();
    if (content !== undefined) item.content = String(content).trim();
    await saveChatData();
    await syncExtensionPrompts();
    return item;
}

// ── Carry-over snapshot: selective export & import across chats ──
function buildCarryOverSnapshot(name = '', opts = {}) {
    const ctx = getCtx();
    const d = getChatData();
    const chat = ctx?.chat || [];
    const hier = getActiveMemoryHierarchy(d);

    const pickByIds = (allArr, fallbackArr, selectedIds) => {
        if (!Array.isArray(selectedIds)) return structuredClone(fallbackArr);
        const set = new Set(selectedIds);
        return structuredClone((allArr || []).filter(x => set.has(x.id)));
    };

    const l5 = pickByIds(d.l5, hier.activeL5, opts.l5Ids);
    const l4 = pickByIds(d.l4, hier.activeL4, opts.l4Ids);
    const l3 = pickByIds(d.l3, hier.activeL3, opts.l3Ids);
    const l2 = pickByIds(d.l2, hier.activeL2, opts.l2Ids);

    // Optional recent unmerged L1 carry-over (packaged as a carry-over L2 digest so new chat inherits latest turns seamlessly)
    const carryL1Count = Math.max(0, Number(opts.carryL1Count || 0));
    if (carryL1Count > 0) {
        const info = inspectChatFloors();
        const recentL1 = info.floors
            .filter(f => f.role === 'assistant' && f.hasSummary && !f.absorbedTier)
            .slice(-carryL1Count);
        if (recentL1.length) {
            const firstSer = recentL1[0].fields?.serial || `#${recentL1[0].index}`;
            const lastSer = recentL1[recentL1.length - 1].fields?.serial || `#${recentL1[recentL1.length - 1].index}`;
            const combined = recentL1.map(f => f.summaryRaw).join('\n\n');
            l2.push({
                id: `L2_l1carry_${Date.now()}`,
                title: `继承近期摘要（${recentL1.length}条）`,
                range: `${firstSer}–${lastSer}`,
                time: recentL1[recentL1.length - 1].fields?.time || '',
                content: combined,
                isCarryOver: true,
                createdAt: Date.now(),
            });
        }
    }

    // Selective timeline export: 'none' | 'today' | 'custom'
    const tlMode = opts.tlMode || 'custom';
    let tlSnap = null;
    let customNotes = [];
    if (tlMode !== 'none') {
        const tl = replayTimeline(chat, {
            manual: d.timelineManual,
            picks: d.timelinePicks || [],
            storedSummaries: d.storedSummaries || {},
        });
        if (tl.today || tl.events.length || tl.plans.length) {
            const filtered = {
                ...tl,
                events: tlMode === 'today' ? [] : (opts.tlIncludeEvents === false ? [] : (Number(opts.tlRecentEvents || 0) > 0 ? tl.events.slice(-Number(opts.tlRecentEvents)) : tl.events)),
                plans: tlMode === 'today' ? [] : (opts.tlIncludePlans === false ? [] : tl.plans),
            };
            tlSnap = { at: 0, text: snapshotTimelineText(filtered), mode: tlMode };
        }
        if (tlMode === 'custom' && opts.tlIncludeNotes !== false && Array.isArray(d.customNotes)) {
            customNotes = structuredClone(d.customNotes);
        }
    }

    const charName = ctx?.name2 || '当前角色';
    return {
        id: `co_${Date.now()}`,
        name: String(name || '').trim() || `${charName} · ${new Date().toLocaleDateString()}`,
        createdAt: Date.now(),
        timelineManual: tlSnap,
        customNotes,
        l5,
        l4,
        l3,
        l2,
    };
}

async function applyCarryOverSnapshot(snap, opts = {}) {
    if (!snap || typeof snap !== 'object') throw new Error('无效的记忆继承包');
    const d = getChatData();
    pushUndo(`继承旧档记忆：${snap.name || ''}`);

    if (opts.clearExisting) {
        d.l2 = [];
        d.l3 = [];
        d.l4 = [];
        d.l5 = [];
        d.drafts = [];
        d.timelineManual = null;
        d.timelinePicks = [];
        d.customNotes = [];
    }

    if (opts.includeTimeline !== false && snap.timelineManual?.text) {
        d.timelineManual = { at: 0, text: snap.timelineManual.text };
    }
    if (opts.includeNotes !== false && Array.isArray(snap.customNotes) && snap.customNotes.length) {
        d.customNotes ||= [];
        const existingSig = new Set(d.customNotes.map(n => `${n.date}|${n.text}`));
        for (const n of snap.customNotes) {
            if (!existingSig.has(`${n.date}|${n.text}`)) d.customNotes.push(structuredClone(n));
        }
    }

    const selectedSet = Array.isArray(opts.selectedIds) ? new Set(opts.selectedIds) : null;
    for (const lvl of ['l2', 'l3', 'l4', 'l5']) {
        const items = Array.isArray(snap[lvl]) ? snap[lvl] : [];
        d[lvl] ||= [];
        for (const it of items) {
            if (selectedSet && !selectedSet.has(`${lvl}:${it.id}`)) continue;
            const clone = structuredClone(it);
            clone.id = `${lvl.toUpperCase()}_co_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
            clone.floors = [];
            clone.sourceFloors = [];
            clone.sourceL2Ids = [];
            clone.sourceL3Ids = [];
            clone.sourceL4Ids = [];
            clone.mergedIntoL3 = null;
            clone.mergedIntoL4 = null;
            clone.mergedIntoL5 = null;
            clone.isCarryOver = true;
            d[lvl].push(clone);
        }
    }
    await saveChatData();
    await syncExtensionPrompts();
}


// ── Parse range strings like "No.001-No.096", "#1-#96", or "第1-185楼" and match AI floors ──
function matchFloorsByRange(rangeStr, info = inspectChatFloors()) {
    const s = String(rangeStr || '').trim();
    if (!s) return [];
    const aiFloors = info.floors.filter(f => f.role === 'assistant');
    // Match serial-based range: No.001-No.096 or #001-#096
    const sm = /(?:No\.?|#)\s*(\d+)\s*[-–—~至到]+\s*(?:No\.?|#)?\s*(\d+)/i.exec(s);
    if (sm) {
        const a = Number(sm[1]), b = Number(sm[2]);
        const matched = [];
        for (const f of aiFloors) {
            const fm = /(\d+)/.exec(String(f.fields?.serial || ''));
            if (fm) {
                const n = Number(fm[1]);
                if (n >= a && n <= b) matched.push(f.index);
            }
        }
        if (matched.length) return matched;
        // Fallback: if serials weren't numbered, treat as 1-based AI floor count
        return aiFloors.slice(Math.max(0, a - 1), b).map(f => f.index);
    }
    // Match floor-index range: 1-185 or 第1至185楼
    const fm = /(\d+)\s*[-–—~至到]+\s*(\d+)/.exec(s);
    if (fm) {
        const a = Number(fm[1]), b = Number(fm[2]);
        return aiFloors.filter(f => f.index >= a && f.index <= b).map(f => f.index);
    }
    return [];
}

async function linkMemoryChildren(level, entry) {
    const d = getChatData();
    const info = inspectChatFloors();
    const floors = matchFloorsByRange(entry.range, info);
    if (level === 'L2') {
        entry.floors = floors;
        if (floors.length) {
            entry.floorStart = floors[0];
            entry.floorEnd = floors[floors.length - 1];
        }
        return floors.length;
    }
    if (level === 'L3') {
        const cands = (d.l2 || []).filter(x => !x.mergedIntoL3 && (!floors.length || (x.floorStart >= floors[0] && x.floorEnd <= floors[floors.length - 1])));
        entry.sourceL2Ids = cands.map(x => x.id);
        for (const x of cands) x.mergedIntoL3 = entry.id;
        return cands.length;
    }
    if (level === 'L4') {
        const cands = (d.l3 || []).filter(x => !x.mergedIntoL4);
        entry.sourceL3Ids = cands.map(x => x.id);
        for (const x of cands) x.mergedIntoL4 = entry.id;
        return cands.length;
    }
    if (level === 'L5') {
        const cands = (d.l4 || []).filter(x => !x.mergedIntoL5);
        entry.sourceL4Ids = cands.map(x => x.id);
        for (const x of cands) x.mergedIntoL5 = entry.id;
        return cands.length;
    }
    return 0;
}

async function relinkManualMemory(level, id) {
    const d = getChatData();
    const key = String(level || '').toLowerCase();
    const item = (d[key] || []).find(x => x.id === id);
    if (!item) throw new Error('未找到对应条目');
    pushUndo(`自动关联 ${level}：${item.title}`);
    const linked = await linkMemoryChildren(level, item);
    await saveChatData();
    await syncExtensionPrompts();
    return linked;
}

// ── Sync parent tier if a folded child tier was edited ──
async function syncParentAfterChildEdit(childLevel, childId) {
    const d = getChatData();
    const s = getSettings();
    let parentLevel = '', parentItem = null, childItem = null;
    if (childLevel === 'L2') {
        childItem = (d.l2 || []).find(x => x.id === childId);
        if (childItem?.mergedIntoL3) { parentLevel = 'L3'; parentItem = (d.l3 || []).find(x => x.id === childItem.mergedIntoL3); }
    } else if (childLevel === 'L3') {
        childItem = (d.l3 || []).find(x => x.id === childId);
        if (childItem?.mergedIntoL4) { parentLevel = 'L4'; parentItem = (d.l4 || []).find(x => x.id === childItem.mergedIntoL4); }
    } else if (childLevel === 'L4') {
        childItem = (d.l4 || []).find(x => x.id === childId);
        if (childItem?.mergedIntoL5) { parentLevel = 'L5'; parentItem = (d.l5 || []).find(x => x.id === childItem.mergedIntoL5); }
    }
    if (!parentItem || !childItem) return null;

    const sys = `你是记忆同步助手。用户手动修改了某段下级记忆（${childLevel}），请将修改后的最新事实精准同步到对应的上级总结（${parentLevel}）中，保留原格式与其余未变动内容，只输出更新后的完整上级总结文本。`;
    const usr = `【已修改的下级记忆 ${childLevel}：${childItem.title}】
${childItem.content}

【需要同步更新的上级总结 ${parentLevel}：${parentItem.title}】
${parentItem.content}`;
    const updated = await callLLM({ systemPrompt: sys, userPrompt: usr });
    if (updated) {
        pushUndo(`同步更新 ${parentLevel}：${parentItem.title}`);
        parentItem.content = updated.trim();
        await saveChatData();
        await syncExtensionPrompts();
    }
    return parentItem;
}


async function toggleLayerItemDisabled(level, id) {
    const d = getChatData();
    const key = String(level || '').toLowerCase();
    const item = (d[key] || []).find(x => x.id === id);
    if (!item) return null;
    item.disabled = !item.disabled;
    await saveChatData();
    await syncExtensionPrompts();
    return item.disabled;
}

async function addCustomCalendarNote({ date, isPlan = true, category = '约定', color = '#7b9e87', text }) {
    const d = getChatData();
    const cleanText = String(text || '').trim();
    if (!date || !cleanText) throw new Error('请填写日期和内容');
    d.customNotes ||= [];
    const item = {
        id: `cn_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        date: String(date).trim(),
        isPlan: Boolean(isPlan),
        category: isPlan ? '约定' : (String(category || '自定义').trim().slice(0, 6) || '自定义'),
        color: isPlan ? '#7b9e87' : (color || '#a67c52'),
        text: cleanText,
        createdAt: Date.now(),
    };
    d.customNotes.push(item);
    await saveChatData();
    await syncExtensionPrompts();
    return item;
}

async function deleteCustomCalendarNote(id) {
    const d = getChatData();
    d.customNotes = (d.customNotes || []).filter(x => x.id !== id);
    await saveChatData();
    await syncExtensionPrompts();
}

// ══════ src/ui.js ══════
let activeTab = 'overview';     // 'overview' | 'summaries' | 'settings'
let calMode = 'week';           // 'week' | 'month'
let calendarYM = null;
let weekOffset = 0;
let calendarSelectedDay = null;
let memoryView = 'desk';        // 'desk' | 'floors' | 'drafts'
let summaryPage = 1;
let unmergedL1Page = 1;
let deskPanel = '';             // '' | 'manual' | 'visibility' | 'import'
let editingLayer = null;        // { level, id } | null
let tierFilter = 'overview';    // 'overview' | 'L1' | 'L2' | 'L3' | 'L4' | 'L5'
let tierSubFilter = 'active';   // 'active' | 'folded' | 'missing'
let activeInjKey = '';
let activeVecSub = 'body';
let activeSumSub = 'l1';
let coPanelMode = ''; // '' | 'export' | 'import'
let coSelectedSnapId = '';
const nestedPageMap = {};
const openDetailsSet = new Set();
let manualTier = 'L2';          // 'L2' | 'L3' | 'L4' | 'L5'
let manualScope = 'since_last'; // 'since_last' | 'count' | 'range'
let inlineEditing = false;
let lastRenderedTimeline = null;
let busyStatus = '';
let calAddingNote = false;
let calNoteIsPlan = true;
let calNoteColor = 'var(--cn-tone-1)';
let bgTask = null; // { label, status: 'running'|'error'|'aborted', errorMsg, retryPayload }
let bgAbortCtrl = null;

// High-floor memoized timeline replay cache
let _tlCacheKey = '';
let _tlCacheVal = null;
function getCachedTimeline(chat, d) {
    const last = chat.length ? chat[chat.length - 1] : null;
    const key = `${chat.length}|${sig(last?.mes)}|${sig(d.timelineManual?.text)}|${d.timelineManual?.at ?? ''}|${(d.timelinePicks || []).length}|${Object.keys(d.storedSummaries || {}).length}`;
    if (key === _tlCacheKey && _tlCacheVal) return _tlCacheVal;
    _tlCacheKey = key;
    _tlCacheVal = replayTimeline(chat, {
        manual: d.timelineManual,
        picks: d.timelinePicks || [],
        storedSummaries: d.storedSummaries || {},
    });
    return _tlCacheVal;
}

const OPEN_KEY = 'cn-inline-tl-open';
const isInlineOpen = () => { try { return localStorage.getItem(OPEN_KEY) === '1'; } catch (_) { return false; } };
const setInlineOpen = v => { try { localStorage.setItem(OPEN_KEY, v ? '1' : '0'); } catch (_) { /* ignore */ } };

let _toastTimer = null;
function toast(msg, kind = 'info') {
    try {
        let el = document.getElementById('cn-toast');
        if (!el) {
            el = document.createElement('div');
            el.id = 'cn-toast';
            el.className = 'cn-toast';
            document.body.appendChild(el);
        }
        el.dataset.kind = kind;
        el.textContent = String(msg || '');
        el.classList.add('show');
        if (_toastTimer) clearTimeout(_toastTimer);
        _toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
    } catch (_) {
        console.log(`[古法总结:${kind}]`, msg);
    }
}

function insertIntoInput(text) {
    const ta = document.getElementById('send_textarea');
    if (!ta) return;
    const cur = ta.value || '';
    ta.value = cur + (cur && !/\n$/.test(cur) ? '\n' : '') + text;
    ta.dispatchEvent(new Event('input', { bubbles: true }));
    try { ta.focus({ preventScroll: true }); ta.setSelectionRange(ta.value.length, ta.value.length); } catch (_) { /* ignore */ }
}



function parseIsoDayNum(isoStr) {
    const m = /^(\d+)-(\d+)-(\d+)$/.exec(String(isoStr || ''));
    if (!m) return null;
    return Math.floor(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) / 86400000);
}

function dayNumToDate(n) {
    const dt = new Date(n * 86400000);
    return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate(), n };
}

function formatIntervalLabel(diff) {
    if (diff == null) return '';
    if (diff === 0) return '今天';
    if (diff === -1) return '昨天 · 间隔 1 天';
    if (diff === 1) return '明天 · 间隔 1 天';
    return diff < 0 ? `${Math.abs(diff)} 天前` : `${diff} 天后`;
}

let ledgerTab = '';
let tlArchiveSpan = 'week';
let calViewYear = 0;
let calViewMonth = 0;
let calSelectedIso = '';
let ledgerMenuOpen = false;
let ledgerEditOpen = false;
function computeStoryMetrics(info, st) {
    const chat = getCtx()?.chat || [];
    let aiCount = 0;
    let bodyChars = 0;
    for (const msg of chat) {
        if (!msg) continue;
        if (!msg.is_user && !msg.is_system) aiCount++;
        const raw = String(msg.mes || '');
        const clean = raw
            .replace(/<时间线>[\s\S]*?<\/时间线>/gi, '')
            .replace(/<meow_FM>[\s\S]*?<\/meow_FM>/gi, '')
            .replace(/<(?:thinking|thought|completion_check)[^>]*>[\s\S]*?<\/(?:thinking|thought|completion_check)>/gi, '')
            .replace(/<[^>]+>/g, '')
            .replace(/\s+/g, '');
        bodyChars += clean.length;
    }
    let dayText = '';
    const dayNums = [];
    if (st?.today?.n != null) dayNums.push(st.today.n);
    for (const ev of (st?.events || [])) {
        if (ev.date?.n != null) dayNums.push(ev.date.n);
    }
    if (dayNums.length) {
        const span = Math.max(...dayNums) - Math.min(...dayNums) + 1;
        dayText = span <= 1 ? '剧情第 1 天' : `剧情第 ${span} 天`;
    }
    const wordText = bodyChars >= 10000
        ? `约 ${(bodyChars / 10000).toFixed(1)} 万字`
        : `${bodyChars.toLocaleString()} 字`;
    return [dayText, `共 ${aiCount} 楼`, wordText].filter(Boolean);
}

function renderTopMilestoneHeatmapCard(info, st, d, heatmap) {
    const metrics = computeStoryMetrics(info, st);
    const legItems = [
        heatmap.fullCount > 0 ? `<span><i class="body"></i>发整楼（${heatmap.fullCount}）</span>` : '',
        heatmap.bodyOnlyCount > 0 ? `<span><i class="bodyonly"></i>仅发正文（${heatmap.bodyOnlyCount}）</span>` : '',
        heatmap.sumOnlyCount > 0 ? `<span><i class="sumonly"></i>仅发摘要（${heatmap.sumOnlyCount}）</span>` : '',
        heatmap.hidCount > 0 ? `<span><i class="hid"></i>已隐藏（${heatmap.hidCount}）</span>` : '',
        heatmap.visMissCount > 0 ? `<span><i class="miss"></i>无摘要（${heatmap.visMissCount}）</span>` : '',
        heatmap.hidMissCount > 0 ? `<span><i class="hid-miss"></i>隐藏未摘（${heatmap.hidMissCount}）</span>` : '',
    ].filter(Boolean).join('');
    const note = `共 ${info.aiCount} 层 · 隐藏 ${heatmap.hidCount} 层${heatmap.bucketSize > 1 ? ` · 每格 ${heatmap.bucketSize} 层` : ''}`;
    return `<section class="cn-hero cn-top-board">
      <div class="cn-dos-metrics">${metrics.map(m => `<span>${esc(m)}</span>`).join('<i class="cn-dos-sep" aria-hidden="true">·</i>')}</div>
      <div class="cn-top-hm">
        <div class="cn-top-hm-hd">
          <span>AI 楼层分布</span>
          <span class="cn-muted">${esc(note)}</span>
        </div>
        <div class="cn-bar">${heatmap.html}</div>
        ${legItems ? `<div class="cn-legend">${legItems}</div>` : ''}
      </div>
    </section>`;
}

function renderActiveLedgerCard(ledger) {
    const cCnt = ledger.casts.length;
    const sCnt = ledger.seeds.length;
    const xCnt = ledger.secrets.length;
    const aCnt = ledger.anchors.length;
    if (!ledgerTab) {
        if (cCnt > 0) ledgerTab = 'casts';
        else if (sCnt > 0 || (ledger.resolvedSeeds?.length || 0) > 0) ledgerTab = 'seeds';
        else if (xCnt > 0 || (ledger.resolvedSecrets?.length || 0) > 0) ledgerTab = 'secrets';
        else if (aCnt > 0) ledgerTab = 'anchors';
        else ledgerTab = 'casts';
    }
    const tabs = [
        { k: 'casts', lbl: '人物', n: cCnt },
        { k: 'seeds', lbl: '伏笔', n: sCnt },
        { k: 'secrets', lbl: '秘密', n: xCnt },
        { k: 'anchors', lbl: '锚点', n: aCnt },
    ];
    const toneClass = (tag) => {
        if (tag === '待解' || tag === '未知' || tag === '地点') return ' t2';
        if (tag === '物品' || tag === '约定') return ' t3';
        if (tag === '事实') return ' t4';
        return '';
    };
    const renderTagRow = (tag, body, { struck = false } = {}) => `<div class="cn-flow-row cn-kicker-row${struck ? ' struck' : ''}">
        <div class="cn-flow-kicker${struck ? '' : toneClass(tag)}">${esc(tag)}</div>
        <div class="cn-flow-txt">${esc(body)}</div>
      </div>`;

    let rowsHtml = '';
    if (ledgerTab === 'casts') {
        rowsHtml = cCnt
            ? ledger.casts.map(it => renderTagRow(it.name, it.text)).join('')
            : `<div class="cn-ldg-empty">暂无人物记录</div>`;
    } else if (ledgerTab === 'seeds') {
        const sortedSeeds = [...ledger.seeds].sort((a, b) => (a.tag === '推进' ? 0 : 1) - (b.tag === '推进' ? 0 : 1));
        const activeRows = sortedSeeds.map(it => renderTagRow(it.tag || '待解', it.text));
        const struckRows = (ledger.resolvedSeeds || []).map(it => renderTagRow(it.tag || '兑现', it.text, { struck: true }));
        rowsHtml = (activeRows.length || struckRows.length)
            ? [...activeRows, ...struckRows].join('')
            : `<div class="cn-ldg-empty">暂无未结伏笔</div>`;
    } else if (ledgerTab === 'secrets') {
        const sortedSecrets = [...ledger.secrets].sort((a, b) => (a.tag === '生疑' ? 0 : 1) - (b.tag === '生疑' ? 0 : 1));
        const activeRows = sortedSecrets.map(it => renderTagRow(it.tag || '未知', it.text));
        const struckRows = (ledger.resolvedSecrets || []).map(it => renderTagRow(it.tag || '揭晓', it.text, { struck: true }));
        rowsHtml = (activeRows.length || struckRows.length)
            ? [...activeRows, ...struckRows].join('')
            : `<div class="cn-ldg-empty">暂无未解秘密</div>`;
    } else {
        const catOrder = { '关系': 1, '物品': 2, '约定': 3, '地点': 4, '事实': 5 };
        const sortedAnchors = [...ledger.anchors].sort((a, b) => (catOrder[a.name] || 9) - (catOrder[b.name] || 9));
        rowsHtml = sortedAnchors.length
            ? sortedAnchors.map(it => renderTagRow(it.name, it.text)).join('')
            : `<div class="cn-ldg-empty">暂无记忆锚点</div>`;
    }

    const menuPop = ledgerMenuOpen ? `<div class="cn-calib-pop">
      <button type="button" data-cn-act="ledger-open-edit">手动修改</button>
      <button type="button" data-cn-act="ledger-calib-ai">AI 整理去重</button>
      ${ledger.hasOverride ? `<button type="button" data-cn-act="ledger-calib-reset">恢复自动</button>` : ''}
    </div>` : '';

    const editBox = ledgerEditOpen ? `<div class="cn-calib-box">
      <textarea class="cn-calib-ta" rows="8" spellcheck="false" placeholder="Cast:\n姓名｜一句话状态...\n\nSeeds:\n待解｜一句话伏笔...\n\nSecrets:\n未知｜一句话秘密与知情范围...\n\nAnchor:\n关系｜一句话事实...">${esc(formatActiveLedgerInjection(ledger, { rawEditable: true }))}</textarea>
      <div class="cn-calib-acts">
        <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="ledger-calib-save">保存并注入</button>
        <button type="button" class="cn-btn cn-btn-xs" data-cn-act="ledger-edit-cancel">取消</button>
      </div>
    </div>` : '';

    return `<section class="cn-card cn-ldg-card">
      <div class="cn-sec-hd cn-ldg-top">
        <span class="cn-ldg-title">当前脉络${ledger.hasOverride ? '<i class="cn-ldg-cal-dot" title="已校准">·</i>' : ''}</span>
        <div class="cn-ldg-more-wrap">
          <button type="button" class="cn-ldg-more${ledgerMenuOpen || ledgerEditOpen ? ' on' : ''}" data-cn-act="ledger-menu-toggle" title="手动修改或 AI 校准">···</button>
          ${menuPop}
        </div>
      </div>
      <div class="cn-ldg-seg">
        ${tabs.map(t => `<button type="button" class="${ledgerTab === t.k ? 'on' : ''}" data-cn-act="ledger-tab:${t.k}"><span>${t.lbl}</span>${t.n ? `<i>${t.n}</i>` : ''}</button>`).join('')}
      </div>
      ${editBox}
      <div class="cn-flow-list">${rowsHtml}</div>
    </section>`;
}

// ═══════════════════════════════════════════════════════════════════════
// 1. In-Chat Borderless Compact Timeline & Summary (Respects User Regex)
// ═══════════════════════════════════════════════════════════════════════
function renderInlineTimelineCard(st, fusedFields = null) {
    const s = getSettings();
    const open = isInlineOpen() || inlineEditing;
    const fut = st.plans.map((it, k) => ({ it, k, diff: diffOf(st, it) })).filter(x => !(x.it.picked && x.it.from === st.maybeAt));
    const maybeOn = s.enableTimelineBranches && st.maybe.length > 0 && st.maybeAt === st.at;
    const next = fut.find(x => x.diff == null || x.diff >= 0);

    const dateMain = st.today ? md(st.today) : esc(st.todayRaw || '时间线');
    const showWk = (s.calendarStyle || 'modern') === 'modern';
    const clockMatch = fusedFields?.time ? /\b\d{1,2}:\d{2}(?:\s*[-–~]\s*\d{1,2}:\d{2})?/.exec(String(fusedFields.time)) : null;
    const exactClock = clockMatch ? clockMatch[0].replace(/\s+/g, '') : '';
    const slotNote = st.note ? esc(st.note) : '';
    const subParts = [
        st.today ? String(st.today.y) : '',
        st.today && showWk ? `周${weekday(st.today)}` : '',
        slotNote,
        exactClock,
    ].filter(Boolean);
    const dateSub = subParts.join(' · ');

    let festTag = '';
    if (st.today) {
        const notes = Array.isArray(getChatData().customNotes) ? getChatData().customNotes : [];
        for (const n of notes) {
            if (n.isPlan) continue;
            const dn = parseIsoDayNum(n.date);
            if (dn == null) continue;
            const diff = dn - st.today.n;
            if (diff >= 0 && diff <= 7) {
                festTag = diff === 0 ? `${n.category || ''} · ${n.text}`.replace(/^ · /, '') : `${diff}天后 · ${n.text}`;
                break;
            }
        }
    }

    const head = `<button type="button" class="cn-tl-head" data-cn-act="tl-toggle" aria-expanded="${open}">
      <span class="cn-tl-day-inline">
        ${fusedFields?.serial ? `<span class="cn-tl-ser-plain">${esc(fusedFields.serial)}</span>` : ''}<span class="cn-tl-d1">${dateMain}</span>
        ${dateSub ? `<span class="cn-tl-d2">${dateSub}</span>` : ''}
        ${festTag ? `<span class="cn-tl-fest-pill">${esc(festTag)}</span>` : ''}
      </span>
      <span class="cn-tl-meta-r">
        <span class="cn-tl-counts">事件 ${st.events.length} · 约定 ${st.plans.length}</span>
      </span>
    </button>`;

    if (inlineEditing) {
        return `<div class="cn-tl open editing">${head}
          <div class="cn-tl-editor open">
            <textarea class="cn-tl-ta" rows="8" spellcheck="false">${esc(snapshotTimelineText(st))}</textarea>
            <div class="cn-tl-eh">一行一条：<code>今天|日期|时段</code>　<code>日期|事件</code>　<code>&gt;日期|约定</code></div>
            <div class="cn-tl-eacts">
              <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="tl-save">保存</button>
              <button type="button" class="cn-btn cn-btn-xs" data-cn-act="tl-cancel">取消</button>
              ${st.manual ? '<button type="button" class="cn-btn cn-btn-xs" data-cn-act="tl-unedit">撤销手改</button>' : ''}
            </div>
          </div>
        </div>`;
    }

    const otherYear = it => it.date && st.today && it.date.y !== st.today.y;
    const dateSmall = it => (it.date ? md(it.date, otherYear(it)) : esc(it.raw));
    const evRow = it => {
        const d = diffOf(st, it), today = d === 0;
        const kickerParts = [d != null ? shortRel(d) : '', today ? (it.slot || '') : dateSmall(it), !today ? (it.slot || '') : ''].filter(Boolean);
        return `<li class="cn-tl-it cn-tl-b ${today ? 'today' : 'past'}">
          <div class="cn-tl-bk">${esc(kickerParts.join(' · ') || '事件')}</div>
          <div class="cn-tl-bt">${esc(it.text)}</div>
        </li>`;
    };
    const maxEv = Number(s.timelineInjectEvents ?? 15);
    const injectedEvs = maxEv > 0 ? st.events.slice(-maxEv) : st.events;
    const onToday = injectedEvs.filter(it => diffOf(st, it) === 0);
    const before = injectedEvs.filter(it => diffOf(st, it) !== 0);
    const futRows = fut.map(({ it, k, diff }) => {
        const kParts = [diff != null ? shortRel(diff) : '', dateSmall(it)].filter(Boolean);
        return `<li class="cn-tl-it cn-tl-b fut">
          <button type="button" class="cn-tl-fb cn-tl-b-btn" data-cn-act="tl-pick:${k}">
            <div class="cn-tl-bk plan">${esc(kParts.join(' · '))}</div>
            <div class="cn-tl-bt">${esc(it.text)}</div>
          </button>
          <span class="cn-tl-acts" hidden><button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="tl-around:${k}">围绕它展开</button><button type="button" class="cn-btn cn-btn-xs" data-cn-act="tl-jump:${k}">跳到那天</button></span>
        </li>`;
    }).join('');
    const none = `<li class="cn-tl-it cn-tl-b empty"><div class="cn-tl-bt" style="opacity:.48;">暂无未来约定</div></li>`;
    const maybeRows = st.maybe.map((it, k) => {
        const d = diffOf(st, it);
        const kParts = [d != null ? shortRel(d) : '可能', it.date ? dateSmall(it) : ''].filter(Boolean);
        return `<li class="cn-tl-it cn-tl-b maybe${it.picked ? ' picked' : ''}">
          <button type="button" class="cn-tl-fb cn-tl-mbtn cn-tl-b-btn" data-cn-act="tl-maybe:${k}">
            <div class="cn-tl-bk plan">${esc(kParts.join(' · '))}</div>
            <div class="cn-tl-bt">${esc(it.text)}</div>
          </button>
        </li>`;
    }).join('');
    const maybeBlock = maybeOn ? `<div class="cn-tl-mhead">世界分岔</div><ol class="cn-tl-list cn-tl-maybe">${maybeRows}</ol>` : '';

    return `<div class="cn-tl${open ? ' open' : ''}">${head}
      <div class="cn-tl-mb"${open ? '' : ' hidden'}>
        <div class="cn-tl-scroll">
          ${before.length ? `<div class="cn-tl-past-fold"><button type="button" class="cn-tl-past-btn" data-cn-act="tl-past-toggle" aria-expanded="false">已注入过往（${before.length} 条）</button><ol class="cn-tl-list cn-tl-past-list" hidden>${before.map(evRow).join('')}</ol></div>` : ''}
          <ol class="cn-tl-list">${onToday.map(evRow).join('')}${futRows || none}</ol>${maybeBlock}
        </div>
        <div class="cn-tl-foot">
          <span class="cn-tl-fbtns">
            <button type="button" class="cn-tl-ghost-edit" data-cn-act="tl-edit">编辑</button>
          </span>
        </div>
      </div>
    </div>`;
}

function renderChatDecorations() {
    const ctx = getCtx();
    const s = getSettings();
    const d = getChatData();
    if (!ctx || !s.enabled) return;
    const chat = ctx.chat || [];
    const st = getCachedTimeline(chat, d);
    lastRenderedTimeline = st;

    const mesNodes = document.querySelectorAll('#chat .mes');
    for (const mes of mesNodes) {
        const idx = Number(mes.getAttribute('mesid'));
        if (!Number.isFinite(idx) || !chat[idx] || chat[idx].is_user) continue;
        const mesText = mes.querySelector('.mes_text');
        if (!mesText) continue;

        const raw = String(chat[idx].mes || '');
        const msgSig = sig(raw) + '|' + (st.at === idx ? sig(snapshotTimelineText(st)) + '|' + inlineEditing + '|' + sig(JSON.stringify(d.timelinePicks || [])) : 'old');
        if (mesText.dataset.cnRenderedSig === msgSig) continue;

        // v4.0.7 极简减负：原标签 <时间线>/<meow_FM> 交由「仅显示」正则隐藏，插件绝不遍历或修改任何正文 DOM 节点
        for (const el of mesText.querySelectorAll('.cn-inline-wrap')) {
            el.remove();
        }
        const fm = extractMeowFM(raw);
        const stored = d.storedSummaries?.[idx];
        const summaryFields = fm ? fm.fields : (stored?.text ? parseStructuredBlock(stored.text.replace(/<\/?meow_FM\s*>/gi, '')) : null);

        const wrap = document.createElement('div');
        wrap.className = 'cn-inline-wrap';

        let html = '';
        const hasTlHere = false; // v4.1.0: 楼底统一单卡片（日期/时间/标题/地点/天气一体化，总览日历自动从摘要剥离）
        const hasSumBody = Boolean(summaryFields && (
            (summaryFields.plot && summaryFields.plot.trim() && summaryFields.plot.trim() !== '无') ||
            (summaryFields.echo && summaryFields.echo.trim() && summaryFields.echo.trim() !== '无')
        ));
        const hasSumHere = Boolean(hasSumBody && !mesText.querySelector('.meow-fm-ghost'));
        let aiSeq = 0;
        for (let k = 0; k <= idx; k++) { if (chat[k] && !chat[k].is_user) aiSeq++; }
        const fallbackSerial = `No.${String(Math.max(1, aiSeq)).padStart(3, '0')}`;
        if (hasTlHere) {
            html += renderInlineTimelineCard(st, null);
        }
        if (hasSumHere) {
            const tmFloor = /今天[｜|](\d{4}[.\-/]\d{1,2}[.\-/]\d{1,2})/.exec(raw);
            let fallbackDatePrefix = '';
            if (tmFloor) {
                const dn = parseIsoDayNum(tmFloor[1].replace(/[.\/]/g, '-'));
                const dObj = dn != null ? dayNumToDate(dn) : null;
                fallbackDatePrefix = `${tmFloor[1]}${dObj ? ` 星期${weekday(dObj)}` : ''}`;
            } else if (st.today) {
                fallbackDatePrefix = `${st.today.y}.${String(st.today.m).padStart(2, '0')}.${String(st.today.d).padStart(2, '0')} 星期${weekday(st.today)}`;
            }
            const floorTitle = extractMessageTitle(raw);
            html += renderSummaryCardHtml(summaryFields, { compact: chat.length - 1 - idx > 5, detKey: String(idx), openSet: openDetailsSet, hasSiblingTimeline: false, fallbackDatePrefix, fallbackSerial, floorTitle });
        }
        if (html) {
            wrap.innerHTML = html;
            mesText.appendChild(wrap);
        }
        mesText.dataset.cnRenderedSig = msgSig;
    }
}

// ═══════════════════════════════════════════════════════════════════════
// 2. Overview Tab — Koan Epigraph + Week/Month Calendar + Model Input Tokens
// ═══════════════════════════════════════════════════════════════════════
function renderTimelineArchiveCard(st) {
    const ctx = getCtx();
    const d = getChatData();
    const chat = ctx?.chat || [];
    const todayDate = st.today || null;
    const todayIso = todayDate ? iso(todayDate) : '';

    // 1. Collect per-day summary counts (attributed to landing day) & cross-day spans from all assistant floors
    const dayCounts = new Map();     // iso -> { count, serials[], spans[] }
    const spanMeta = new Map();      // iso -> 'start' | 'mid' | 'end'
    let latestFloorDate = todayDate;

    const ensureDay = (isoKey) => {
        if (!dayCounts.has(isoKey)) dayCounts.set(isoKey, { count: 0, serials: [], spans: [] });
        return dayCounts.get(isoKey);
    };

    for (let i = 0; i < chat.length; i++) {
        const m = chat[i];
        if (!m || m.is_user) continue;
        const raw = String(m.mes || '');
        const fm = extractMeowFM(raw) || (d.storedSummaries?.[i]?.text ? { fields: parseStructuredBlock(String(d.storedSummaries[i].text).replace(/<\/?meow_FM\s*>/gi, '')) } : null);
        if (!fm?.fields) continue;
        const { startDate, endDate, daySpan } = splitSummaryTimeParts(fm.fields.time || '');
        const land = endDate || startDate;
        if (!land) continue;
        if (!latestFloorDate || land.n > latestFloorDate.n) latestFloorDate = land;

        const landIso = iso(land);
        const rec = ensureDay(landIso);
        rec.count += 1;
        if (fm.fields.serial) rec.serials.push(fm.fields.serial);

        if (startDate && endDate && daySpan > 0 && daySpan <= 14) {
            rec.spans.push(`${startDate.m}.${startDate.d}→${endDate.m}.${endDate.d}`);
            for (let dn = startDate.n; dn <= endDate.n; dn++) {
                const k = iso(dayNumToDate(dn));
                const role = dn === startDate.n ? 'start' : (dn === endDate.n ? 'end' : 'mid');
                if (!spanMeta.has(k) || role === 'mid') spanMeta.set(k, role);
            }
        }
    }

    // 2. Collect dated Appointments (约定 from Seeds/plans) & user Custom Notes
    const dayPlans = new Map(); // iso -> [{ kind, text, id }]
    const addPlan = (isoKey, item) => {
        if (!isoKey) return;
        if (!dayPlans.has(isoKey)) dayPlans.set(isoKey, []);
        const arr = dayPlans.get(isoKey);
        if (!arr.some(x => x.text === item.text && x.id === item.id)) arr.push(item);
    };
    for (const it of (st.plans || [])) {
        if (it.date) addPlan(iso(it.date), { kind: 'plan', text: it.text, id: '' });
    }
    for (const n of (d.customNotes || [])) {
        if (n.date) addPlan(n.date, { kind: n.isPlan ? 'plan' : 'note', text: n.text, id: n.id || '' });
    }

    // 3. Determine visible month
    const anchorDate = latestFloorDate || todayDate || { y: new Date().getFullYear(), m: new Date().getMonth() + 1, d: new Date().getDate() };
    if (!calViewYear || !calViewMonth) {
        calViewYear = anchorDate.y;
        calViewMonth = anchorDate.m;
    }
    const y = calViewYear, mo = calViewMonth;
    const daysInMonth = new Date(Date.UTC(y, mo, 0)).getUTCDate();
    // Monday-first grid: Mon=0 .. Sun=6
    const firstDow = (new Date(Date.UTC(y, mo - 1, 1)).getUTCDay() + 6) % 7;

    const cells = [];
    for (let b = 0; b < firstDow; b++) cells.push('<span class="cn-cal-empty"></span>');
    for (let day = 1; day <= daysInMonth; day++) {
        const k = `${y}-${String(mo).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const rec = dayCounts.get(k);
        const cnt = rec ? rec.count : 0;
        const heat = cnt >= 7 ? 4 : (cnt >= 4 ? 3 : (cnt >= 2 ? 2 : (cnt === 1 ? 1 : 0)));
        const spRole = spanMeta.get(k) || '';
        const hasPlan = (dayPlans.get(k)?.length || 0) > 0;
        const isToday = k === todayIso;
        const isSel = k === calSelectedIso;
        const cls = [
            'cn-cal-day',
            heat ? `heat-${heat}` : '',
            spRole ? `span-${spRole}` : '',
            hasPlan ? 'has-plan' : '',
            isToday ? 'is-today' : '',
            isSel ? 'is-sel' : '',
        ].filter(Boolean).join(' ');
        cells.push(`<button type="button" class="${cls}" data-cn-act="cal-pick-day:${k}" title="${cnt ? `${cnt}条摘要` : ''}"><span>${day}</span>${hasPlan ? '<i class="cn-cal-pdot"></i>' : ''}</button>`);
    }

    // 4. Compact add-date / appointment form
    const addFormHtml = calAddingNote ? `<div class="cn-cal-add-box">
      <div class="cn-cal-add-row">
        <div class="cn-seg cn-seg-sm">
          <button type="button" class="${calNoteIsPlan ? 'on' : ''}" data-cn-act="cal-note-type:plan">约定</button>
          <button type="button" class="${!calNoteIsPlan ? 'on' : ''}" data-cn-act="cal-note-type:custom">纪念/事项</button>
        </div>
        <input type="text" class="cn-cal-note-date" style="width:104px;" value="${esc(calSelectedIso || todayIso || `${y}-${String(mo).padStart(2, '0')}-01`)}" placeholder="YYYY-MM-DD">
      </div>
      <div class="cn-cal-add-row">
        <input type="text" class="cn-cal-note-txt" style="flex:1;" placeholder="输入约定或重要日期说明">
        <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="cal-note-save">添加</button>
      </div>
    </div>` : '';

    // 5. Whisper detail bar when a day is tapped (ONLY summary count + appointments/notes, NEVER a wall of titles!)
    let detailHtml = '';
    if (calSelectedIso) {
        const selDn = parseIsoDayNum(calSelectedIso);
        const selD = selDn != null ? dayNumToDate(selDn) : null;
        const selLabel = selD ? `${selD.m}月${selD.d}日 · 周${weekday(selD)}` : calSelectedIso;
        const rec = dayCounts.get(calSelectedIso);
        const plans = dayPlans.get(calSelectedIso) || [];
        const serRange = rec?.serials?.length
            ? (rec.serials.length === 1 ? rec.serials[0] : `${rec.serials[0]}–${rec.serials[rec.serials.length - 1]}`)
            : '';
        const spanNote = rec?.spans?.length ? ` · 含跨天 ${rec.spans.join('、')}` : '';
        const countTxt = rec?.count
            ? `共 ${rec.count} 条摘要${serRange ? `（${serRange}）` : ''}${spanNote}`
            : (plans.length ? '' : '当日暂无剧情摘要');

        detailHtml = `<div class="cn-cal-whisper">
          <div class="cn-cal-wh-top">
            <strong>${esc(selLabel)}</strong>
            ${countTxt ? `<span class="cn-cal-wh-cnt">${esc(countTxt)}</span>` : ''}
          </div>
          ${plans.length ? `<ul class="cn-cal-wh-plans">${plans.map(p => `<li><span class="cn-cal-wh-tag">${p.kind === 'plan' ? '约定' : '事项'}</span><span>${esc(p.text)}</span>${p.id ? `<button type="button" class="cn-del-link" data-cn-act="cal-note-del:${p.id}">删</button>` : ''}</li>`).join('')}</ul>` : ''}
        </div>`;
    } else {
        const totalPlans = [...dayPlans.values()].reduce((s, a) => s + a.length, 0);
        detailHtml = `<div class="cn-cal-foot-hint">
          <span>颜色越深代表当日剧情越密集${totalPlans ? ` · 共 ${totalPlans} 条约定/日程` : ''}</span>
          <span class="cn-cal-legend"><i class="h1"></i><i class="h2"></i><i class="h3"></i><i class="h4"></i></span>
        </div>`;
    }

    return `<section class="cn-card cn-cal-card">
      <div class="cn-sec-hd cn-arc-hd">
        <span class="cn-arc-title">日历<small>${y}年${mo}月</small></span>
        <div class="cn-arc-hd-r">
          <button type="button" class="cn-cal-nav" data-cn-act="cal-month-prev" title="上个月">‹</button>
          <button type="button" class="cn-cal-nav" data-cn-act="cal-month-next" title="下个月">›</button>
          <button type="button" class="cn-arc-add" data-cn-act="cal-add-toggle" title="添加约定或重要日期">${calAddingNote ? '×' : '+'}</button>
        </div>
      </div>
      ${addFormHtml}
      <div class="cn-cal-wds"><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span></div>
      <div class="cn-cal-grid">${cells.join('')}</div>
      ${detailHtml}
    </section>`;
}

function renderAdaptiveHeatmap(info, d) {
    const s = getSettings();
    const aiFloors = info.floors.filter(f => f.role === 'assistant');
    const total = aiFloors.length;
    if (!total) return { html: '<span class="cn-muted">暂无楼层</span>', bucketSize: 1, fullCount: 0, bodyOnlyCount: 0, sumOnlyCount: 0, hidCount: 0, visMissCount: 0, hidMissCount: 0 };

    const visAi = aiFloors.filter(f => !f.isHidden);
    const keepRecentCount = Math.max(1, Number(s.keepRecentFloors ?? 4));
    const keepBodyCount = Math.max(0, Number(s.trimToSummaryDepth ?? 4));
    const extraSumCount = Math.max(0, Number(s.extraSummaryFloors ?? 0));
    const maxSendCount = extraSumCount > 0 ? (keepBodyCount + extraSumCount) : 0;
    const hasHigherMemory = (d?.l2?.length || 0) + (d?.l3?.length || 0) + (d?.l4?.length || 0) + (d?.l5?.length || 0) > 0;
    const protectedSet = new Set(visAi.slice(-keepRecentCount).map(f => f.index));
    const maxSendSet = maxSendCount > 0 ? new Set(visAi.slice(-maxSendCount).map(f => f.index)) : null;
    const keepBodySet = keepBodyCount > 0 ? new Set(visAi.slice(-keepBodyCount).map(f => f.index)) : new Set();

    const classify = (f) => {
        if (f.isHidden) {
            return (!f.hasSummary && !f.absorbedTier) ? 'hid-miss' : 'hid';
        }
        if (maxSendSet && !maxSendSet.has(f.index)) return 'hid';
        if (s.skipSummarizedFloors && f.absorbedTier && !protectedSet.has(f.index) && hasHigherMemory) {
            return 'hid';
        }
        if (!f.hasSummary && !f.absorbedTier) return 'miss';
        if (keepBodySet.has(f.index)) return 'body';
        return 'sumonly';
    };

    const kinds = aiFloors.map(f => ({ f, kind: classify(f) }));
    const fullCount = kinds.filter(x => x.kind === 'body').length;
    const bodyOnlyCount = kinds.filter(x => x.kind === 'bodyonly').length;
    const sumOnlyCount = kinds.filter(x => x.kind === 'sumonly').length;
    const hidCount = kinds.filter(x => x.kind === 'hid').length;
    const visMissCount = kinds.filter(x => x.kind === 'miss').length;
    const hidMissCount = kinds.filter(x => x.kind === 'hid-miss').length;

    let bucketSize = 1;
    if (total > 1200) bucketSize = 20;
    else if (total > 500) bucketSize = 10;
    else if (total > 120) bucketSize = 5;

    const lblMap = {
        body: '发整楼（正文+摘要）',
        bodyonly: '仅发正文（摘要已裁）',
        sumonly: '仅发摘要（正文已裁）',
        hid: '已隐藏/跳过',
        miss: '无摘要',
        'hid-miss': '隐藏未摘',
    };

    const cells = [];
    for (let i = 0; i < total; i += bucketSize) {
        const group = kinds.slice(i, i + bucketSize);
        const first = group[0].f;
        const last = group[group.length - 1].f;
        const cFull = group.filter(x => x.kind === 'body').length;
        const cBodyOnly = group.filter(x => x.kind === 'bodyonly').length;
        const cSum = group.filter(x => x.kind === 'sumonly').length;
        const cHid = group.filter(x => x.kind === 'hid').length;
        const cMiss = group.filter(x => x.kind === 'miss').length;
        const cHidMiss = group.filter(x => x.kind === 'hid-miss').length;

        let cls = 'hid';
        if (cHidMiss > 0) cls = 'hid-miss';
        else if (cFull > 0) cls = 'body';
        else if (cBodyOnly > 0) cls = 'bodyonly';
        else if (cSum > 0) cls = 'sumonly';
        else if (cMiss > 0) cls = 'miss';
        else cls = 'hid';

        const title = bucketSize === 1
            ? `第 ${first.index} 楼 · ${lblMap[group[0].kind]}`
            : `第 ${first.index}–${last.index} 楼 · 整楼 ${cFull}${cBodyOnly ? ` / 仅正文 ${cBodyOnly}` : ''} / 仅摘要 ${cSum} / 隐藏 ${cHid}`;
        cells.push(`<span class="cn-bar-cell ${cls}" title="${esc(title)}" data-cn-act="jump-floor:${first.index}"></span>`);
    }
    return { html: cells.join(''), bucketSize, fullCount, bodyOnlyCount, sumOnlyCount, hidCount, visMissCount, hidMissCount };
}

function renderLatestMemoryPeek(d) {
    const pick = (arr, label) => (arr?.length ? { item: arr[arr.length - 1], label } : null);
    const latest = pick(d.l5, 'L5 总纲') || pick(d.l4, 'L4 分卷') || pick(d.l3, 'L3 章节') || pick(d.l2, 'L2 小结');
    if (!latest) return '';
    return `<section class="cn-card cn-peek">
      <div class="cn-sec-hd">
        <span>最近高层总结</span>
        <button type="button" class="cn-link-floor" data-cn-act="tab:summaries">前往记忆 ›</button>
      </div>
      <div class="cn-peek-row">
        <span class="cn-tier-pill">${latest.label}</span>
        <strong class="cn-peek-title">${esc(latest.item.time ? cleanDisplayTime(latest.item.time) : (latest.item.range || latest.item.title || ""))}</strong>
        <span class="cn-muted">${esc(latest.item.range)}</span>
      </div>
    </section>`;
}

function renderOverviewTab() {
    const ctx = getCtx();
    const d = getChatData();
    const info = inspectChatFloors();
    const hier = getActiveMemoryHierarchy(d);
    const conflicts = detectPresetConflicts();
    const st = getCachedTimeline(ctx?.chat || [], d);

    const headerSnap = buildHeaderMemoryPrompt();
    const liveCtx = computeContextTokenStats();
    const saved = d.lastInjection?.stats || {};
    const tlTok = Number(saved.timelineTokens ?? headerSnap.stats.timelineTokens ?? 0);
    const l5Tok = Number(saved.l5Tokens ?? headerSnap.stats.l5Tokens ?? 0);
    const l4Tok = Number(saved.l4Tokens ?? headerSnap.stats.l4Tokens ?? 0);
    const l3Tok = Number(saved.l3Tokens ?? headerSnap.stats.l3Tokens ?? 0);
    const l2Tok = Number(saved.l2Tokens ?? headerSnap.stats.l2Tokens ?? 0);
    const ledgerTok = Number(saved.ledgerTokens ?? headerSnap.stats.ledgerTokens ?? 0);
    const recRawFull = d.lastRecall?.text || '';
    const legacyBlocks = (!d.lastRecall?.bodyText && !d.lastRecall?.summaryText && recRawFull)
        ? recRawFull.split(/(?=【第\s*\d+\s*楼(?:历史)?(?:原文|摘要)回溯)/g).filter(b => /^【第\s*\d+\s*楼/.test(b.trim()))
        : [];
    const recBodyTxt = d.lastRecall?.bodyText || legacyBlocks.filter(b => b.includes('原文回溯')).join('\n\n').trim();
    const recSumTxt = d.lastRecall?.summaryText || legacyBlocks.filter(b => b.includes('摘要回溯')).join('\n\n').trim();
    const recBodyCount = Number(saved.recallBodyCount ?? d.lastRecall?.bodyCount ?? (d.lastRecall?.items?.filter(x => x.mode === 'body').length || (recBodyTxt ? 1 : 0)));
    const recSumCount = Number(saved.recallSummaryCount ?? d.lastRecall?.summaryCount ?? (d.lastRecall?.items?.filter(x => x.mode === 'summary').length || (recSumTxt ? 1 : 0)));
    const recTok = Number(saved.recallTokens || (recRawFull ? estimateTokens(recRawFull) : 0) || headerSnap.stats.recallTokens || 0);
    const recBodyTok = Number(saved.recallBodyTokens || (recBodyTxt ? (recSumTxt ? estimateTokens(recBodyTxt) : recTok) : 0));
    const recSumTok = Number(saved.recallSummaryTokens || (recSumTxt ? (recBodyTxt ? estimateTokens(recSumTxt) : recTok) : 0));
    const outTok = Number(saved.outputTokens ?? 0);
    const ctxTok = Number(liveCtx.contextTokens || 0);
    const l1Tok = Number(liveCtx.l1Tokens || 0);

    // Use real captured full prompt tokens (System + Preset + Char + WorldInfo + Chat + Memory) when available
    const memAndPromptTok = tlTok + l5Tok + l4Tok + l3Tok + l2Tok + ledgerTok + recTok + outTok;
    const latestAiMsg = [...(ctx?.chat || [])].reverse().find(m => m && !m.is_user);
    const apiPromptTok = Number(
        latestAiMsg?.extra?.usage?.prompt_tokens
        || latestAiMsg?.extra?.prompt_tokens
        || latestAiMsg?.extra?.input_tokens
        || 0
    );
    const capturedTok = apiPromptTok > 0 ? apiPromptTok : Number(d.lastRealInputTokens || 0);
    const hasRealInput = capturedTok > 0;
    const modelInputTok = hasRealInput ? capturedTok : (ctxTok + memAndPromptTok);
    const otherPromptTok = Math.max(0, modelInputTok - ctxTok - memAndPromptTok);
    const memSharePct = modelInputTok > 0 ? ((memAndPromptTok / modelInputTok) * 100).toFixed(1) : '0.0';
    const pctOfInput = n => (modelInputTok > 0 ? Math.min(100, Math.round((Number(n || 0) / modelInputTok) * 100)) : 0);

    const heatmap = renderAdaptiveHeatmap(info, d);
    const ledger = computeActiveLedger();

    return `
      ${conflicts.length ? `<div class="cn-warn">当前预设启用了旧版条目（${esc(conflicts.join('、'))}），建议关闭以免重复输出。</div>` : ''}

      ${renderTopMilestoneHeatmapCard(info, st, d, heatmap)}

      ${renderActiveLedgerCard(ledger)}

      ${renderTimelineArchiveCard(st)}

      <section class="cn-card">
        <div class="cn-sec-hd">
          <span>本轮 Token 分布</span>
          <button type="button" class="cn-btn cn-btn-xs" data-cn-act="refresh-tokens">↻ 刷新</button>
        </div>
        <div class="cn-tok-summary">
          <div class="cn-tok-box">
            <span>本轮总输入</span>
            <b>${modelInputTok.toLocaleString()}</b>
            
          </div>
          <div class="cn-tok-box">
            <span>本插件注入</span>
            <b>${memAndPromptTok.toLocaleString()}</b>
          </div>
        </div>
        <button type="button" class="cn-tok-bar cn-tok-bar-single cn-tok-bar-btn" data-cn-act="inj-sel:ratio" title="点击查看各项占比">
          <span class="t-mem-all" style="width:${Math.min(100, Number(pctOfInput(memAndPromptTok)))}%"></span>
        </button>       ${(() => {
            const outPrompt = buildOutputRulesPrompt();
            const activeL1Floors = info.floors.filter(f => f.role === 'assistant' && !f.isHidden && f.hasSummary && !f.absorbedTier);
            const activeL1Text = activeL1Floors.length
                ? activeL1Floors.map(f => `【第 ${f.index} 楼 ${f.fields?.serial || ''}】\n${f.summaryRaw}`).join('\n\n')
                : '当前上下文中暂无未收纳的 L1 摘要。';
            const sumAllTok = l1Tok + l2Tok + l3Tok + l4Tok + l5Tok;
            const inspectMap = {
                ratio: {
                    lbl: '本轮占比明细',
                    meta: `本插件注入占 ${memSharePct}%`,
                    isBreakdown: true,
                    pctOnly: true,
                    rows: [
                        { name: '本插件注入', tok: memAndPromptTok },
                        { name: '对话正文', tok: ctxTok },
                        ...(hasRealInput ? [{ name: '系统提示词', tok: otherPromptTok }] : []),
                    ],
                    total: Math.max(1, modelInputTok),
                },
                sum: {
                    lbl: '分级摘要',
                    meta: `共 ${sumAllTok.toLocaleString()} Tokens`,
                    isSumTabs: true,
                    tabs: [
                        { k: 'l1', lbl: `L1 (${l1Tok.toLocaleString()})`, txt: activeL1Text },
                        { k: 'l2', lbl: `L2 (${l2Tok.toLocaleString()})`, txt: headerSnap.l2Text || '本轮未注入 L2 小结。' },
                        { k: 'l3', lbl: `L3 (${l3Tok.toLocaleString()})`, txt: headerSnap.l3Text || '本轮未注入 L3 章节。' },
                        { k: 'l4', lbl: `L4 (${l4Tok.toLocaleString()})`, txt: headerSnap.l4Text || '本轮未注入 L4 分卷。' },
                        { k: 'l5', lbl: `L5 (${l5Tok.toLocaleString()})`, txt: headerSnap.l5Text || '本轮未注入 L5 总纲。' },
                    ],
                },
                tl: { lbl: '时间线', meta: `${st.events.length} 事件 / ${st.plans.length} 约定 · ${tlTok.toLocaleString()} Tokens`, txt: headerSnap.timelineText || '本轮未注入时间线。' },
                ldg: { lbl: '当前脉络', meta: `人物 ${ledger.casts.length} · 伏笔 ${ledger.seeds.length} · 秘密 ${ledger.secrets.length} · 锚点 ${ledger.anchors.length} · ${ledgerTok.toLocaleString()} Tokens`, txt: headerSnap.ledgerText || '本轮暂无活跃脉络条目。' },
                vec: {
                    lbl: '向量召回',
                    meta: `正文 ${recBodyCount} 条 (${recBodyTok.toLocaleString()}) · 摘要 ${recSumCount} 条 (${recSumTok.toLocaleString()})`,
                    isVec: true,
                    bodyTxt: recBodyTxt.trim() || '本轮未命中已隐藏楼层的正文召回。',
                    sumTxt: recSumTxt.trim() || '本轮未命中已隐藏楼层的摘要召回。',
                },
                out: { lbl: '规则提示词', meta: `${outTok.toLocaleString()} Tokens`, txt: outPrompt || '未启用规则提示词。' },
                base: (() => {
                    const curChar = ctx?.characters?.[ctx?.characterId] || null;
                    const estChar = curChar ? estimateTokens([curChar.description, curChar.personality, curChar.scenario, curChar.mes_example, curChar.system_prompt, curChar.post_history_instructions].filter(Boolean).join('\n')) : 0;
                    const estPersona = estimateTokens(ctx?.powerUserSettings?.persona_description || '');
                    const charT = Number(saved.charCardTokens ?? estChar ?? 0);
                    const personaT = Number(saved.personaTokens ?? estPersona ?? 0);
                    const otherExtT = Number(saved.otherExtTokens ?? 0);
                    const remainAfterFixed = Math.max(0, otherPromptTok - charT - personaT - otherExtT);
                    const rawPresetT = Number(saved.presetTokens ?? 0);
                    const presetT = rawPresetT > 0 ? Math.min(rawPresetT, remainAfterFixed) : remainAfterFixed;
                    const worldInfoT = Math.max(0, remainAfterFixed - presetT);
                    const rows = [
                        { name: '预设', tok: presetT },
                        { name: '世界书', tok: worldInfoT },
                        { name: '角色卡', tok: charT },
                        { name: '用户设定', tok: personaT },
                        ...(otherExtT > 0 ? [{ name: '其他扩展', tok: otherExtT }] : []),
                    ];
                    return {
                        lbl: '系统提示词',
                        meta: `共 ${otherPromptTok.toLocaleString()} Tokens`,
                        isBreakdown: true,
                        rows,
                        total: Math.max(1, otherPromptTok),
                    };
                })(),
            };
            const cur = activeInjKey ? inspectMap[activeInjKey] : null;
            const cellBtn = (key, label, val, full = false) => `<button type="button" class="cn-tok-cell${activeInjKey === key ? ' on' : ''}"${full ? ' style="grid-column:1/-1;"' : ''} data-cn-act="inj-sel:${key}"><span>${label}</span><b>${val.toLocaleString()}</b></button>`;
            return `
        <div class="cn-tok-grid">
          <div><span>对话正文</span><b>${ctxTok.toLocaleString()}</b></div>
          ${cellBtn('sum', '分级摘要', sumAllTok)}
          ${cellBtn('ldg', '当前脉络', ledgerTok)}
          ${cellBtn('tl', '时间线', tlTok)}
          ${cellBtn('vec', '向量召回', recTok)}
          ${cellBtn('out', '规则提示词', outTok)}
          ${hasRealInput ? cellBtn('base', '系统提示词', otherPromptTok, true) : ''}
        </div>
        ${cur ? `
          <div class="cn-tok-inspect">
            <div class="cn-tok-inspect-hd">
              <span class="cn-inj-meta">${esc(cur.lbl)} · ${esc(cur.meta)}</span>
              <button type="button" class="cn-del-link" data-cn-act="inj-sel:">收起</button>
            </div>
            ${cur.isSumTabs ? `
              <div class="cn-seg cn-seg-sum" style="margin-bottom:6px;">
                ${cur.tabs.map(t => `<button type="button" class="${activeSumSub === t.k ? 'on' : ''}" data-cn-act="sum-sub:${t.k}">${esc(t.lbl)}</button>`).join('')}
              </div>
              <pre class="cn-inj-pre">${esc((cur.tabs.find(t => t.k === activeSumSub) || cur.tabs[0]).txt)}</pre>
            ` : cur.isVec ? `
              <div class="cn-seg" style="margin-bottom:6px;">
                <button type="button" class="${activeVecSub !== 'sum' ? 'on' : ''}" data-cn-act="vec-sub:body">正文召回 (${recBodyCount}条)</button>
                <button type="button" class="${activeVecSub === 'sum' ? 'on' : ''}" data-cn-act="vec-sub:sum">摘要召回 (${recSumCount}条)</button>
              </div>
              <pre class="cn-inj-pre">${esc(activeVecSub === 'sum' ? cur.sumTxt : cur.bodyTxt)}</pre>
            ` : cur.isBreakdown ? `
              <div class="cn-bd-list">
                ${cur.rows.map(r => {
                    const pct = Math.min(100, (r.tok / cur.total) * 100);
                    return `<div class="cn-bd-row">
                      <div class="cn-bd-top"><span>${esc(r.name)}</span><b>${cur.pctOnly ? `${pct.toFixed(1)}%` : `${r.tok.toLocaleString()} <small>${pct.toFixed(1)}%</small>`}</b></div>
                      <div class="cn-bd-bar"><i style="width:${pct.toFixed(1)}%"></i></div>
                    </div>`;
                }).join('')}
              </div>
            ` : `<pre class="cn-inj-pre">${esc(cur.txt)}</pre>`}
          </div>
        ` : ''}`;
        })()}
        </section>


      <section class="cn-kpis-5">
        <div class="cn-kpi"><b>${info.hasSummary}</b><span>L1 摘要</span></div>
        <div class="cn-kpi"><b>${(d.l2 || []).length}</b><span>L2 小结</span></div>
        <div class="cn-kpi"><b>${(d.l3 || []).length}</b><span>L3 章节</span></div>
        <div class="cn-kpi"><b>${(d.l4 || []).length}</b><span>L4 分卷</span></div>
        <div class="cn-kpi"><b>${hier.activeL5.length}</b><span>L5 总纲</span></div>
        <div class="cn-kpi"><b>${ledger.casts.length + ledger.seeds.length + ledger.secrets.length + ledger.anchors.length}</b><span>当前脉络</span></div>
      </section>
    `;
}

// ═══════════════════════════════════════════════════════════════════════
// 3. Editing Desk ("剪辑台" — Harmonious Toolbar + Dedicated Manual Sheet + Unified L1–L5 Headers)
// ═══════════════════════════════════════════════════════════════════════
function renderJournalL1Row(f, isFolded = false) {
    const serial = f.fields?.serial || `#${f.index}`;
    let time = cleanDisplayTime(f.fields?.time || '');
    if (time && !/\d{4}[.\-/]\d{1,2}[.\-/]\d{1,2}/.test(time)) {
        const ctx = getCtx();
        const rawMes = String(ctx?.chat?.[f.index]?.mes || '');
        const tm = /今天[｜|](\d{4}[.\-/]\d{1,2}[.\-/]\d{1,2})/.exec(rawMes);
        if (tm) {
            const dn = parseIsoDayNum(tm[1].replace(/[.\/]/g, '-'));
            const dObj = dn != null ? dayNumToDate(dn) : null;
            const wk = dObj ? ` 星期${weekday(dObj)}` : '';
            time = `${tm[1]}${wk} ${time}`;
        }
    }
    const rawMesForTitle = String(getCtx()?.chat?.[f.index]?.mes || '');
    const floorTitle = (f.fields?.title && f.fields.title !== '无' ? f.fields.title : '') || extractMessageTitle(rawMesForTitle);
    const scene = (f.fields?.scene && f.fields.scene !== '无') ? f.fields.scene : '';
    const weather = (f.fields?.weather && f.fields.weather !== '无') ? f.fields.weather : '';
    const { dateLine, clockText, daySpan } = splitSummaryTimeParts(time || f.fields?.time || '');
    const clockHtml = renderClockBadgeHtml(clockText, daySpan);
    const isAbsorbed = Boolean(isFolded || f.absorbedTier);
    const statusTags = `<span class="cn-jn-floor">${f.index}楼</span>${isAbsorbed ? `<span class="cn-status-pill absorbed">已收纳</span>` : ''}${f.isHidden ? `<span class="cn-status-pill hidden-fl">已隐藏</span>` : ''}`;
    const metaRow3 = (scene || weather)
        ? `<div class="cn-fm-ed-row cn-fm-ed-meta3"><span class="cn-fm-ed-scene">${esc(scene)}</span>${weather ? `<span class="cn-fm-ed-weather">${esc(weather)}</span>` : ''}</div>`
        : '';
    return `<details class="cn-jn-row${isAbsorbed ? ' folded' : ''}${f.isHidden ? ' is-hidden' : ''}" data-cn-det="l1_${f.index}" ${openDetailsSet.has(`l1_${f.index}`) ? 'open' : ''}>
      <summary class="cn-jn-l1-sum">
        ${floorTitle
            ? `<div class="cn-fm-ed-row cn-jn-l1-r1">
                <span class="cn-fm-ed-hero"><span class="cn-tier-pill l1 cn-hero-ser">${esc(serial)}</span><span class="cn-fm-ed-title">${esc(floorTitle)}</span></span>
                <span class="cn-jn-l1-badges">${statusTags}</span>
              </div>
              ${(dateLine || clockHtml) ? `<div class="cn-fm-ed-row cn-fm-ed-date2"><span class="cn-fm-ed-date-txt">${esc(dateLine)}</span>${clockHtml}</div>` : ''}
              ${metaRow3}`
            : `<div class="cn-fm-ed-row cn-jn-l1-r1">
                <span class="cn-fm-ed-top-l"><span class="cn-tier-pill l1 cn-hero-ser">${esc(serial)}</span><span class="cn-fm-ed-time">${esc(dateLine || `第 ${f.index} 楼`)}</span></span>
                <span class="cn-jn-l1-badges">${clockHtml}${statusTags}</span>
              </div>
              ${metaRow3}`}
      </summary>
      <div class="cn-jn-expand">
        ${f.fields ? renderJournalSummaryBody(f.fields) : `<div class="cn-muted">暂无摘要。</div>`}
      </div>
    </details>`;
}

// Unified 2-line header for L2 / L3 / L4 / L5 matching L1's exact aesthetic!
function renderTierEntry(level, item, { childItems = [], childLabel = '', renderChild = null, isFolded = false }) {
    const labelMap = { L2: 'L2', L3: 'L3', L4: 'L4', L5: 'L5' };
    const tagRe = new RegExp(`</?chronos_${level}\\s*>`, 'gi');
    const fields = parseStructuredBlock(String(item.content || '').replace(tagRe, ''));
    const tok = estimateTokens(item.content);
    const pillText = `${labelMap[level]} · ${item.range || ''}`.replace(/\s*·\s*$/, '');
    const childCount = childItems.length;
    const isDisabled = Boolean(item.disabled);

    const bodyKey = `body_${item.id}`;
    const childKey = `child_${item.id}`;
    const bodyOpen = openDetailsSet.has(bodyKey);
    const childOpen = openDetailsSet.has(childKey);

    const nestSize = 10;
    const totalNestPages = Math.max(1, Math.ceil(childCount / nestSize));
    let curNestPage = Number(nestedPageMap[item.id] || 1);
    if (curNestPage > totalNestPages) curNestPage = totalNestPages;
    if (curNestPage < 1) curNestPage = 1;
    const slice = childItems.slice((curNestPage - 1) * nestSize, curNestPage * nestSize);
    const childrenHtml = slice.length && renderChild ? slice.map(renderChild).join('') : '';
    const nestPager = totalNestPages > 1
        ? `<div class="cn-pager" style="margin-bottom:4px;">
            <span class="cn-muted">${curNestPage}/${totalNestPages}</span>
            <div class="cn-pager-right">
              <button type="button" class="cn-btn cn-btn-xs" data-cn-act="nest-prev:${item.id}" ${curNestPage <= 1 ? 'disabled' : ''}>上一页</button>
              <button type="button" class="cn-btn cn-btn-xs" data-cn-act="nest-next:${item.id}" ${curNestPage >= totalNestPages ? 'disabled' : ''}>下一页</button>
            </div>
          </div>`
        : '';

    const statusBadge = isFolded
        ? `<span class="cn-status-pill folded">已收纳</span>`
        : `<button type="button" class="cn-status-pill ${isDisabled ? 'folded' : 'live'} cn-status-btn" data-cn-act="toggle-dis:${level}:${item.id}">${isDisabled ? '已停用' : '注入中'}</button>`;

    return `<div class="cn-jn-row cn-tier-row ${isFolded || isDisabled ? 'folded' : ''}">
      <details data-cn-det="${bodyKey}" ${bodyOpen ? 'open' : ''}>
        <summary>
          <div class="cn-jn-line1">
            <span class="cn-tier-pill ${level.toLowerCase()}">${esc(pillText)}</span>
            ${item.time ? `<span class="cn-jn-time-main">${esc(cleanDisplayTime(item.time))}</span>` : ''}
            <span class="cn-jn-floor">${tok} tok</span>
            ${statusBadge}
          </div>
          ${(fields.plot || fields.scene) ? `<div class="cn-jn-preview">${esc(String(fields.plot || fields.scene).replace(/\s+/g, ' ').trim())}</div>` : ''}
        </summary>
        <div class="cn-jn-expand">${renderJournalSummaryBody(fields, item.content)}</div>
      </details>
      <div class="cn-tier-foot">
        <button type="button" class="cn-del-link cn-acc-txt" data-cn-act="toggle-child:${item.id}">${childOpen ? '▾' : '▸'} 包含 ${childCount} 条${childLabel}</button>
        <div class="cn-entry-r3-r">
          ${childCount === 0 ? `<button type="button" class="cn-del-link cn-acc-txt" data-cn-act="relink-layer:${level}:${item.id}">关联</button>` : ''}
          <button type="button" class="cn-del-link" data-cn-act="edit-layer:${level}:${item.id}">编辑</button>
          <button type="button" class="cn-del-link" data-cn-act="del-layer:${level}:${item.id}">删除</button>
        </div>
      </div>
      ${childOpen ? `<div class="cn-jn-children">${nestPager}${childrenHtml || '<div class="cn-muted">无下级记录</div>'}</div>` : ''}
    </div>`;
}

function renderManualSummarizeSheet(info, hier, s) {
    const unmergedL1 = info.floors.filter(f => f.role === 'assistant' && f.hasSummary && !f.absorbedTier);
    const tierMeta = {
        L2: { src: 'L1', srcName: 'L1 摘要', count: unmergedL1.length, def: s.l2Threshold || 10 },
        L3: { src: 'L2', srcName: 'L2 小结', count: hier.activeL2.length, def: s.l3Threshold || 4 },
        L4: { src: 'L3', srcName: 'L3 章节', count: hier.activeL3.length, def: s.l4Threshold || 3 },
        L5: { src: 'L4', srcName: 'L4 分卷', count: hier.activeL4.length, def: s.l5Threshold || 3 },
    };
    const cur = tierMeta[manualTier] || tierMeta.L2;

    return `<section class="cn-card cn-sheet-panel">
      <div class="cn-sec-hd">
        <span style="display:inline-flex;align-items:center;gap:7px;">手动总结 <span class="cn-pill-soft">待归纳 ${cur.src} · ${cur.count} 条</span></span>
        <button type="button" class="cn-del-link" data-cn-act="desk-panel:close">收起</button>
      </div>
      <div class="cn-seg" style="width:100%;">
        ${['L2', 'L3', 'L4', 'L5'].map(t => `<button type="button" style="flex:1;" class="${manualTier === t ? 'on' : ''}" data-cn-act="manual-tier:${t}">生成 ${t}</button>`).join('')}
      </div>
      <div class="cn-opt-list">
        <label class="cn-opt-card${manualScope === 'since_last' ? ' on' : ''}">
          <input type="radio" name="cn-m-scope" value="since_last" ${manualScope === 'since_last' ? 'checked' : ''} data-cn-scope="since_last">
          <span>归纳全部未归纳 ${cur.srcName}（共 ${cur.count} 条）</span>
        </label>
        <label class="cn-opt-card${manualScope === 'count' ? ' on' : ''}">
          <input type="radio" name="cn-m-scope" value="count" ${manualScope === 'count' ? 'checked' : ''} data-cn-scope="count">
          <span>最旧的</span>
          <input type="number" class="cn-mini-num cn-manual-count" min="1" max="100" value="${Math.min(Math.max(1, cur.count), cur.def)}">
          <span>条未归纳 ${cur.src}</span>
        </label>
        <label class="cn-opt-card${manualScope === 'range' ? ' on' : ''}">
          <input type="radio" name="cn-m-scope" value="range" ${manualScope === 'range' ? 'checked' : ''} data-cn-scope="range">
          <span>指定楼层：第</span>
          <input type="number" class="cn-mini-num cn-range-start" min="1" value="1">
          <span>至</span>
          <input type="number" class="cn-mini-num cn-range-end" min="1" value="${Math.max(1, info.totalFloors - 1)}">
          <span>楼</span>
        </label>
        ${manualTier === 'L2' && manualScope === 'range' ? `<label class="cn-chk cn-opt-sub"><input type="checkbox" class="cn-manual-body"> 直接从正文生成（跳过缺失摘要）</label>` : ''}
      </div>
      <div class="cn-actions cn-actions-even">
        <button type="button" class="cn-btn primary cn-btn-xs" style="flex:1;" data-cn-act="manual-exec">开始生成 ${manualTier}</button>
        <button type="button" class="cn-btn cn-btn-xs" data-cn-act="desk-panel:close">取消</button>
      </div>
    </section>`;
}

function renderVisibilitySheet(info, s) {
    return `<section class="cn-card cn-sheet-panel">
      <div class="cn-sec-hd">
        <span>楼层隐藏与显示</span>
        <button type="button" class="cn-del-link" data-cn-act="desk-panel:close">收起</button>
      </div>
      <div class="cn-muted">当前共 ${info.aiCount} 楼，已隐藏 ${info.hiddenCount} 条消息。</div>
      <div class="cn-inline-form">
        <span class="cn-muted">隐藏已总结旧楼，保留最新</span>
        <input type="number" class="cn-mini-num cn-vis-keep" min="0" max="50" value="${s.hideKeepRecentFloors ?? 4}">
        <span class="cn-muted">楼</span>
        <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="vis-hide-keep">隐藏</button>
      </div>
      <div class="cn-inline-form">
        <span class="cn-muted">显示（恢复）最近隐藏的</span>
        <input type="number" class="cn-mini-num cn-vis-show" min="1" max="100" value="4">
        <span class="cn-muted">楼</span>
        <button type="button" class="cn-btn cn-btn-xs" data-cn-act="vis-show-recent">恢复</button>
        <button type="button" class="cn-btn cn-btn-xs" data-cn-act="unhide-all">全部显示</button>
      </div>
    </section>`;
}


function renderImportCarryOverSheet(s, d, info, hier) {
    const saved = Array.isArray(s.savedCarryOvers) ? s.savedCarryOvers : [];
    const activeSnap = saved.find(x => x.id === coSelectedSnapId) || saved[0] || null;
    const activeIds = {
        l5: new Set((hier?.activeL5 || []).map(x => x.id)),
        l4: new Set((hier?.activeL4 || []).map(x => x.id)),
        l3: new Set((hier?.activeL3 || []).map(x => x.id)),
        l2: new Set((hier?.activeL2 || []).map(x => x.id)),
    };
    const unmergedL1Count = (info?.floors || []).filter(f => f.role === 'assistant' && f.hasSummary && !f.absorbedTier).length;

    const renderTierCheckboxes = (lvl, items, defaultSet) => {
        if (!items?.length) return '';
        return `<div class="cn-co-grp">
          <div class="cn-co-grp-hd">${lvl.toUpperCase()}（${items.length} 条）</div>
          ${items.map(it => `
            <label class="cn-chk cn-co-item">
              <input type="checkbox" class="cn-co-exp-chk" data-lvl="${lvl}" value="${esc(it.id)}" ${defaultSet.has(it.id) ? 'checked' : ''}>
              <span><b>${esc(it.title || it.id)}</b>${it.range ? ` <small class="cn-muted">${esc(it.range)}</small>` : ''}</span>
            </label>`).join('')}
        </div>`;
    };

    const exportBuilderHtml = coPanelMode === 'export' ? `
      <div class="cn-co-box">
        <div class="cn-sec-hd"><span>自定义打包当前记忆</span><button type="button" class="cn-del-link" data-cn-act="co-mode:">取消</button></div>
        <input type="text" class="cn-co-name" placeholder="给继承包起个名字（留空默认角色+日期）">
        <div class="cn-co-scroll">
          ${renderTierCheckboxes('l5', d?.l5, activeIds.l5)}
          ${renderTierCheckboxes('l4', d?.l4, activeIds.l4)}
          ${renderTierCheckboxes('l3', d?.l3, activeIds.l3)}
          ${renderTierCheckboxes('l2', d?.l2, activeIds.l2)}
          ${!(d?.l5?.length || d?.l4?.length || d?.l3?.length || d?.l2?.length) ? '<div class="cn-muted">当前暂无 L2–L5 总结，可选择下方携带近期 L1 摘要。</div>' : ''}
        </div>
        ${unmergedL1Count ? `
          <label class="cn-chk">
            <span>额外携带最近</span>
            <input type="number" class="cn-mini-num cn-co-l1-n" min="0" max="${unmergedL1Count}" value="0">
            <span>条未收纳 L1（共 ${unmergedL1Count} 条）</span>
          </label>` : ''}
        <div class="cn-co-tl-opts">
          <div class="cn-co-grp-hd">时间线携带方式</div>
          <label class="cn-field">
            <select class="cn-co-tl-mode">
              <option value="custom" selected>自定义携带时间线内容</option>
              <option value="today">仅携带当前日期（「今天」坐标）</option>
              <option value="none">不携带时间线（新档重新计日）</option>
            </select>
          </label>
          <div class="cn-co-tl-sub">
            <label class="cn-chk"><input type="checkbox" class="cn-co-tl-ev" checked> 携带已发生大事，最近 <input type="number" class="cn-mini-num cn-co-tl-evn" min="0" max="100" value="0"> 条（0=全部）</label>
            <label class="cn-chk"><input type="checkbox" class="cn-co-tl-pl" checked> 携带未来约定</label>
            <label class="cn-chk"><input type="checkbox" class="cn-co-tl-notes" checked> 携带日历自定义事项</label>
          </div>
        </div>
        <div class="cn-actions cn-actions-even">
          <button type="button" class="cn-btn primary cn-btn-xs" style="flex:1;" data-cn-act="co-export-confirm">保存继承包</button>
          <button type="button" class="cn-btn cn-btn-xs" data-cn-act="co-mode:">取消</button>
        </div>
      </div>` : '';

    const importBuilderHtml = coPanelMode === 'import' && activeSnap ? `
      <div class="cn-co-box">
        <div class="cn-sec-hd"><span>选择载入内容 · ${esc(activeSnap.name)}</span><button type="button" class="cn-del-link" data-cn-act="co-mode:">取消</button></div>
        <div class="cn-co-scroll">
          ${['l5', 'l4', 'l3', 'l2'].map(lvl => {
              const arr = Array.isArray(activeSnap[lvl]) ? activeSnap[lvl] : [];
              if (!arr.length) return '';
              return `<div class="cn-co-grp">
                <div class="cn-co-grp-hd">${lvl.toUpperCase()}（${arr.length} 条）</div>
                ${arr.map(it => `
                  <label class="cn-chk cn-co-item">
                    <input type="checkbox" class="cn-co-imp-chk" value="${lvl}:${esc(it.id)}" checked>
                    <span><b>${esc(it.title || it.id)}</b>${it.range ? ` <small class="cn-muted">${esc(it.range)}</small>` : ''}</span>
                  </label>`).join('')}
              </div>`;
          }).join('')}
        </div>
        ${activeSnap.timelineManual?.text ? `<label class="cn-chk"><input type="checkbox" class="cn-co-imp-tl" checked> 载入继承包内时间线</label>` : '<div class="cn-muted">该继承包未包含时间线。</div>'}
        ${activeSnap.customNotes?.length ? `<label class="cn-chk"><input type="checkbox" class="cn-co-imp-notes" checked> 载入日历事项（${activeSnap.customNotes.length} 条）</label>` : ''}
        <label class="cn-chk"><input type="checkbox" class="cn-co-imp-clear"> 载入前先清空当前档位已有记忆与时间线</label>
        <div class="cn-actions cn-actions-even">
          <button type="button" class="cn-btn primary cn-btn-xs" style="flex:1;" data-cn-act="co-import-confirm">确认载入当前档位</button>
          <button type="button" class="cn-btn cn-btn-xs" data-cn-act="co-mode:">取消</button>
        </div>
      </div>` : '';

    return `<section class="cn-card cn-sheet-panel">
      <div class="cn-sec-hd">
        <span>手动录入记忆 · 跨档继承</span>
        <button type="button" class="cn-del-link" data-cn-act="desk-panel:close">收起</button>
      </div>
      <div class="cn-jn-sec">
        <div class="cn-jn-lbl">跨档继承（自选记忆与时间线）</div>
        <div class="cn-actions">
          <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="co-mode:export">+ 自定义打包当前记忆</button>
        </div>
        ${exportBuilderHtml}
        ${saved.length ? `
          <div class="cn-inline-form" style="margin-top:4px;">
            <select class="cn-preset-sel cn-co-sel" style="flex:1;">
              ${saved.map(x => `<option value="${esc(x.id)}" ${activeSnap?.id === x.id ? 'selected' : ''}>${esc(x.name)}（L5:${x.l5?.length||0} L4:${x.l4?.length||0} L3:${x.l3?.length||0} L2:${x.l2?.length||0}${x.timelineManual?.text ? ' · 含时间线' : ''}）</option>`).join('')}
            </select>
            <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="co-mode:import">自选载入</button>
            <button type="button" class="cn-btn danger cn-btn-xs" data-cn-act="co-del">删</button>
          </div>` : ''}
        ${importBuilderHtml}
      </div>
      <details class="cn-fold-lite" style="margin-top:4px;">
        <summary>手动粘贴外部总结（如 MOM 分卷）</summary>
        <div class="cn-field" style="margin-top:8px;">
          <div class="cn-grid2">
            <select class="cn-imp-level">
              <option value="L3" selected>存入 L3 章节</option>
              <option value="L4">存入 L4 分卷</option>
              <option value="L5">存入 L5 总纲</option>
              <option value="L2">存入 L2 小结</option>
            </select>
            <input type="text" class="cn-imp-title" placeholder="标题（如 第1次分卷）">
            <input type="text" class="cn-imp-range" placeholder="范围（如 No.001–185）">
            <input type="text" class="cn-imp-time" placeholder="时间段（选填）">
          </div>
          <textarea class="cn-prompt cn-imp-content" rows="5" placeholder="直接粘贴你之前用 MOM 分卷或其他插件生成的总结内容…"></textarea>
          <div class="cn-actions">
            <label class="cn-chk"><input type="checkbox" class="cn-imp-autolink" checked> 自动收纳对应范围的旧摘要</label>
            <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="imp-save">保存并注入</button>
          </div>
        </div>
      </details>
    </section>`;
}

function renderEditLayerSheet(d) {
    if (!editingLayer) return '';
    const key = editingLayer.level.toLowerCase();
    const item = (d[key] || []).find(x => x.id === editingLayer.id);
    if (!item) return '';
    return `<section class="cn-card cn-sheet-panel">
      <div class="cn-sec-hd">
        <span>编辑 ${editingLayer.level} 记忆</span>
        <button type="button" class="cn-del-link" data-cn-act="edit-cancel">取消</button>
      </div>
      <div class="cn-grid2">
        <input type="text" class="cn-ed-title" value="${esc(item.title)}" placeholder="标题">
        <input type="text" class="cn-ed-range" value="${esc(item.range)}" placeholder="范围">
      </div>
      <input type="text" class="cn-ed-time" value="${esc(item.time || '')}" placeholder="时间段">
      <textarea class="cn-prompt cn-ed-content" rows="9" spellcheck="false">${esc(stripDisplayXml(item.content))}</textarea>
      <div class="cn-actions">
        <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="edit-save">保存修改</button>
        <button type="button" class="cn-btn cn-btn-xs" data-cn-act="edit-cancel">取消</button>
      </div>
    </section>`;
}

function renderSummariesTab() {
    const s = getSettings();
    const d = getChatData();
    const info = inspectChatFloors();
    const hier = getActiveMemoryHierarchy(d);

    const floorByIdx = new Map(info.floors.map(f => [f.index, f]));
    const l2ById = new Map((d.l2 || []).map(x => [x.id, x]));
    const l3ById = new Map((d.l3 || []).map(x => [x.id, x]));
    const l4ById = new Map((d.l4 || []).map(x => [x.id, x]));

    const buildL2 = (x, folded) => {
        const ch = [...(x.floors || [])].reverse().map(idx => floorByIdx.get(idx)).filter(Boolean);
        return renderTierEntry('L2', x, { childItems: ch, childLabel: '摘要', renderChild: f => renderJournalL1Row(f, true), isFolded: folded });
    };
    const buildL3 = (x, folded) => {
        const ch = [...(x.sourceL2Ids || [])].reverse().map(id => l2ById.get(id)).filter(Boolean);
        return renderTierEntry('L3', x, { childItems: ch, childLabel: '小结', renderChild: c => buildL2(c, true), isFolded: folded });
    };
    const buildL4 = (x, folded) => {
        const ch = [...(x.sourceL3Ids || [])].reverse().map(id => l3ById.get(id)).filter(Boolean);
        return renderTierEntry('L4', x, { childItems: ch, childLabel: '章节', renderChild: c => buildL3(c, true), isFolded: folded });
    };
    const buildL5 = (x) => {
        const ch = [...(x.sourceL4Ids || [])].reverse().map(id => l4ById.get(id)).filter(Boolean);
        return renderTierEntry('L5', x, { childItems: ch, childLabel: '分卷', renderChild: c => buildL4(c, true), isFolded: false });
    };

    const aiFloors = info.floors.filter(f => f.role === 'assistant');
    const l1Active = aiFloors.filter(f => f.hasSummary && !f.absorbedTier).reverse();
    const l1Folded = aiFloors.filter(f => f.hasSummary && Boolean(f.absorbedTier)).reverse();
    const l1Missing = aiFloors.filter(f => !f.hasSummary && !f.absorbedTier).reverse();

    const l2Active = (d.l2 || []).filter(x => !x.mergedIntoL3).reverse();
    const l2Folded = (d.l2 || []).filter(x => Boolean(x.mergedIntoL3)).reverse();
    const l3Active = (d.l3 || []).filter(x => !x.mergedIntoL4).reverse();
    const l3Folded = (d.l3 || []).filter(x => Boolean(x.mergedIntoL4)).reverse();
    const l4Active = (d.l4 || []).filter(x => !x.mergedIntoL5).reverse();
    const l4Folded = (d.l4 || []).filter(x => Boolean(x.mergedIntoL5)).reverse();
    const l5Active = [...(d.l5 || [])].reverse();

    const showDrafts = memoryView === 'drafts';

    const bgBanner = bgTask ? `<section class="cn-card cn-bg-task ${bgTask.status}">
      <div class="cn-sec-hd">
        <span>${bgTask.status === 'running' ? '⏳ ' : (bgTask.status === 'error' ? '⚠ ' : '')}${esc(bgTask.label)}</span>
        <div class="cn-actions" style="gap:5px;">
          ${bgTask.status === 'running' ? `<button type="button" class="cn-btn danger cn-btn-xs" data-cn-act="bg-cancel">取消</button>` : ''}
          ${bgTask.status !== 'running' && bgTask.retryPayload ? `<button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="bg-retry">重试</button>` : ''}
          ${bgTask.status !== 'running' ? `<button type="button" class="cn-del-link" data-cn-act="bg-clear">清除</button>` : ''}
        </div>
      </div>
      ${bgTask.errorMsg ? `<div class="cn-muted">${esc(bgTask.errorMsg)}</div>` : ''}
    </section>` : '';


    const l1AllWithSum = aiFloors.filter(f => f.hasSummary).reverse();
    // Row 1: Symmetrical 6-column bar: 总览 + L1 → L5
    const tierBar = `
      <div class="cn-tier-grid6">
        <button type="button" class="${!showDrafts && tierFilter === 'overview' ? 'on' : ''}" data-cn-act="tier-f:overview"><span>总览</span><b>L1–5</b></button>
        <button type="button" class="${!showDrafts && tierFilter === 'L1' ? 'on' : ''}" data-cn-act="tier-f:L1"><span>L1</span><b>${l1AllWithSum.length}</b></button>
        <button type="button" class="${!showDrafts && tierFilter === 'L2' ? 'on' : ''}" data-cn-act="tier-f:L2"><span>L2</span><b>${(d.l2 || []).length}</b></button>
        <button type="button" class="${!showDrafts && tierFilter === 'L3' ? 'on' : ''}" data-cn-act="tier-f:L3"><span>L3</span><b>${(d.l3 || []).length}</b></button>
        <button type="button" class="${!showDrafts && tierFilter === 'L4' ? 'on' : ''}" data-cn-act="tier-f:L4"><span>L4</span><b>${(d.l4 || []).length}</b></button>
        <button type="button" class="${!showDrafts && tierFilter === 'L5' ? 'on' : ''}" data-cn-act="tier-f:L5"><span>L5</span><b>${(d.l5 || []).length}</b></button>
      </div>`;

    // Row 2: Symmetrical 4-button action bar
    const actionBar = `
      <div class="cn-act-grid4">
        <button type="button" class="cn-btn ${!showDrafts && deskPanel === 'manual' ? 'on' : ''} cn-btn-xs" data-cn-act="desk-panel:manual">手动总结</button>
        <button type="button" class="cn-btn ${!showDrafts && deskPanel === 'import' ? 'on' : ''} cn-btn-xs" data-cn-act="desk-panel:import">导入/继承</button>
        <button type="button" class="cn-btn ${!showDrafts && deskPanel === 'visibility' ? 'on' : ''} cn-btn-xs" data-cn-act="desk-panel:visibility">隐藏/显示</button>
        <button type="button" class="cn-btn ${showDrafts ? 'on' : ''} cn-btn-xs" data-cn-act="mem-view:${showDrafts ? 'desk' : 'drafts'}">草稿${d.drafts.length ? ` (${d.drafts.length})` : ''}</button>
      </div>
      ${bgBanner}
      ${deskPanel === 'manual' ? renderManualSummarizeSheet(info, hier, s) : ''}
      ${deskPanel === 'import' ? renderImportCarryOverSheet(s, d, info, hier) : ''}
      ${deskPanel === 'visibility' ? renderVisibilitySheet(info, s) : ''}
      ${editingLayer ? renderEditLayerSheet(d) : ''}`;

    if (showDrafts) {
        return `${tierBar}${actionBar}
          ${d.drafts.length ? `<div class="cn-sub-bar"><span class="cn-muted">共 ${d.drafts.length} 条草稿</span><button type="button" class="cn-btn danger cn-btn-xs" data-cn-act="clear-all-drafts">清空全部草稿</button></div>` : ''}
          <div class="cn-jn-list">
            ${d.drafts.length ? d.drafts.map(dr => `
              <div class="cn-card">
                <div class="cn-sec-hd">
                  <span><span class="cn-tier-pill ${dr.level.toLowerCase()}">${dr.level}</span> ${esc(dr.payload.title)}</span>
                  <span class="cn-muted">${esc(dr.payload.range)}</span>
                </div>
                <textarea class="cn-draft-ta" data-draft-id="${dr.id}" rows="9" spellcheck="false">${esc(dr.payload.content)}</textarea>
                <div class="cn-actions">
                  <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="approve-draft:${dr.id}">确认保存</button>
                  <button type="button" class="cn-btn danger cn-btn-xs" data-cn-act="discard-draft:${dr.id}">丢弃</button>
                </div>
              </div>`).join('') : '<div class="cn-muted">暂无待确认草稿。</div>'}
          </div>`;
    }

    if (tierFilter === 'overview') {
        const latestL1 = l1AllWithSum.slice(0, 3);
        const latestL2 = [...(d.l2 || [])].reverse()[0] || null;
        const latestL3 = [...(d.l3 || [])].reverse()[0] || null;
        const latestL4 = [...(d.l4 || [])].reverse()[0] || null;
        const latestL5 = [...(d.l5 || [])].reverse()[0] || null;
        return `${tierBar}${actionBar}
          <section class="cn-mem-sec">
            <div class="cn-sec-hd"><span>L1 摘要 · 最新</span><button type="button" class="cn-del-link cn-acc-txt" data-cn-act="tier-f:L1">全部 (${l1AllWithSum.length}) ›</button></div>
            <div class="cn-jn-rows">${latestL1.length ? latestL1.map(f => renderJournalL1Row(f, Boolean(f.absorbedTier))).join('') : '<div class="cn-muted">暂无摘要</div>'}</div>
          </section>
          ${latestL2 ? `<section class="cn-mem-sec"><div class="cn-sec-hd"><span>L2 小结 · 最新</span><button type="button" class="cn-del-link cn-acc-txt" data-cn-act="tier-f:L2">全部 (${d.l2.length})</button></div>${buildL2(latestL2, Boolean(latestL2.mergedIntoL3))}</section>` : ''}
          ${latestL3 ? `<section class="cn-mem-sec"><div class="cn-sec-hd"><span>L3 章节 · 最新</span><button type="button" class="cn-del-link cn-acc-txt" data-cn-act="tier-f:L3">全部 (${d.l3.length})</button></div>${buildL3(latestL3, Boolean(latestL3.mergedIntoL4))}</section>` : ''}
          ${latestL4 ? `<section class="cn-mem-sec"><div class="cn-sec-hd"><span>L4 分卷 · 最新</span><button type="button" class="cn-del-link cn-acc-txt" data-cn-act="tier-f:L4">全部 (${d.l4.length})</button></div>${buildL4(latestL4, Boolean(latestL4.mergedIntoL5))}</section>` : ''}
          ${latestL5 ? `<section class="cn-mem-sec"><div class="cn-sec-hd"><span>L5 总纲 · 最新</span><button type="button" class="cn-del-link cn-acc-txt" data-cn-act="tier-f:L5">全部 (${d.l5.length})</button></div>${buildL5(latestL5)}</section>` : ''}`;
    }

    // L1 View: Active / Folded (已收纳) / Missing (未摘) cleanly separated with pagination!
    if (tierFilter === 'L1') {
        const list = tierSubFilter === 'folded' ? l1Folded : (tierSubFilter === 'missing' ? l1Missing : l1Active);
        const pageSize = Math.max(5, Number(s.summaryPageSize ?? 10));
        const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
        if (unmergedL1Page > totalPages) unmergedL1Page = totalPages;
        if (unmergedL1Page < 1) unmergedL1Page = 1;
        const slice = list.slice((unmergedL1Page - 1) * pageSize, unmergedL1Page * pageSize);

        return `${tierBar}${actionBar}
          <div class="cn-sub-bar">
            <div class="cn-seg">
              <button type="button" class="${tierSubFilter === 'active' ? 'on' : ''}" data-cn-act="sub-f:active">当前 (${l1Active.length})</button>
              <button type="button" class="${tierSubFilter === 'folded' ? 'on' : ''}" data-cn-act="sub-f:folded">已收纳 (${l1Folded.length})</button>
              <button type="button" class="${tierSubFilter === 'missing' ? 'on' : ''}" data-cn-act="sub-f:missing">未摘 (${l1Missing.length})</button>
            </div>
            ${d.undoStack?.length ? `<button type="button" class="cn-del-link" data-cn-act="undo">撤销</button>` : ''}
          </div>
          ${tierSubFilter === 'missing' && l1Missing.length ? `
            <div class="cn-actions">
              <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="backfill-missing">一键补摘 (${l1Missing.length})</button>
              <label class="cn-chk"><input type="checkbox" class="cn-backfill-writeback"> 写回原文</label>
            </div>` : ''}
          <div class="cn-pager">
            <div class="cn-pager-left">
              <select class="cn-sel-xs" data-cn-bind="summaryPageSize">
                ${[5, 10, 20, 50].map(n => `<option value="${n}" ${pageSize === n ? 'selected' : ''}>${n}条/页</option>`).join('')}
              </select>
            </div>
            <div class="cn-pager-right">
              <button type="button" class="cn-btn cn-btn-xs" data-cn-act="l1-prev" ${unmergedL1Page <= 1 ? 'disabled' : ''}>上一页</button>
              <span class="cn-muted">${unmergedL1Page}/${totalPages}</span>
              <button type="button" class="cn-btn cn-btn-xs" data-cn-act="l1-next" ${unmergedL1Page >= totalPages ? 'disabled' : ''}>下一页</button>
            </div>
          </div>
          ${tierSubFilter === 'missing'
              ? `<div class="cn-miss-grid">${slice.length ? slice.map(f => `<button type="button" class="cn-miss-chip" data-cn-act="jump-floor:${f.index}"><b>#${f.index}</b><span>${f.isHidden ? '隐藏' : '可见'}</span></button>`).join('') : '<div class="cn-muted">暂无未摘楼层。</div>'}</div>`
              : `<div class="cn-jn-rows">${slice.length ? slice.map(f => renderJournalL1Row(f, tierSubFilter === 'folded')).join('') : '<div class="cn-muted" style="padding:12px 2px;">该分类暂无记录。</div>'}</div>`}`;
    }

    // L2 / L3 / L4 / L5 Views: each with its own 当前 / 已收纳 switch!
    const tierMap = {
        L2: { active: l2Active, folded: l2Folded, render: buildL2, name: 'L2 小结' },
        L3: { active: l3Active, folded: l3Folded, render: buildL3, name: 'L3 章节' },
        L4: { active: l4Active, folded: l4Folded, render: buildL4, name: 'L4 分卷' },
        L5: { active: l5Active, folded: [], render: x => buildL5(x), name: 'L5 总纲' },
    };
    const curT = tierMap[tierFilter] || tierMap.L2;
    const isFoldView = tierFilter !== 'L5' && tierSubFilter === 'folded';
    const items = isFoldView ? curT.folded : curT.active;

    return `${tierBar}${actionBar}
      <div class="cn-sub-bar">
        <div class="cn-seg">
          <button type="button" class="${!isFoldView ? 'on' : ''}" data-cn-act="sub-f:active">当前 (${curT.active.length})</button>
          ${tierFilter !== 'L5' ? `<button type="button" class="${isFoldView ? 'on' : ''}" data-cn-act="sub-f:folded">已收纳 (${curT.folded.length})</button>` : ''}
        </div>
        ${d.undoStack?.length ? `<button type="button" class="cn-del-link" data-cn-act="undo">撤销</button>` : ''}
      </div>
      <div class="cn-jn-list">
        ${items.length ? items.map(x => curT.render(x, isFoldView)).join('') : `<div class="cn-muted" style="padding:12px 2px;">暂无${isFoldView ? '已收纳的' : ''}${curT.name}。</div>`}
      </div>`;
}

// ═══════════════════════════════════════════════════════════════════════
// 4. Settings Tab
// ═══════════════════════════════════════════════════════════════════════
function renderSettingsTab() {
    const s = getSettings();
    const isCustomApi = s.apiMode === 'custom' || s.apiMode === 'secondary';
    const curUrl = s.customApiUrl || s.secondaryUrl || '';
    const curKey = s.customApiKey || s.secondaryKey || '';
    const curModel = s.customApiModel || s.secondaryModel || '';
    const presets = Array.isArray(s.apiPresets) ? s.apiPresets : [];
    const models = Array.isArray(s.fetchedModels) ? s.fetchedModels : [];
    const hideMode = s.hideMode || 'keep_recent';
    const apiBadge = isCustomApi ? (curModel ? `副接口 · ${curModel.slice(0, 18)}` : '独立副接口') : '跟随主接口';
    const vecBadge = s.vectorEnabled ? (s.vectorMode === 'openai' ? (s.embedModel ? `开启 · ${s.embedModel.split('/').pop()}` : '开启 · 远程') : '开启 · 本地') : '未开启';

    return `
      <section class="cn-card">
        <div class="cn-sec-hd"><span>常用开关与外观</span></div>
        <div class="cn-chk-grid2">
          <label class="cn-chk"><input type="checkbox" data-cn-bind="enabled" ${s.enabled ? 'checked' : ''}> 启用插件</label>
          <label class="cn-chk"><input type="checkbox" data-cn-bind="injectOutputRules" ${s.injectOutputRules ? 'checked' : ''}> 自动注入规则</label>
          <label class="cn-chk"><input type="checkbox" data-cn-bind="enableTimeline" ${s.enableTimeline ? 'checked' : ''}> 时间线</label>
          <label class="cn-chk"><input type="checkbox" data-cn-bind="enableTimelineBranches" ${s.enableTimelineBranches ? 'checked' : ''}> 世界分岔</label>
          <label class="cn-chk"><input type="checkbox" data-cn-bind="enableSeeds" ${s.enableSeeds !== false ? 'checked' : ''}> 注入伏笔</label>
          <label class="cn-chk"><input type="checkbox" data-cn-bind="enableSecrets" ${s.enableSecrets !== false ? 'checked' : ''}> 注入秘密</label>
          <label class="cn-chk" style="grid-column:1/-1;"><input type="checkbox" data-cn-bind="showTopBarButton" ${s.showTopBarButton ? 'checked' : ''}> 顶栏快捷入口</label>
        </div>
        <label class="cn-field"><span>字体方案</span>
          <select data-cn-bind="fontMode">
            <option value="theme" ${(s.fontMode || 'theme') === 'theme' ? 'selected' : ''}>跟随酒馆字体</option>
            <option value="apple" ${s.fontMode === 'apple' ? 'selected' : ''}>苹果原生字体</option>
          </select>
        </label>
      </section>

      <section class="cn-card">
        <div class="cn-sec-hd"><span>上下文发送控制</span><span class="cn-muted">按 AI 楼计数</span></div>
        <div class="cn-grid2">
          <label class="cn-field"><span>最新发整楼</span><input type="number" min="0" max="50" data-cn-bind="trimToSummaryDepth" value="${s.trimToSummaryDepth ?? 4}"></label>
          <label class="cn-field"><span>再往前仅摘要</span><input type="number" min="0" max="100" data-cn-bind="extraSummaryFloors" value="${s.extraSummaryFloors ?? 0}"></label>
        </div>
        <div class="cn-muted">${Number(s.extraSummaryFloors || 0) > 0
            ? `最新 ${s.trimToSummaryDepth ?? 4} 层发正文+摘要 → 再往前 ${s.extraSummaryFloors} 层仅发摘要 → 更早跳过`
            : `最新 ${s.trimToSummaryDepth ?? 4} 层发正文+摘要 → 往前未进 L2 全部仅发摘要（填 0=自动）`}</div>
        <div class="cn-chk-grid2" style="padding-top:2px;">
          <label class="cn-chk"><input type="checkbox" data-cn-bind="skipSummarizedFloors" ${s.skipSummarizedFloors ? 'checked' : ''}> 跳过已总结 AI 楼</label>
          <label class="cn-chk"><input type="checkbox" data-cn-bind="autoHideSummarized" ${s.autoHideSummarized ? 'checked' : ''}> 总结后自动隐藏</label>
        </div>
        ${s.autoHideSummarized ? `
          <div class="cn-grid2">
            <label class="cn-field"><span>隐藏方式</span>
              <select data-cn-bind="hideMode">
                <option value="keep_recent" ${hideMode === 'keep_recent' ? 'selected' : ''}>保留最新 N 层</option>
                <option value="hide_exact" ${hideMode === 'hide_exact' ? 'selected' : ''}>每次隐藏 N 层</option>
              </select>
            </label>
            ${hideMode === 'keep_recent'
                ? `<label class="cn-field"><span>保留最新可见</span><input type="number" min="0" max="30" data-cn-bind="hideKeepRecentFloors" value="${s.hideKeepRecentFloors ?? 4}"></label>`
                : `<label class="cn-field"><span>每次隐藏层数</span><input type="number" min="1" max="50" data-cn-bind="hideExactCount" value="${s.hideExactCount ?? 10}"></label>`}
          </div>` : ''}
      </section>

      <section class="cn-card">
        <div class="cn-sec-hd"><span>分层自动总结</span></div>
        <div class="cn-chk-grid2">
          <label class="cn-chk"><input type="checkbox" data-cn-bind="autoSummarize" ${s.autoSummarize ? 'checked' : ''}> 满阈值自动总结</label>
          <label class="cn-chk"><input type="checkbox" data-cn-bind="confirmBeforeSave" ${s.confirmBeforeSave ? 'checked' : ''}> 先入草稿确认</label>
        </div>
        <div class="cn-grid2">
          <label class="cn-field"><span>L2 小结阈值</span><input type="number" min="2" max="50" data-cn-bind="l2Threshold" value="${s.l2Threshold}"></label>
          <label class="cn-field"><span>L3 章节阈值</span><input type="number" min="2" max="20" data-cn-bind="l3Threshold" value="${s.l3Threshold}"></label>
          <label class="cn-field"><span>L4 分卷阈值</span><input type="number" min="2" max="20" data-cn-bind="l4Threshold" value="${s.l4Threshold ?? 3}"></label>
          <label class="cn-field"><span>L5 总纲阈值</span><input type="number" min="2" max="20" data-cn-bind="l5Threshold" value="${s.l5Threshold ?? 3}"></label>
          <label class="cn-field" style="grid-column:1/-1;"><span>自动总结跳过最新 AI 楼</span><input type="number" min="0" max="20" data-cn-bind="l2SkipNewest" value="${s.l2SkipNewest}"></label>
        </div>
      </section>

      <details class="cn-card cn-fold-card" data-cn-det="set_api" ${openDetailsSet.has('set_api') ? 'open' : ''}>
        <summary class="cn-fold-hd"><span>副接口与预设</span><span class="cn-pill-soft">${esc(apiBadge)}</span></summary>
        <div class="cn-fold-body">
          <div class="cn-inline-form">
            <select class="cn-preset-sel" style="flex:1;">
              <option value="">选择已保存预设…</option>
              ${presets.map(p => `<option value="${esc(p.id)}" ${s.activeApiPresetId === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
            </select>
            <button type="button" class="cn-btn cn-btn-xs" data-cn-act="api-preset-load">加载</button>
            <button type="button" class="cn-btn cn-btn-xs danger" data-cn-act="api-preset-del">删</button>
          </div>
          <label class="cn-field"><span>接口来源</span>
            <select data-cn-bind="apiMode">
              <option value="main" ${!isCustomApi ? 'selected' : ''}>跟随酒馆主接口</option>
              <option value="custom" ${isCustomApi ? 'selected' : ''}>独立副接口</option>
            </select>
          </label>
          ${isCustomApi ? `
            <label class="cn-field"><span>接口地址</span><input type="text" data-cn-bind="customApiUrl" value="${esc(curUrl)}" placeholder="https://api.openai.com/v1"></label>
            <label class="cn-field"><span>密钥</span><input type="password" data-cn-bind="customApiKey" value="${esc(curKey)}" placeholder="sk-..."></label>
            <div class="cn-field">
              <span>模型名称</span>
              <div class="cn-inline-form">
                <input type="text" style="flex:1;" data-cn-bind="customApiModel" value="${esc(curModel)}" placeholder="手动输入或点击拉取">
                <button type="button" class="cn-btn cn-btn-xs" data-cn-act="fetch-models">拉取模型</button>
              </div>
            </div>
            ${models.length ? `
              <label class="cn-field"><span>已拉取模型（${models.length} 个）</span>
                <select data-cn-bind="customApiModel">
                  <option value="">点击选用模型…</option>
                  ${models.map(m => `<option value="${esc(m)}" ${curModel === m ? 'selected' : ''}>${esc(m)}</option>`).join('')}
                </select>
              </label>` : ''}
            <div class="cn-chk-grid2">
              <label class="cn-chk"><input type="checkbox" data-cn-bind="apiStream" ${s.apiStream !== false ? 'checked' : ''}> 流式传输</label>
              <label class="cn-chk"><input type="checkbox" data-cn-bind="apiAntiTruncate" ${s.apiAntiTruncate !== false ? 'checked' : ''}> 抗截断续写</label>
              <label class="cn-chk"><input type="checkbox" data-cn-bind="apiSafeFrame" ${s.apiSafeFrame !== false ? 'checked' : ''}> 客观归档防误审</label>
              <label class="cn-chk"><input type="checkbox" data-cn-bind="apiAutoRetry" ${s.apiAutoRetry !== false ? 'checked' : ''}> 失败自动重试</label>
            </div>
            <div class="cn-grid2">
              <label class="cn-field"><span>思考强度（Gemini）</span>
                <select data-cn-bind="thinkingEffort">
                  <option value="auto" ${(s.thinkingEffort || 'auto') === 'auto' ? 'selected' : ''}>跟随模型默认</option>
                  <option value="none" ${s.thinkingEffort === 'none' || s.disableThinking ? 'selected' : ''}>关闭思考</option>
                  <option value="low" ${s.thinkingEffort === 'low' ? 'selected' : ''}>低思考</option>
                  <option value="medium" ${s.thinkingEffort === 'medium' ? 'selected' : ''}>中思考</option>
                </select>
              </label>
              <label class="cn-field"><span>最大输出上限（0=不限）</span><input type="number" min="0" max="65536" step="1024" data-cn-bind="customMaxTokens" value="${s.customMaxTokens ?? 16384}"></label>
              <label class="cn-field"><span>温度</span><input type="number" min="0" max="1.5" step="0.1" data-cn-bind="customTemp" value="${s.customTemp ?? 0.3}"></label>
            </div>
          ` : ''}
          <div class="cn-actions">
            <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="api-preset-save">存为预设</button>
            <button type="button" class="cn-btn cn-btn-xs" data-cn-act="test-api">测试连接</button>
          </div>
        </div>
      </details>

      <details class="cn-card cn-fold-card" data-cn-det="set_vec" ${openDetailsSet.has('set_vec') ? 'open' : ''}>
        <summary class="cn-fold-hd"><span>向量召回设置</span><span class="cn-pill-soft">${esc(vecBadge)}</span></summary>
        <div class="cn-fold-body">
          <div class="cn-chk-grid2">
            <label class="cn-chk"><input type="checkbox" data-cn-bind="vectorEnabled" ${s.vectorEnabled ? 'checked' : ''}> 启用向量召回</label>
            <label class="cn-chk"><input type="checkbox" data-cn-bind="vectorAutoIndex" ${s.vectorAutoIndex ? 'checked' : ''}> 自动更新索引</label>
          </div>
          <label class="cn-field"><span>Embedding 方式</span>
            <select data-cn-bind="vectorMode">
              <option value="lexical" ${s.vectorMode === 'lexical' ? 'selected' : ''}>本地语义</option>
              <option value="openai" ${s.vectorMode === 'openai' ? 'selected' : ''}>硅基流动 / 远程接口</option>
            </select>
          </label>
          ${s.vectorMode === 'openai' ? `
            <label class="cn-field"><span>Embedding 地址</span><input type="text" data-cn-bind="embedApiUrl" value="${esc(s.embedApiUrl || 'https://api.siliconflow.cn/v1')}"></label>
            <label class="cn-field"><span>Embedding 密钥</span><input type="password" data-cn-bind="embedApiKey" value="${esc(s.embedApiKey || '')}" placeholder="sk-..."></label>
            <label class="cn-field"><span>Embedding 模型</span><input type="text" data-cn-bind="embedModel" value="${esc(s.embedModel || 'BAAI/bge-m3')}"></label>
          ` : ''}
          <label class="cn-chk"><input type="checkbox" data-cn-bind="rerankEnabled" ${s.rerankEnabled ? 'checked' : ''}> 启用 Rerank 重排</label>
          ${s.rerankEnabled ? `
            <label class="cn-field"><span>Rerank 地址</span><input type="text" data-cn-bind="rerankApiUrl" value="${esc(s.rerankApiUrl || 'https://api.siliconflow.cn/v1')}"></label>
            <label class="cn-field"><span>Rerank 密钥</span><input type="password" data-cn-bind="rerankApiKey" value="${esc(s.rerankApiKey || '')}" placeholder="留空复用 Embedding 密钥"></label>
            <label class="cn-field"><span>Rerank 模型</span><input type="text" data-cn-bind="rerankModel" value="${esc(s.rerankModel || 'BAAI/bge-reranker-v2-m3')}"></label>
          ` : ''}
          <div class="cn-grid2">
            <label class="cn-field"><span>Query 范围</span>
              <select data-cn-bind="vectorQueryMode">
                <option value="recent_2" ${(s.vectorQueryMode || 'recent_2') === 'recent_2' ? 'selected' : ''}>最近两轮</option>
                <option value="recent_1" ${s.vectorQueryMode === 'recent_1' ? 'selected' : ''}>仅最新一轮</option>
                <option value="user_only" ${s.vectorQueryMode === 'user_only' ? 'selected' : ''}>仅用户发言</option>
              </select>
            </label>
            <label class="cn-field"><span>召回摘要条数</span><input type="number" min="0" max="12" data-cn-bind="recallTopSummaries" value="${s.recallTopSummaries ?? 4}"></label>
            <label class="cn-field"><span>召回正文条数</span><input type="number" min="0" max="8" data-cn-bind="recallTopBodies" value="${s.recallTopBodies ?? 2}"></label>
            <label class="cn-field"><span>摘要召回阈值</span><input type="number" step="0.05" min="0.05" max="0.95" data-cn-bind="vectorThreshold" value="${s.vectorThreshold ?? 0.38}"></label>
            <label class="cn-field"><span>正文召回阈值</span><input type="number" step="0.05" min="0.05" max="0.95" data-cn-bind="bodyThreshold" value="${s.bodyThreshold ?? 0.56}"></label>
            ${s.rerankEnabled ? `<label class="cn-field"><span>重排保留条数</span><input type="number" min="1" max="10" data-cn-bind="rerankTopN" value="${s.rerankTopN ?? 4}"></label>` : ''}
          </div>
          <div class="cn-actions">
            <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="vec-preset-bge">一键套用硅基 BGE</button>
            <button type="button" class="cn-btn cn-btn-xs" data-cn-act="vec-rebuild">重建索引</button>
            <button type="button" class="cn-btn cn-btn-xs danger" data-cn-act="vec-clear">清空索引</button>
          </div>
          <div class="cn-actions">
            <input type="text" class="cn-vec-test-q" placeholder="测试召回词…">
            <button type="button" class="cn-btn cn-btn-xs" data-cn-act="vec-test">测试</button>
          </div>
        </div>
      </details>

      <details class="cn-card cn-fold-card" data-cn-det="set_adv" ${openDetailsSet.has('set_adv') ? 'open' : ''}>
        <summary class="cn-fold-hd"><span>预算上限与各层提示词</span><span class="cn-pill-soft">进阶</span></summary>
        <div class="cn-fold-body">
          <div class="cn-grid2">
            <label class="cn-field"><span>时间线注入事件数</span><input type="number" min="0" max="100" data-cn-bind="timelineInjectEvents" value="${s.timelineInjectEvents ?? 15}"></label>
            <label class="cn-field"><span>时间线注入约定数</span><input type="number" min="0" max="50" data-cn-bind="timelineInjectPlans" value="${s.timelineInjectPlans ?? 6}"></label>
            <label class="cn-field" style="grid-column:1/-1;"><span>记忆注入上限</span><input type="number" min="1000" max="40000" step="500" data-cn-bind="maxMemoryTokens" value="${s.maxMemoryTokens ?? 6000}"></label>
          </div>
          <label class="cn-field"><span>L2 小结提示词</span><textarea class="cn-prompt" rows="4" data-cn-prompt="l2Prompt">${esc(s.prompts.l2Prompt)}</textarea></label>
          <label class="cn-field"><span>L3 章节提示词</span><textarea class="cn-prompt" rows="4" data-cn-prompt="l3Prompt">${esc(s.prompts.l3Prompt)}</textarea></label>
          <label class="cn-field"><span>L4 分卷提示词</span><textarea class="cn-prompt" rows="4" data-cn-prompt="l4Prompt">${esc(s.prompts.l4Prompt || DEFAULT_PROMPTS.l4Prompt)}</textarea></label>
          <label class="cn-field"><span>L5 总纲提示词</span><textarea class="cn-prompt" rows="4" data-cn-prompt="l5Prompt">${esc(s.prompts.l5Prompt || DEFAULT_PROMPTS.l5Prompt)}</textarea></label>
          <label class="cn-field"><span>单楼补摘提示词</span><textarea class="cn-prompt" rows="4" data-cn-prompt="backfillPrompt">${esc(s.prompts.backfillPrompt)}</textarea></label>
          <div class="cn-actions">
            <button type="button" class="cn-btn cn-btn-xs" data-cn-act="reset-prompts">恢复默认提示词</button>
          </div>
        </div>
      </details>
    `;
}

let _lastRenderedTab = '';
function renderDrawer({ resetScroll = false } = {}) {
    let drawer = document.getElementById('cn-drawer');
    if (!drawer) {
        drawer = document.createElement('aside');
        drawer.id = 'cn-drawer';
        drawer.className = 'cn-drawer';
        drawer.hidden = true;
        document.body.appendChild(drawer);
    }
    if (drawer.hidden) return;
    const prevScroll = (!resetScroll && _lastRenderedTab === activeTab)
        ? (drawer.querySelector('.cn-drawer-body')?.scrollTop || 0)
        : 0;
    _lastRenderedTab = activeTab;
    drawer.classList.toggle('cn-font-apple', getSettings().fontMode === 'apple');

    let body = '';
    try {
        body = activeTab === 'overview' ? renderOverviewTab()
            : activeTab === 'summaries' ? renderSummariesTab()
            : renderSettingsTab();
    } catch (err) {
        console.error('[古法总结] renderDrawer error:', err);
        body = `<div class="cn-warn">面板加载异常：${esc(err?.message || String(err))}</div>`;
    }

    drawer.innerHTML = `
      <div class="cn-drawer-hd">
        <div class="cn-drawer-title">
          <span class="cn-brand">古法总结</span>
          <span class="cn-brand-sub">v${VERSION}</span>
        </div>
        <button type="button" class="cn-btn cn-btn-xs" data-cn-act="close-drawer">✕</button>
      </div>
      <nav class="cn-tabs">
        <button type="button" class="${activeTab === 'overview' ? 'on' : ''}" data-cn-act="tab:overview">总览</button>
        <button type="button" class="${activeTab === 'summaries' ? 'on' : ''}" data-cn-act="tab:summaries">记忆</button>
        <button type="button" class="${activeTab === 'settings' ? 'on' : ''}" data-cn-act="tab:settings">设置</button>
      </nav>
      ${busyStatus ? `<div class="cn-busy" style="margin:10px 14px 0;">⏳ ${esc(busyStatus)}</div>` : ''}
      <div class="cn-drawer-body">${body}</div>
    `;
    const bodyEl = drawer.querySelector('.cn-drawer-body');
    if (bodyEl && prevScroll > 0) bodyEl.scrollTop = prevScroll;
}

function openDrawer(tab, { scrollToId = '' } = {}) {
    if (tab) activeTab = tab === 'timeline' ? 'overview' : tab;
    let drawer = document.getElementById('cn-drawer');
    if (!drawer) {
        drawer = document.createElement('aside');
        drawer.id = 'cn-drawer';
        drawer.className = 'cn-drawer';
        document.body.appendChild(drawer);
    }
    drawer.hidden = false;
    drawer.classList.add('open');
    renderDrawer({ resetScroll: !scrollToId });
    if (scrollToId) {
        setTimeout(() => {
            document.getElementById(scrollToId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
    }
    syncExtensionPrompts().then(() => renderDrawer()).catch(() => {});
}

function toggleDrawer() {
    const drawer = document.getElementById('cn-drawer');
    if (!drawer || drawer.hidden) openDrawer();
    else {
        drawer.hidden = true;
        drawer.classList.remove('open');
        // 关闭抽屉后默认回到总览并折叠所有抽屉内可折叠项
        activeTab = 'overview';
        memoryView = 'overview';
        activeInjKey = '';
        activeVecSub = 'body';
        calAddingNote = false;
        editingLayer = null;
        deskPanel = '';
        for (const k of Array.from(openDetailsSet)) {
            if (!/^(fm_|memo_)/.test(k)) openDetailsSet.delete(k);
        }
        drawer.querySelectorAll('details[open]').forEach(el => { el.open = false; });
        const bodyEl = drawer.querySelector('.cn-drawer-body');
        if (bodyEl) bodyEl.scrollTop = 0;
    }
}

// ═══════════════════════════════════════════════════════════════════════
// 5. Global Delegated Events
// ═══════════════════════════════════════════════════════════════════════

async function runBackgroundSummarize(payload) {
    if (bgAbortCtrl) { try { bgAbortCtrl.abort(); } catch (_) {} }
    bgAbortCtrl = new AbortController();
    const signal = bgAbortCtrl.signal;
    const { tier, indices, ids, fromBody, label } = payload;
    bgTask = { label, status: 'running', errorMsg: '', retryPayload: payload };
    deskPanel = '';
    renderDrawer();
    try {
        let res;
        if (tier === 'L2') res = await generateLayer2({ floorIndices: indices, directFromBody: fromBody, signal });
        else if (tier === 'L3') res = await generateLayer3({ l2Ids: ids, signal });
        else if (tier === 'L4') res = await generateLayer4({ l3Ids: ids, signal });
        else if (tier === 'L5') res = await generateLayer5({ l4Ids: ids, signal });
        bgTask = null;
        bgAbortCtrl = null;
        if (!res.saved) memoryView = 'drafts';
        renderDrawer();
        toast(res.saved ? `${tier} 已保存` : `${tier} 草稿已生成`, 'success');
    } catch (err) {
        const aborted = signal.aborted || err?.name === 'AbortError';
        bgTask = {
            label: aborted ? `已取消：${label}` : `失败：${label}`,
            status: aborted ? 'aborted' : 'error',
            errorMsg: aborted ? '' : (err?.message || String(err)),
            retryPayload: payload,
        };
        bgAbortCtrl = null;
        renderDrawer();
        toast(aborted ? '已取消生成' : `生成失败：${err?.message || err}`, aborted ? 'info' : 'error');
    }
}

let _eventsBound = false;
function bindUIEvents() {
    if (_eventsBound) return;
    _eventsBound = true;

    document.addEventListener('toggle', (ev) => {
        const el = ev.target;
        if (el?.dataset?.cnDet) {
            if (el.open) openDetailsSet.add(el.dataset.cnDet);
            else openDetailsSet.delete(el.dataset.cnDet);
        }
    }, true);

    document.addEventListener('change', async (ev) => {
        const el = ev.target;
        if (!el?.closest?.('#cn-drawer')) return;
        const s = getSettings();
        if (el.dataset.cnScope) {
            manualScope = el.dataset.cnScope;
            renderDrawer();
            return;
        }
        if (el.dataset.cnBind) {
            const k = el.dataset.cnBind;
            if (el.type === 'checkbox') s[k] = el.checked;
            else if (el.type === 'number' || k === 'summaryPageSize') s[k] = Number(el.value);
            else s[k] = el.value;
            if (k === 'summaryPageSize') { summaryPage = 1; unmergedL1Page = 1; }
            saveSettings();
            await syncExtensionPrompts();
            renderChatDecorations();
            syncTopBarButton();
            renderDrawer();
        } else if (el.dataset.cnPrompt) {
            s.prompts[el.dataset.cnPrompt] = el.value;
            saveSettings();
            await syncExtensionPrompts();
        }
    });

    const lockChatScroll = (ms = 180) => {
        const chatEl = document.getElementById('chat');
        if (!chatEl) return;
        const savedTop = chatEl.scrollTop;
        const restore = () => {
            if (Math.abs(chatEl.scrollTop - savedTop) > 2) chatEl.scrollTop = savedTop;
        };
        requestAnimationFrame(restore);
        setTimeout(restore, 25);
        setTimeout(restore, 70);
        setTimeout(restore, ms);
    };

    document.addEventListener('pointerdown', (ev) => {
        if (ev.target?.closest?.('.cn-inline-wrap summary, .cn-inline-wrap .cn-tl-fb, .cn-inline-wrap .cn-tl-head')) {
            lockChatScroll(200);
        }
    }, true);

    document.addEventListener('click', async (ev) => {
        if (ev.target?.closest?.('.cn-inline-wrap summary')) {
            lockChatScroll(200);
        }
        const btn = ev.target?.closest?.('[data-cn-act]');
        if (!btn) return;
        const act = btn.dataset.cnAct;
        const d = getChatData();
        const s = getSettings();

        try {
            if (act.startsWith('ledger-tab:')) {
                ledgerTab = act.slice(11);
                renderDrawer();
                return;
            }
            if (act.startsWith('tl-span:')) {
                tlArchiveSpan = act.slice(8);
                renderDrawer();
                return;
            }
            if (act === 'ledger-menu-toggle') {
                ledgerMenuOpen = !ledgerMenuOpen;
                if (!ledgerMenuOpen) ledgerEditOpen = false;
                renderDrawer();
                return;
            }
            if (act === 'ledger-open-edit') {
                ledgerMenuOpen = false;
                ledgerEditOpen = true;
                renderDrawer();
                return;
            }
            if (act === 'ledger-edit-cancel') {
                ledgerEditOpen = false;
                renderDrawer();
                return;
            }
            if (act === 'ledger-calib-save') {
                const ta = document.querySelector('#cn-drawer .cn-calib-ta');
                const txt = String(ta?.value || '').trim();
                const d = getChatData();
                const cur = computeActiveLedger();
                d.ledgerOverride = txt ? { text: txt, atFloor: cur.lastSummaryIdx, updatedAt: Date.now() } : null;
                saveChatData();
                await syncExtensionPrompts();
                ledgerEditOpen = false;
                ledgerMenuOpen = false;
                toast('✓ 已保存并同步注入当前脉络', 'success');
                renderDrawer();
                return;
            }
            if (act === 'ledger-calib-ai') {
                try {
                    ledgerMenuOpen = false;
                    toast('正在用副 API 整理去重当前脉络…', 'info');
                    await runLedgerCalibration();
                    ledgerEditOpen = false;
                    toast('✓ AI 脉络校准完成并已注入', 'success');
                    renderDrawer();
                } catch (err) {
                    toast(`校准失败：${err?.message || err}`, 'error');
                }
                return;
            }
            if (act === 'ledger-calib-reset') {
                const d = getChatData();
                d.ledgerOverride = null;
                saveChatData();
                await syncExtensionPrompts();
                ledgerMenuOpen = false;
                ledgerEditOpen = false;
                toast('已恢复自动逐层追踪', 'info');
                renderDrawer();
                return;
            }
            if (act === 'close-drawer') { toggleDrawer(); return; }
            if (act.startsWith('tab:')) { activeTab = act.slice(4); renderDrawer(); return; }
            if (act === 'open-calendar') { openDrawer('overview', { scrollToId: 'cn-calendar-card' }); return; }
            if (act === 'refresh-tokens') {
                busyStatus = '正在刷新 Token…'; renderDrawer();
                await syncExtensionPrompts();
                busyStatus = ''; renderDrawer();
                toast('Token 已刷新', 'info');
                return;
            }
            if (act.startsWith('cal-mode:')) { calMode = act.slice(9); renderDrawer(); return; }
            if (act === 'cal-prev' && calendarYM) {
                calendarYM = calendarYM.m === 1 ? { y: calendarYM.y - 1, m: 12 } : { y: calendarYM.y, m: calendarYM.m - 1 };
                renderDrawer(); return;
            }
            if (act === 'cal-next' && calendarYM) {
                calendarYM = calendarYM.m === 12 ? { y: calendarYM.y + 1, m: 1 } : { y: calendarYM.y, m: calendarYM.m + 1 };
                renderDrawer(); return;
            }
            if (act.startsWith('cal-day:')) { calendarSelectedDay = act.slice(8); renderDrawer(); return; }
            if (act.startsWith('mem-view:')) {
                memoryView = act.slice(9);
                if (memoryView === 'drafts') deskPanel = '';
                renderDrawer(); return;
            }
            if (act.startsWith('desk-panel:')) {
                const target = act.slice(11);
                deskPanel = target === 'close' || deskPanel === target ? '' : target;
                if (deskPanel) memoryView = 'desk';
                renderDrawer(); return;
            }
            if (act.startsWith('manual-tier:')) {
                manualTier = act.slice(12);
                renderDrawer(); return;
            }
            if (act === 'page-prev') { summaryPage = Math.max(1, summaryPage - 1); renderDrawer(); return; }
            if (act === 'page-next') { summaryPage += 1; renderDrawer(); return; }
            if (act === 'l1-prev') { unmergedL1Page = Math.max(1, unmergedL1Page - 1); renderDrawer(); return; }
            if (act === 'l1-next') { unmergedL1Page += 1; renderDrawer(); return; }
            if (act.startsWith('jump-floor:')) {
                const idx = act.slice(11);
                document.querySelector(`#chat .mes[mesid="${idx}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                return;
            }

            // Execute custom Manual Summarize via cancellable background task
            if (act === 'manual-exec') {
                const info = inspectChatFloors();
                const hier = getActiveMemoryHierarchy(d);
                const cntInput = Math.max(1, Number(document.querySelector('#cn-drawer .cn-manual-count')?.value || 10));

                if (manualTier === 'L2') {
                    let indices = [];
                    let fromBody = false;
                    if (manualScope === 'range') {
                        const a = Math.max(1, Number(document.querySelector('#cn-drawer .cn-range-start')?.value || 1));
                        const b = Math.max(a, Number(document.querySelector('#cn-drawer .cn-range-end')?.value || a));
                        fromBody = Boolean(document.querySelector('#cn-drawer .cn-manual-body')?.checked);
                        const chat = getCtx()?.chat || [];
                        for (let i = a; i <= Math.min(b, chat.length - 1); i++) if (chat[i] && !chat[i].is_user) indices.push(i);
                    } else if (manualScope === 'count') {
                        const unmergedL1 = info.floors.filter(f => f.role === 'assistant' && f.hasSummary && !f.absorbedTier);
                        indices = unmergedL1.slice(0, cntInput).map(f => f.index);
                    } else {
                        const unmergedL1 = info.floors.filter(f => f.role === 'assistant' && f.hasSummary && !f.absorbedTier);
                        indices = unmergedL1.map(f => f.index);
                    }
                    if (!indices.length) { toast('没有可总结的楼层', 'warning'); return; }
                    runBackgroundSummarize({ tier: 'L2', indices, fromBody, label: `生成第 ${indices[0]}–${indices[indices.length - 1]} 楼 L2 小结` });
                    return;
                }
                const getItemFloorBounds = (item, srcTier) => {
                    let floors = [];
                    if (srcTier === 'L2') {
                        floors = Array.isArray(item.sourceFloors) ? item.sourceFloors : [];
                    } else if (srcTier === 'L3') {
                        const l2Map = new Map((d.l2 || []).map(x => [x.id, x]));
                        for (const id of (item.sourceL2Ids || [])) floors.push(...(l2Map.get(id)?.sourceFloors || []));
                    } else if (srcTier === 'L4') {
                        const l2Map = new Map((d.l2 || []).map(x => [x.id, x]));
                        const l3Map = new Map((d.l3 || []).map(x => [x.id, x]));
                        for (const id3 of (item.sourceL3Ids || [])) {
                            for (const id2 of (l3Map.get(id3)?.sourceL2Ids || [])) floors.push(...(l2Map.get(id2)?.sourceFloors || []));
                        }
                    }
                    if (floors.length) return [Math.min(...floors), Math.max(...floors)];
                    const m = /(\d+)\s*[-–—~至]\s*(\d+)/.exec(String(item.range || ''));
                    if (m) return [Number(m[1]), Number(m[2])];
                    return null;
                };
                const filterByFloorRange = (allItems, srcTier) => {
                    const a = Math.max(1, Number(document.querySelector('#cn-drawer .cn-range-start')?.value || 1));
                    const b = Math.max(a, Number(document.querySelector('#cn-drawer .cn-range-end')?.value || a));
                    return { a, b, list: allItems.filter(it => { const bd = getItemFloorBounds(it, srcTier); return bd ? (bd[1] >= a && bd[0] <= b) : false; }) };
                };

                if (manualTier === 'L3') {
                    let list = [];
                    if (manualScope === 'range') {
                        const r = filterByFloorRange(d.l2 || [], 'L2');
                        list = r.list;
                        if (!list.length) { toast(`第 ${r.a}–${r.b} 楼范围内没有可合并的 L2 小结`, 'warning'); return; }
                    } else {
                        list = manualScope === 'count' ? hier.activeL2.slice(0, cntInput) : hier.activeL2;
                        if (!list.length) { toast('没有待合并的 L2 小结', 'warning'); return; }
                    }
                    runBackgroundSummarize({ tier: 'L3', ids: list.map(x => x.id), label: `合并 ${list.length} 条 L2 为 L3 章节` });
                    return;
                }
                if (manualTier === 'L4') {
                    let list = [];
                    if (manualScope === 'range') {
                        const r = filterByFloorRange(d.l3 || [], 'L3');
                        list = r.list;
                        if (!list.length) { toast(`第 ${r.a}–${r.b} 楼范围内没有可合并的 L3 章节`, 'warning'); return; }
                    } else {
                        list = manualScope === 'count' ? hier.activeL3.slice(0, cntInput) : hier.activeL3;
                        if (!list.length) { toast('没有待合并的 L3 章节', 'warning'); return; }
                    }
                    runBackgroundSummarize({ tier: 'L4', ids: list.map(x => x.id), label: `合并 ${list.length} 条 L3 为 L4 分卷` });
                    return;
                }
                if (manualTier === 'L5') {
                    let list = [];
                    if (manualScope === 'range') {
                        const r = filterByFloorRange(d.l4 || [], 'L4');
                        list = r.list;
                        if (!list.length) { toast(`第 ${r.a}–${r.b} 楼范围内没有可合并的 L4 分卷`, 'warning'); return; }
                    } else {
                        list = manualScope === 'count' ? hier.activeL4.slice(0, cntInput) : hier.activeL4;
                        if (!list.length) { toast('没有待合并的 L4 分卷', 'warning'); return; }
                    }
                    runBackgroundSummarize({ tier: 'L5', ids: list.map(x => x.id), label: `提炼 ${list.length} 条 L4 为 L5 总纲` });
                    return;
                }
            }

            if (act === 'bg-cancel') {
                if (bgAbortCtrl) bgAbortCtrl.abort();
                return;
            }
            if (act === 'bg-retry' && bgTask?.retryPayload) {
                runBackgroundSummarize(bgTask.retryPayload);
                return;
            }
            if (act === 'bg-clear') { bgTask = null; renderDrawer(); return; }
            if (act === 'clear-all-drafts') {
                d.drafts = [];
                await saveChatData(); renderDrawer();
                toast('已清空全部草稿', 'info');
                return;
            }

            // Calendar manual note actions
            if (act === 'cal-add-toggle') { calAddingNote = !calAddingNote; renderDrawer(); return; }
            if (act === 'cal-month-prev') {
                if (calViewMonth <= 1) { calViewMonth = 12; calViewYear -= 1; } else calViewMonth -= 1;
                renderDrawer(); return;
            }
            if (act === 'cal-month-next') {
                if (calViewMonth >= 12) { calViewMonth = 1; calViewYear += 1; } else calViewMonth += 1;
                renderDrawer(); return;
            }
            if (act.startsWith('cal-pick-day:')) {
                const k = act.slice(13);
                calSelectedIso = (calSelectedIso === k) ? '' : k;
                renderDrawer(); return;
            }
            if (act.startsWith('cal-note-type:')) { calNoteIsPlan = act.slice(14) === 'plan'; renderDrawer(); return; }
            if (act.startsWith('cal-note-col:')) { calNoteColor = act.slice(13); renderDrawer(); return; }
            if (act === 'cal-note-save') {
                const date = document.querySelector('#cn-drawer .cn-cal-note-date')?.value?.trim() || calendarSelectedDay || '';
                const category = document.querySelector('#cn-drawer .cn-cal-note-cat')?.value?.trim() || '自定义';
                const text = document.querySelector('#cn-drawer .cn-cal-note-txt')?.value?.trim() || '';
                await addCustomCalendarNote({ date, isPlan: calNoteIsPlan, category, color: calNoteColor, text });
                calAddingNote = false;
                calendarSelectedDay = date;
                renderChatDecorations(); renderDrawer();
                toast('已添加到日历并同步至时间线注入', 'success');
                return;
            }
            if (act.startsWith('cal-note-del:')) {
                await deleteCustomCalendarNote(act.slice(13));
                renderChatDecorations(); renderDrawer();
                toast('已删除记录', 'info');
                return;
            }

            // Visibility hide / show controls
            if (act === 'vis-hide-keep') {
                const keepN = Math.max(0, Number(document.querySelector('#cn-drawer .cn-vis-keep')?.value ?? s.hideKeepRecentFloors ?? 4));
                const n = await applyHideSummarizedFloors({ mode: 'keep_recent', count: keepN });
                renderDrawer();
                toast(n > 0 ? `已隐藏 ${n} 条旧楼（保留最新 ${keepN} 楼）` : '没有需要隐藏的旧楼', 'success');
                return;
            }
            if (act === 'vis-show-recent') {
                const showN = Math.max(1, Number(document.querySelector('#cn-drawer .cn-vis-show')?.value || 4));
                const n = await unhideRecentHiddenFloors(showN);
                renderDrawer();
                toast(n > 0 ? `已恢复显示最近 ${n} 条隐藏消息` : '当前没有隐藏楼层', 'info');
                return;
            }
            if (act === 'unhide-all') {
                const n = await unhideAllHiddenFloors();
                renderDrawer();
                toast(n > 0 ? `已全部恢复显示 ${n} 条消息` : '当前没有隐藏楼层', 'info');
                return;
            }

            // API Presets & Fetch Models
            if (act === 'fetch-models') {
                const url = s.customApiUrl || s.secondaryUrl || '';
                const key = s.customApiKey || s.secondaryKey || '';
                busyStatus = '正在拉取模型列表…'; renderDrawer();
                const list = await fetchModelsList({ baseUrl: url, apiKey: key });
                s.fetchedModels = list;
                saveSettings();
                busyStatus = ''; renderDrawer();
                toast(`已拉取 ${list.length} 个模型`, 'success');
                return;
            }
            if (act === 'api-preset-save') {
                const name = prompt('给当前接口预设起个名字：', s.customApiModel || '默认预设');
                if (!name || !name.trim()) return;
                s.apiPresets ||= [];
                const item = {
                    id: `p_${Date.now()}`,
                    name: name.trim(),
                    apiMode: s.apiMode,
                    customApiUrl: s.customApiUrl || s.secondaryUrl || '',
                    customApiKey: s.customApiKey || s.secondaryKey || '',
                    customApiModel: s.customApiModel || s.secondaryModel || '',
                };
                s.apiPresets.push(item);
                s.activeApiPresetId = item.id;
                saveSettings(); renderDrawer();
                toast(`已保存预设「${item.name}」`, 'success');
                return;
            }
            if (act === 'api-preset-load') {
                const sel = document.querySelector('#cn-drawer .cn-preset-sel')?.value;
                const p = (s.apiPresets || []).find(x => x.id === sel);
                if (!p) { toast('请先选择一个预设', 'warning'); return; }
                s.apiMode = p.apiMode;
                s.customApiUrl = p.customApiUrl;
                s.customApiKey = p.customApiKey;
                s.customApiModel = p.customApiModel;
                s.activeApiPresetId = p.id;
                saveSettings(); renderDrawer();
                toast(`已切换预设「${p.name}」`, 'success');
                return;
            }
            if (act === 'api-preset-del') {
                const sel = document.querySelector('#cn-drawer .cn-preset-sel')?.value;
                if (!sel) return;
                s.apiPresets = (s.apiPresets || []).filter(x => x.id !== sel);
                if (s.activeApiPresetId === sel) s.activeApiPresetId = '';
                saveSettings(); renderDrawer();
                toast('已删除预设', 'info');
                return;
            }

            // Inline summary & past-events instant zero-flicker toggles (no native <details> Shadow DOM rebuild on iOS!)
            if (act === 'fm-toggle') {
                const det = btn.closest('.cn-fm-det');
                const body = det?.querySelector('.cn-fm-body');
                if (det && body) {
                    const willOpen = body.hidden;
                    body.hidden = !willOpen;
                    det.classList.toggle('open', willOpen);
                    btn.setAttribute('aria-expanded', String(willOpen));
                    const k = det.dataset.cnDet;
                    if (k) {
                        if (willOpen) openDetailsSet.add(k);
                        else openDetailsSet.delete(k);
                    }
                }
                return;
            }
            if (act === 'tl-past-toggle') {
                const fold = btn.closest('.cn-tl-past-fold');
                const list = fold?.querySelector('.cn-tl-past-list');
                if (list) {
                    const willOpen = list.hidden;
                    list.hidden = !willOpen;
                    fold.classList.toggle('open', willOpen);
                    btn.setAttribute('aria-expanded', String(willOpen));
                }
                return;
            }

            // Inline timeline toggle: pure in-place hidden switch (zero DOM replace, zero scrollTop hijack)
            if (act === 'tl-toggle') {
                if (inlineEditing) {
                    inlineEditing = false;
                    renderChatDecorations();
                    return;
                }
                const tlBox = btn.closest('.cn-tl');
                const body = tlBox?.querySelector('.cn-tl-mb');
                if (tlBox && body) {
                    const willOpen = body.hidden;
                    body.hidden = !willOpen;
                    tlBox.classList.toggle('open', willOpen);
                    btn.setAttribute('aria-expanded', String(willOpen));
                    setInlineOpen(willOpen);
                    return;
                }
                setInlineOpen(!isInlineOpen());
                renderChatDecorations();
                return;
            }
            if (act === 'tl-edit') { inlineEditing = true; renderChatDecorations(); return; }
            if (act === 'tl-cancel') { inlineEditing = false; renderChatDecorations(); return; }
            if (act === 'tl-save') {
                const ta = btn.closest('.cn-tl')?.querySelector('.cn-tl-ta');
                if (ta && lastRenderedTimeline) {
                    d.timelineManual = { at: lastRenderedTimeline.at, text: ta.value };
                    inlineEditing = false;
                    await saveChatData(); await syncExtensionPrompts();
                    renderChatDecorations(); renderDrawer();
                    toast('时间线已保存', 'success');
                }
                return;
            }
            if (act === 'tl-unedit') {
                d.timelineManual = null; inlineEditing = false;
                await saveChatData(); await syncExtensionPrompts();
                renderChatDecorations(); renderDrawer();
                toast('已撤销手改', 'info');
                return;
            }
            if (act.startsWith('tl-pick:')) {
                const li = btn.closest('.cn-tl-it');
                const acts = li?.querySelector('.cn-tl-acts');
                if (acts) acts.hidden = !acts.hidden;
                return;
            }
            if ((act.startsWith('tl-around:') || act.startsWith('tl-jump:')) && lastRenderedTimeline) {
                const k = Number(act.split(':')[1]);
                const it = lastRenderedTimeline.plans[k];
                if (it) {
                    const df = diffOf(lastRenderedTimeline, it);
                    const dateTxt = it.date ? md(it.date) : (it.raw || '');
                    const phrase = act.startsWith('tl-jump:')
                        ? `【时间跳转至 ${dateTxt}：${it.text}】`
                        : `（围绕即将到来的「${it.text}」${df != null ? `（${shortRel(df)}）` : ''}展开剧情）`;
                    insertIntoInput(phrase);
                    toast('已填入输入框', 'info');
                }
                return;
            }
            if (act.startsWith('tl-maybe:') && lastRenderedTimeline) {
                lockChatScroll(240);
                const k = Number(act.split(':')[1]);
                const it = lastRenderedTimeline.maybe[k];
                if (it) {
                    const at = lastRenderedTimeline.maybeAt;
                    const swipe = getCtx()?.chat?.[at]?.swipe_id ?? 0;
                    const idx = (d.timelinePicks || []).findIndex(p => (p.i ?? p.at) === at && sameText(p.text, it.text));
                    let pickedNow = false;
                    if (idx >= 0) {
                        d.timelinePicks.splice(idx, 1);
                    } else {
                        (d.timelinePicks ||= []).push({ i: at, at, swipe, raw: it.raw, text: it.text });
                        pickedNow = true;
                    }
                    // Update clicked branch DOM in place immediately to prevent iOS scroll jump
                    const li = btn.closest('.cn-tl-it.maybe');
                    if (li) {
                        li.classList.toggle('picked', pickedNow);
                        const tag = li.querySelector('.cn-tl-tag');
                        if (tag) tag.textContent = pickedNow ? '已选' : '选这条';
                    }
                    await saveChatData(); await syncExtensionPrompts();
                    renderChatDecorations(); renderDrawer();
                    lockChatScroll(200);
                    toast(pickedNow ? '已选定该走向，下轮将注入给 AI' : '已取消该分岔走向', 'info');
                }
                return;
            }


            if (act === 'imp-save') {
                const level = document.querySelector('#cn-drawer .cn-imp-level')?.value || 'L3';
                const title = document.querySelector('#cn-drawer .cn-imp-title')?.value || '';
                const range = document.querySelector('#cn-drawer .cn-imp-range')?.value || '';
                const time = document.querySelector('#cn-drawer .cn-imp-time')?.value || '';
                const content = document.querySelector('#cn-drawer .cn-imp-content')?.value || '';
                const autoLink = Boolean(document.querySelector('#cn-drawer .cn-imp-autolink')?.checked ?? true);
                const saved = await saveManualMemory({ level, title, range, time, content, autoLink });
                const linkedCnt = (saved.floors?.length || saved.sourceL2Ids?.length || saved.sourceL3Ids?.length || saved.sourceL4Ids?.length || 0);
                deskPanel = '';
                renderDrawer();
                toast(linkedCnt > 0 ? `已导入 ${level} 并自动收纳 ${linkedCnt} 条下级记录` : `已导入至 ${level}`, 'success');
                return;
            }
            if (act.startsWith('co-mode:')) {
                const mode = act.slice(8);
                if (mode === 'import') {
                    coSelectedSnapId = document.querySelector('#cn-drawer .cn-co-sel')?.value || (s.savedCarryOvers?.[0]?.id || '');
                }
                coPanelMode = coPanelMode === mode ? '' : mode;
                renderDrawer(); return;
            }
            if (act === 'co-export-confirm') {
                const name = document.querySelector('#cn-drawer .cn-co-name')?.value?.trim() || '';
                const checked = [...document.querySelectorAll('#cn-drawer .cn-co-exp-chk:checked')];
                const byLvl = { l2: [], l3: [], l4: [], l5: [] };
                for (const el of checked) {
                    const lv = el.dataset.lvl;
                    if (byLvl[lv]) byLvl[lv].push(el.value);
                }
                const carryL1Count = Math.max(0, Number(document.querySelector('#cn-drawer .cn-co-l1-n')?.value || 0));
                const tlMode = document.querySelector('#cn-drawer .cn-co-tl-mode')?.value || 'custom';
                const tlIncludeEvents = Boolean(document.querySelector('#cn-drawer .cn-co-tl-ev')?.checked ?? true);
                const tlRecentEvents = Math.max(0, Number(document.querySelector('#cn-drawer .cn-co-tl-evn')?.value || 0));
                const tlIncludePlans = Boolean(document.querySelector('#cn-drawer .cn-co-tl-pl')?.checked ?? true);
                const tlIncludeNotes = Boolean(document.querySelector('#cn-drawer .cn-co-tl-notes')?.checked ?? true);

                const snap = buildCarryOverSnapshot(name, {
                    l2Ids: byLvl.l2,
                    l3Ids: byLvl.l3,
                    l4Ids: byLvl.l4,
                    l5Ids: byLvl.l5,
                    carryL1Count,
                    tlMode,
                    tlIncludeEvents,
                    tlRecentEvents,
                    tlIncludePlans,
                    tlIncludeNotes,
                });
                const totalPicked = snap.l2.length + snap.l3.length + snap.l4.length + snap.l5.length;
                if (!totalPicked && !snap.timelineManual?.text && !snap.customNotes?.length) {
                    toast('请至少勾选一条记忆或时间线', 'warning');
                    return;
                }
                s.savedCarryOvers ||= [];
                s.savedCarryOvers.unshift(snap);
                if (s.savedCarryOvers.length > 20) s.savedCarryOvers.length = 20;
                coSelectedSnapId = snap.id;
                coPanelMode = '';
                saveSettings();
                renderDrawer();
                toast(`已保存继承包「${snap.name}」（共 ${totalPicked} 条记忆）`, 'success');
                return;
            }
            if (act === 'co-import-confirm') {
                const id = coSelectedSnapId || document.querySelector('#cn-drawer .cn-co-sel')?.value;
                const snap = (s.savedCarryOvers || []).find(x => x.id === id);
                if (!snap) { toast('未找到记忆包', 'warning'); return; }
                const selectedIds = [...document.querySelectorAll('#cn-drawer .cn-co-imp-chk:checked')].map(el => el.value);
                const includeTimeline = Boolean(document.querySelector('#cn-drawer .cn-co-imp-tl')?.checked ?? false);
                const includeNotes = Boolean(document.querySelector('#cn-drawer .cn-co-imp-notes')?.checked ?? false);
                const clearExisting = Boolean(document.querySelector('#cn-drawer .cn-co-imp-clear')?.checked ?? false);
                if (!selectedIds.length && !includeTimeline && !includeNotes && !clearExisting) {
                    toast('请至少勾选一项要载入的内容', 'warning');
                    return;
                }
                await applyCarryOverSnapshot(snap, { selectedIds, includeTimeline, includeNotes, clearExisting });
                coPanelMode = '';
                deskPanel = '';
                renderChatDecorations(); renderDrawer();
                toast(`已载入「${snap.name}」（${selectedIds.length} 条记忆）`, 'success');
                return;
            }
            if (act === 'co-del') {
                const id = document.querySelector('#cn-drawer .cn-co-sel')?.value;
                if (!id) return;
                s.savedCarryOvers = (s.savedCarryOvers || []).filter(x => x.id !== id);
                saveSettings(); renderDrawer();
                toast('已删除记忆包', 'info');
                return;
            }


            if (act === 'cal-today') {
                const stNow = getCachedTimeline(getCtx()?.chat || [], d);
                if (stNow.today) {
                    calendarYM = { y: stNow.today.y, m: stNow.today.m };
                    calendarSelectedDay = iso(stNow.today);
                } else {
                    const now = new Date();
                    calendarYM = { y: now.getFullYear(), m: now.getMonth() + 1 };
                }
                renderDrawer(); return;
            }
            if (act.startsWith('vec-sub:')) {
                activeVecSub = act.slice(8);
                renderDrawer(); return;
            }
            if (act.startsWith('sum-sub:')) { activeSumSub = act.slice(8); renderDrawer(); return; }
            if (act.startsWith('inj-sel:')) {
                const k = act.slice(8);
                activeInjKey = activeInjKey === k ? '' : k;
                renderDrawer(); return;
            }
            if (act.startsWith('toggle-child:')) {
                const id = act.slice(13);
                const ck = `child_${id}`;
                if (openDetailsSet.has(ck)) openDetailsSet.delete(ck);
                else openDetailsSet.add(ck);
                renderDrawer(); return;
            }
            if (act.startsWith('toggle-dis:')) {
                const [, lvl, id] = act.split(':');
                const dis = await toggleLayerItemDisabled(lvl, id);
                renderDrawer();
                toast(dis ? `已停用该 ${lvl} 注入` : `已恢复该 ${lvl} 注入`, 'info');
                return;
            }
            if (act.startsWith('nest-prev:')) {
                const id = act.slice(10);
                nestedPageMap[id] = Math.max(1, Number(nestedPageMap[id] || 1) - 1);
                renderDrawer(); return;
            }
            if (act.startsWith('nest-next:')) {
                const id = act.slice(10);
                nestedPageMap[id] = Number(nestedPageMap[id] || 1) + 1;
                renderDrawer(); return;
            }
            if (act.startsWith('tier-f:')) {
                tierFilter = act.slice(7);
                memoryView = 'desk';
                unmergedL1Page = 1;
                if (tierFilter === 'L1') {
                    const inf = inspectChatFloors();
                    const actCnt = inf.floors.filter(f => f.role === 'assistant' && f.hasSummary && !f.absorbedTier).length;
                    const foldCnt = inf.floors.filter(f => f.role === 'assistant' && f.hasSummary && f.absorbedTier).length;
                    tierSubFilter = (actCnt === 0 && foldCnt > 0) ? 'folded' : 'active';
                } else {
                    tierSubFilter = 'active';
                }
                renderDrawer(); return;
            }
            if (act.startsWith('sub-f:')) { tierSubFilter = act.slice(6); unmergedL1Page = 1; renderDrawer(); return; }
            if (act.startsWith('relink-layer:')) {
                const [, lvl, id] = act.split(':');
                const cnt = await relinkManualMemory(lvl, id);
                renderDrawer();
                toast(cnt > 0 ? `已自动关联并收纳 ${cnt} 条下级记录` : '未匹配到该范围内的记录，请检查范围写法', cnt > 0 ? 'success' : 'warning');
                return;
            }

            if (act === 'hol-add') {
                const rawMd = document.querySelector('#cn-drawer .cn-hol-md')?.value?.trim() || '';
                const name = document.querySelector('#cn-drawer .cn-hol-name')?.value?.trim() || '';
                const m = /^(\d{1,2})[-./月](\d{1,2})日?$/.exec(rawMd);
                if (!m || !name) { toast('请输入格式如 6-17 及名称', 'warning'); return; }
                const key = `${Number(m[1])}-${Number(m[2])}`;
                d.customHolidays ||= {};
                d.customHolidays[key] = name.slice(0, 8);
                openDetailsSet.add('hol_list');
                await saveChatData(); await syncExtensionPrompts(); renderDrawer();
                toast(`已添加 ${key} · ${name}`, 'success');
                return;
            }
            if (act.startsWith('hol-edit:')) {
                const key = act.slice(9);
                const cur = d.customHolidays?.[key] || '';
                const next = prompt(`修改 ${key} 的名称：`, cur);
                if (next === null || !next.trim()) return;
                d.customHolidays[key] = next.trim().slice(0, 8);
                await saveChatData(); await syncExtensionPrompts(); renderDrawer();
                toast('已更新', 'success');
                return;
            }
            if (act.startsWith('hol-del:')) {
                const key = act.slice(8);
                if (d.customHolidays) delete d.customHolidays[key];
                await saveChatData(); await syncExtensionPrompts(); renderDrawer();
                toast('已删除', 'info');
                return;
            }
            if (act === 'hol-clear') {
                d.customHolidays = null;
                await saveChatData(); await syncExtensionPrompts(); renderDrawer();
                toast('已清空自定义节日列表', 'info');
                return;
            }
            if (act === 'gen-holidays') {
                busyStatus = '正在根据世界观生成节假日…'; renderDrawer();
                try {
                    const hols = await generateWorldHolidays();
                    openDetailsSet.add('hol_list');
                    busyStatus = ''; renderDrawer();
                    toast(`已生成 ${Object.keys(hols).length} 条，可在下方核对编辑`, 'success');
                } catch (err) {
                    busyStatus = ''; renderDrawer();
                    toast(`节假日生成失败（不影响正常聊天）：${err?.message || err}`, 'warning');
                }
                return;
            }
            if (act.startsWith('edit-layer:')) {
                const [, lvl, id] = act.split(':');
                editingLayer = { level: lvl, id };
                deskPanel = '';
                renderDrawer();
                return;
            }
            if (act === 'edit-cancel') { editingLayer = null; renderDrawer(); return; }
            if (act === 'edit-save' && editingLayer) {
                const title = document.querySelector('#cn-drawer .cn-ed-title')?.value || '';
                const range = document.querySelector('#cn-drawer .cn-ed-range')?.value || '';
                const time = document.querySelector('#cn-drawer .cn-ed-time')?.value || '';
                const content = document.querySelector('#cn-drawer .cn-ed-content')?.value || '';
                const edited = await updateLayerItemContent(editingLayer.level, editingLayer.id, { title, range, time, content });
                const editedLvl = editingLayer.level;
                const editedId = editingLayer.id;
                const hasParent = Boolean(edited?.mergedIntoL3 || edited?.mergedIntoL4 || edited?.mergedIntoL5);
                editingLayer = null;
                renderDrawer();
                if (hasParent && confirm('该条目已归档进上级总结，是否由副 API 自动同步修改到上级？')) {
                    busyStatus = '正在同步更新上级总结…'; renderDrawer();
                    await syncParentAfterChildEdit(editedLvl, editedId);
                    busyStatus = ''; renderDrawer();
                    toast('已同步更新上级总结', 'success');
                } else {
                    toast('记忆已更新', 'success');
                }
                return;
            }
            if (act.startsWith('del-layer:')) {
                const [, lvl, id] = act.split(':');
                await deleteLayerItem(lvl, id);
                renderDrawer();
                toast(`已删除 ${lvl} 并释放下级记录`, 'info');
                return;
            }
            if (act.startsWith('approve-draft:')) {
                const id = act.slice(14);
                const dr = d.drafts.find(x => x.id === id);
                if (dr) {
                    const ta = document.querySelector(`textarea.cn-draft-ta[data-draft-id="${id}"]`);
                    if (ta) dr.payload.content = ta.value;
                    if (dr.level === 'L2') await commitLayer2(dr.payload);
                    else if (dr.level === 'L3') await commitLayer3(dr.payload);
                    else if (dr.level === 'L4') await commitLayer4(dr.payload);
                    else if (dr.level === 'L5') await commitLayer5(dr.payload);
                    memoryView = 'desk';
                    renderDrawer();
                    toast(`${dr.level} 已保存`, 'success');
                }
                return;
            }
            if (act.startsWith('discard-draft:')) {
                const id = act.slice(14);
                d.drafts = d.drafts.filter(x => x.id !== id);
                await saveChatData(); renderDrawer();
                toast('已丢弃草稿', 'info');
                return;
            }
            if (act === 'backfill-missing') {
                const wb = Boolean(document.querySelector('#cn-drawer .cn-backfill-writeback')?.checked);
                const floors = inspectChatFloors().missingFloors.map(f => f.index);
                if (!floors.length) { toast('没有缺失摘要的楼层', 'info'); return; }
                busyStatus = `正在补摘 0/${floors.length}…`;
                renderDrawer();
                const n = await backfillFloors({
                    floorIndices: floors,
                    writeBackToMessage: wb,
                    onProgress: (done, total, idx) => { busyStatus = `正在补摘第 ${idx} 楼（${done}/${total}）…`; renderDrawer(); },
                });
                busyStatus = '';
                renderChatDecorations(); renderDrawer();
                toast(`补摘完成，共 ${n} 楼`, 'success');
                return;
            }

            if (act === 'vec-preset-bge') {
                s.vectorEnabled = true;
                s.vectorAutoIndex = true;
                s.vectorMode = 'openai';
                s.embedApiUrl = 'https://api.siliconflow.cn/v1';
                s.embedModel = 'BAAI/bge-m3';
                s.embedDim = 1024;
                s.rerankEnabled = true;
                s.rerankApiUrl = 'https://api.siliconflow.cn/v1';
                s.rerankModel = 'BAAI/bge-reranker-v2-m3';
                s.rerankCandidates = 16;
                s.rerankTopN = 4;
                s.vectorQueryMode = 'recent_2';
                s.vectorTopK = 4;
                s.vectorThreshold = 0.38;
                s.summaryThreshold = 0.38;
                s.bodyThreshold = 0.56;
                s.recallMaxChars = 4000;
                saveSettings();
                renderDrawer();
                toast('已套用硅基流动免费 BGE 全套推荐参数（填上密钥即可用）', 'success');
                return;
            }
            if (act === 'vec-rebuild') {
                busyStatus = '正在重建向量索引…';
                renderDrawer();
                const res = await buildOrUpdateVectorIndex({ force: true });
                busyStatus = '';
                renderDrawer();
                toast(`索引已更新，共 ${res.total} 条`, 'success');
                return;
            }
            if (act === 'vec-clear') {
                await clearVectorIndex();
                toast('已清空索引', 'info');
                return;
            }
            if (act === 'vec-test') {
                const q = document.querySelector('#cn-drawer .cn-vec-test-q')?.value?.trim();
                if (!q) { toast('请先输入测试词', 'warning'); return; }
                const res = await recallRelevantMemories({ chat: [...(getCtx()?.chat || []), { is_user: true, mes: q }], excludeFloors: new Set() });
                toast(res.items.length ? `命中 ${res.items.length} 条：${res.items.map(i => `第${i.floor}楼(${i.score.toFixed(2)})`).join('、')}` : '未命中超过阈值的记忆', 'info');
                return;
            }
            if (act === 'test-api') {
                busyStatus = '正在测试连接…'; renderDrawer();
                const out = await callLLM({ systemPrompt: '只回复 OK 两个字母。', userPrompt: 'ping', maxTokens: 16 });
                busyStatus = ''; renderDrawer();
                toast(`连接成功：${out.slice(0, 40)}`, 'success');
                return;
            }
            if (act === 'reset-prompts') {
                s.prompts = structuredClone(DEFAULT_PROMPTS);
                saveSettings(); await syncExtensionPrompts(); renderDrawer();
                toast('已恢复默认提示词', 'info');
                return;
            }
            if (act === 'undo') {
                const label = await popUndo();
                await syncExtensionPrompts(); renderChatDecorations(); renderDrawer();
                toast(label ? `已撤销：${label}` : '无可撤销操作', 'info');
                return;
            }
        } catch (err) {
            busyStatus = '';
            renderDrawer();
            console.error('[古法总结] Action error:', err);
            toast(err?.message || String(err), 'error');
        }
    });
}

function syncTopBarButton() {
    const s = getSettings();
    let btn = document.getElementById('cn-topbar-btn');
    if (!s.showTopBarButton) { btn?.remove(); return; }
    if (btn) return;
    const bar = document.getElementById('top-settings-holder');
    if (!bar) return;
    btn = document.createElement('div');
    btn.id = 'cn-topbar-btn';
    btn.className = 'drawer-icon fa-solid fa-book-open interactable cn-topbar-btn';
    btn.title = '古法总结';
    btn.addEventListener('click', toggleDrawer);
    bar.appendChild(btn);
}

function mountWandMenuEntry() {
    if (document.getElementById('cn-wand-entry')) return;
    const menu = document.getElementById('extensionsMenu');
    if (!menu) return;
    const item = document.createElement('div');
    item.id = 'cn-wand-entry';
    item.className = 'list-group-item flex-container flexGap5 interactable cn-wand-entry';
    item.innerHTML = '<i class="fa-solid fa-book-open"></i><span>古法总结</span>';
    item.addEventListener('click', toggleDrawer);
    menu.appendChild(item);
}

// ══════ index.js ══════
globalThis.chronosNoteInterceptor = async function (chat, contextSize, abort, type) {
    try {
        await runGenerateInterceptor(chat, contextSize, abort, type);
    } catch (err) {
        console.error('[古法总结] generate_interceptor error:', err);
    }
};

let _renderTimer = null;
function scheduleRender() {
    if (_renderTimer) clearTimeout(_renderTimer);
    _renderTimer = setTimeout(() => {
        _renderTimer = null;
        renderChatDecorations();
        renderDrawer();
    }, 90);
}

let _inited = false;
function initChronosNote() {
    if (_inited) return;
    const ctx = getCtx();
    if (!ctx) return;
    _inited = true;

    getSettings();
    bindUIEvents();
    mountWandMenuEntry();
    syncTopBarButton();
    syncExtensionPrompts().catch(() => {});
    scheduleRender();

    const ev = ctx.eventTypes || {};
    const src = ctx.eventSource;
    if (src?.on) {
        for (const key of [
            'CHARACTER_MESSAGE_RENDERED',
            'MESSAGE_UPDATED',
            'MESSAGE_SWIPED',
            'MESSAGE_EDITED',
            'MESSAGE_DELETED',
            'MORE_MESSAGES_LOADED',
        ]) {
            if (ev[key]) src.on(ev[key], scheduleRender);
        }
        if (ev.MESSAGE_RECEIVED) {
            src.on(ev.MESSAGE_RECEIVED, () => {
                scheduleRender();
                maybeRunAutoTasks({ onNotify: (msg, kind) => toast(msg, kind) }).then(() => {
                    syncExtensionPrompts().catch(() => {});
                    renderDrawer();
                }).catch(e => console.warn('[古法总结] auto tasks error:', e));
            });
        }

        if (ev.CHAT_COMPLETION_PROMPT_READY) {
            src.on(ev.CHAT_COMPLETION_PROMPT_READY, (data) => {
                if (data?.chat) {
                    captureRealPromptTokens(data.chat).then(() => renderDrawer()).catch(() => {});
                }
            });
        }
        if (ev.CHAT_CHANGED) {
            src.on(ev.CHAT_CHANGED, () => {
                setTimeout(() => {
                    syncExtensionPrompts().catch(() => {});
                    renderChatDecorations();
                    renderDrawer();
                }, 220);
            });
        }
    }

    const chatEl = document.getElementById('chat');
    if (chatEl && typeof MutationObserver !== 'undefined') {
        let pending = false;
        const ob = new MutationObserver((records) => {
            if (pending) return;
            const hasNewMes = records.some(r =>
                Array.from(r.addedNodes || []).some(n => n.nodeType === 1 && n.classList?.contains('mes'))
            );
            if (!hasNewMes) return;
            pending = true;
            setTimeout(() => { pending = false; renderChatDecorations(); }, 150);
        });
        ob.observe(chatEl, { childList: true });
    }

    console.log(`[古法总结] 插件已启动 v${VERSION}`);
}

(function boot() {
    const ctx = getCtx();
    if (ctx?.eventSource && ctx?.eventTypes?.APP_READY) {
        ctx.eventSource.on(ctx.eventTypes.APP_READY, initChronosNote);
    }
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        setTimeout(initChronosNote, 350);
    } else {
        document.addEventListener('DOMContentLoaded', () => setTimeout(initChronosNote, 350), { once: true });
    }
})();
