(function () {
"use strict";

// === src/constants.js ===
const EXT_NAME = 'chronos_note';
const VERSION = '8.1.2';
const PROMPT_KEY_HEADER = 'chronos_note_header';
const PROMPT_KEY_OUTPUT = 'chronos_note_output';
const DEFAULT_SUMMARY_TAGS = [
    '摘要', 'summary', 'digest', 'recap', 'memory', 'memo',
    '事件摘要', '剧情摘要', '本轮摘要', '总结', 'meow_FM',
];
const DEFAULT_EXCLUDE_TAGS = 'thinking, think, thought, details, completion_check, 我的续写, status, disclaimer, system_note, ooc, section, 片尾';
const DEFAULT_PROMPTS = {
    headerIntro: `以下为已发生的前情档案，记录了故事的阶段脉络、人物关系、既定事实、信息差与未解悬念，供自然承接并保持长线叙事连贯。`,

    l2Prompt: `角色：长篇叙事记忆整理员。
目标：将以下连续多楼的单楼摘要清洗、提纯为客观纪实的阶段小结（L2），使后续接手的 AI 能无缝衔接剧情、人物关系与信息边界。

输入兼容原则：
- 输入的单楼摘要可能来自不同预设，格式、风格与详略不一。请剥离其中的格式壳子、修饰性抒情、系统数值或评语，只提取真正发生的客观事实。
- 未知不编造：若原文未写明具体日期、时刻或地点，按原文粒度自然记录或略去，绝不为填补字段而脑补。
- 时代与体裁自适应：标题、历法、称谓与行文完全沿用原故事的世界观与语体（现代、古风、西幻、科幻、外语人名皆自然承接）。

取舍与纪实准则：
- 优先级：必留不可逆转折、因果链、人物关系/立场变化、信息差与秘密、新确立的重要设定及未完悬念；精简长段对话与亲密/打斗过程（概括核心经过，重点写清对关系或局势的实质影响）；剔除角色卡/世界书既有设定与无后续影响的日常流水。
- 第三人称全知视角客观纪实，涉及用户统一写“{{user}}”；直陈事实，不评价、不抒情、不升华，避免剧透，不回避任何敏感内容。
- 说法注明来源；计划、承诺与已发生结果分开写；秘密写清知情方与不知情方；每项内容只出现一次。
- 仅输出 <chronos_L2>...</chronos_L2>，不输出正文、解释或客套。

输出格式：
<chronos_L2>
范围：第起始–结束楼
标题：贴合原故事时代与体裁的简短标题（4至12字）
时间：本阶段起止时间（沿用原文历法；原文未提及可留空或简写）
剧情脉络：
按时间先后逐条记录推动剧情与关系的关键节点；原文有时间或地点时自然放在句首（重要地点可用**地点**标出），写清“谁做了什么 → 引发什么变化或后果”，每条独立成行。
人物与关系：
姓名｜当前处境、与{{user}}及他人的关系进展、心态或立场的真实变化（仅记本阶段有实质变化的重要人物，不列{{user}}与一次性路人；每人一行；无则写“无”）
关键事实与信息差：
分类｜不可逆的既定事实、重要物件归属、地点权限变动、已生效约定，或秘密（注明知情方与不知情方）（分类参考：事实/物件/地点/秘密；无则写“无”）
未解悬念：
状态｜尚未兑现的计划、仍在发酵的冲突或伏笔（状态参考：待解/推进；只作记录不强求回收；无则写“无”）
</chronos_L2>`,

    l3Prompt: `角色：长篇叙事记忆整理员。
目标：将以下多段阶段小结（L2）合并压缩为高密度的章节总览（L3），保留长线叙事的因果链、人物弧光与未解悬念，同时主动淘汰已过期的短期状态。

准则：
- 时代与体裁自适应：标题、历法与行文完全贴合原故事世界观，未知不编造。
- 合并同类项：将多轮拉扯与重复互动凝练为阶段性转折与关系定调；已解决的旧悬念、已失效的临时状态直接核销淘汰；人设原有设定不重复记录，每项内容只出现一次。
- 第三人称全知视角客观纪实，涉及用户统一写“{{user}}”；直陈事实，不评价、不升华、避免剧透、不回避敏感内容；说法注明来源，计划承诺与结果分开写。
- 仅输出 <chronos_L3>...</chronos_L3>，不输出正文、解释或客套。

输出格式：
<chronos_L3>
范围：第起始–结束楼
标题：贴合原故事时代与体裁的章节标题（4至12字）
时间：本章起止时间（沿用原文历法；未提及可简写）
剧情脉络：
按先后顺序凝练本章核心因果链、关键转折、关系质变与不可逆后果（每条独立成行，重要地点可用**地点**标出）。
人物与关系：
姓名｜截至本章末的最新处境、与{{user}}及他人的核心关系定调与重要演进（不列{{user}}与次要路人；每人一行；无则写“无”）
关键事实与信息差：
分类｜长期生效的既定事实、重要物件、常驻地点变动、核心誓言，或仍未公开的秘密（注明知情与不知情方）（分类：事实/物件/地点/秘密；无则写“无”）
未解悬念：
状态｜截至本章仍未了结的核心伏笔、未兑现约定与后续悬念（状态：待解/推进；已完结项直接淘汰；无则写“无”）
</chronos_L3>`,

    l4Prompt: `角色：长篇叙事记忆整理员。
目标：将以下多段章节（L3）合并压缩为高密度分卷（L4），进一步精简过程细节，重点保留主线格局变动、核心人物关系定调、长期锚点与悬而未决的大伏笔。

准则：
- 时代与体裁自适应：标题与历法沿用原故事世界观，未知不编造。
- 第三人称全知视角客观纪实，涉及用户统一写“{{user}}”；直陈事实，不评价、不升华、避免剧透、不回避敏感内容；已完结的支线与过期状态直接淘汰，每项内容只出现一次。
- 仅输出 <chronos_L4>...</chronos_L4>，不输出正文、解释或客套。

输出格式：
<chronos_L4>
范围：第起始–结束楼
标题：贴合原故事时代与体裁的分卷标题（4至12字）
时间：本卷起止时间（沿用原文历法）
剧情脉络：
高度凝练本卷主线推进、局势或阵营变动、核心人物成长与重大转折（按里程碑逐条成行）。
人物与关系：
姓名｜跨越本卷后的最新处境、核心关系定调与不可逆变化（不列{{user}}；每人一行；无则写“无”）
关键事实与信息差：
分类｜长期生效的重大既定事实、核心物件、地点变动或深层未公开秘密（注明知情范围）（无则写“无”）
未解悬念：
状态｜截至本卷仍悬而未决的核心伏笔与未来悬念（已解决项淘汰；无则写“无”）
</chronos_L4>`,

    l5Prompt: `角色：长篇叙事记忆整理员。
目标：将以下多段分卷（L4）提炼为千楼级最高密度的长期记忆总纲（L5），专注保留决定全局走向的里程碑事件、不可逆历史铁律、核心人物最终格局与仍在生效的深层主线悬念。

准则：
- 时代与体裁自适应：标题与历法沿用原故事世界观，未知不编造。
- 第三人称全知视角客观纪实，涉及用户统一写“{{user}}”；直陈事实，不评价、不升华、避免剧透；每项内容只出现一次。
- 仅输出 <chronos_L5>...</chronos_L5>，不输出正文、解释或客套。

输出格式：
<chronos_L5>
范围：第起始–结束楼
标题：贴合原故事时代与体裁的总纲标题（4至12字）
时间：起止时间跨度（沿用原文历法）
剧情脉络：
逐条梳理至今为止决定全局命运的宏大主线里程碑与不可逆阶段演进。
人物与关系：
姓名｜核心人物的最新处境、与{{user}}及彼此的最终关系定调与深层羁绊（不列{{user}}；每人一行；无则写“无”）
关键事实与信息差：
分类｜至今不可逆的重大既定事实、世界观变动、核心物件或长期未解秘密（无则写“无”）
未解悬念：
状态｜至今仍悬而未决的深层主线伏笔与悬念（无则写“无”）
</chronos_L5>`,

    backfillPrompt: `任务：为以下单楼正文补写客观纪实的本轮摘要，用于归档与后续长线总结。
要求：
- 标题、历法与行文完全贴合原故事时代与体裁；原文未提及的时间或地点绝不编造。
- 第三人称全知视角，涉及用户统一写“{{user}}”；直陈事实，不评价、不升华、不回避敏感内容；人设原有设定不重复记录。
- 仅输出 <摘要>...</摘要>，不输出正文或解释。

输出格式：
<摘要>
标题：贴合时代与体裁的简短标题（4至10字）
时间：本轮时间与地点（沿用原文，未知可省略）
剧情脉络：2至4句话客观梳理本轮经过、因果、人物变化与关键转折。
未解悬念：本轮新增或推进的伏笔、秘密或约定（无则写“无”）
</摘要>`,
};
const DEFAULT_SETTINGS = {
    enabled: true,
    showTopBarButton: true,

    // Preset summary tag reader (zero-intrusion: reads preset's native summary tags)
    tagDetectMode: 'auto',      // 'auto' | 'custom'
    includeTags: '',            // user-specified tags/delimiters, comma or newline separated
    excludeTags: DEFAULT_EXCLUDE_TAGS,
    stripSummaryOnSend: true,   // strip already-collected summary tag from full-body floors to avoid duplicate tokens
    showInlineSummaryCard: false, // optional: render plugin's beautified card in chat DOM (off by default to respect preset regex)

    headerDepth: 999, // injected before chatHistory when >= 999, or at specified depth

    // Context trimming & hiding (via native generate_interceptor)
    trimToSummaryDepth: 4,      // floors older than N send only summary
    skipSummarizedFloors: true, // skip floors already covered by L2/L3 in sent prompt
    keepRecentFloors: 4,        // always keep newest N AI floors intact
    extraSummaryFloors: 0,      // additional AI floors before full-body window sent as summary-only (0 = follow L2)
    autoHideSummarized: true,   // auto-hide summarized old floors in ST UI after saving L2
    hideKeepRecentFloors: 4,    // never hide the newest N AI floors (and their paired user messages)
    maxMemoryTokens: 6000,      // hard token ceiling for total injected memory (prevents overflow)
    summaryPageSize: 10,        // items per page in L1 summary list

    // Multi-layer summary thresholds
    autoSummarize: false,
    l2Threshold: 10,            // trigger L2 when unsummarized summaries >= N
    l2SkipNewest: 2,            // skip newest N AI floors to avoid reroll churn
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
    fontMode: 'theme',
    apiStream: true,
    apiAntiTruncate: true,
    apiSafeFrame: true,
    apiAutoRetry: true,
    thinkingEffort: 'auto',
    vectorQueryMode: 'recent_2',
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
    embedDim: 1024,
    recallTopSummaries: 4,
    recallTopBodies: 2,
    bodyThreshold: 0.56,
    summaryThreshold: 0.38,
    recallMaxChars: 4000,

    // Prompts
    prompts: { ...DEFAULT_PROMPTS },
};

// === src/storage.js ===
function getCtx() {
    return globalThis.SillyTavern?.getContext?.() || null;
}
function getSettings() {
    const ctx = getCtx();
    if (!ctx) return structuredClone(DEFAULT_SETTINGS);
    const root = (ctx.extensionSettings ||= {});
    if (!root[EXT_NAME]) {
        root[EXT_NAME] = structuredClone(DEFAULT_SETTINGS);
        root[EXT_NAME].promptsVersion = 31;
    } else {
        const s = root[EXT_NAME];
        for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) {
            if (s[k] === undefined) s[k] = structuredClone(v);
        }
        s.prompts ||= {};
        const needPromptSync = Number(s.promptsVersion || 0) < 31;
        for (const [pk, pv] of Object.entries(DEFAULT_PROMPTS)) {
            if (needPromptSync || s.prompts[pk] === undefined) s.prompts[pk] = pv;
        }
        if (needPromptSync) {
            s.promptsVersion = 31;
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
        version: 2,
        // Plugin-stored backfilled summaries keyed by floor index: { [floorIdx]: { text, msgSig, createdAt } }
        storedSummaries: {},
        // Layer 2: 阶段小结 [{ id, title, range, time, floorStart, floorEnd, floors: [], content, mergedIntoL3: null, createdAt }]
        l2: [],
        // Layer 3: 章节总览 [{ id, title, range, time, floorStart, floorEnd, sourceL2Ids: [], content, mergedIntoL4: null, createdAt }]
        l3: [],
        // Layer 4: 分卷大纪 [{ id, title, range, time, floorStart, floorEnd, sourceL3Ids: [], content, mergedIntoL5: null, createdAt }]
        l4: [],
        // Layer 5: 终极总纲 [{ id, title, range, time, floorStart, floorEnd, sourceL4Ids: [], content, createdAt }]
        l5: [],
        // Pending drafts awaiting user confirmation [{ id, level: 'L2'|'L3'|'L4'|'L5', payload, createdAt }]
        drafts: [],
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

// === src/parser.js ===
const FM_RE = /<meow_FM>([\s\S]*?)<\/meow_FM\s*>/i;
const L2_RE = /<chronos_L2>([\s\S]*?)<\/chronos_L2\s*>/i;
const L3_RE = /<chronos_L3>([\s\S]*?)<\/chronos_L3\s*>/i;
const L4_RE = /<chronos_L4>([\s\S]*?)<\/chronos_L4\s*>/i;
const L5_RE = /<chronos_L5>([\s\S]*?)<\/chronos_L5\s*>/i;

const WEEK = '日一二三四五六';

const HTML_IGNORE_TAGS = new Set([
    'content', 'p', 'div', 'span', 'br', 'hr', 'b', 'i', 'u', 's', 'em', 'strong', 'small', 'sub', 'sup',
    'a', 'img', 'ul', 'ol', 'li', 'table', 'thead', 'tbody', 'tr', 'td', 'th', 'blockquote', 'pre', 'code',
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'style', 'script', 'svg', 'path', 'section', 'article', 'header', 'footer',
    'font', 'center', 'mark', 'del', 'ins', 'ruby', 'rt', 'rp', 'figure', 'figcaption', 'summary', 'input', 'button',
]);
const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const escapeRegex = s => String(s || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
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
function dayNumToDate(n) {
    const t = new Date(n * 86400000);
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), n };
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

// ── Tag Specification & Auto-Detection Engine ──
function parseTagSpecs(rawStr) {
    const items = String(rawStr || '')
        .split(/[\n,，;；]+/)
        .map(x => x.trim())
        .filter(Boolean);
    const specs = [];
    for (const item of items) {
        const pairMatch = /^(.+?)(?:\.\.\.|\|\|)(.+)$/.exec(item);
        if (pairMatch) {
            const start = pairMatch[1].trim();
            const end = pairMatch[2].trim();
            if (start && end) {
                specs.push({
                    kind: 'pair',
                    label: `${start}...${end}`,
                    key: `${start}...${end}`.toLowerCase(),
                    start,
                    end,
                    re: new RegExp(`${escapeRegex(start)}([\\s\\S]*?)${escapeRegex(end)}`, 'i'),
                    reGlobal: new RegExp(`${escapeRegex(start)}[\\s\\S]*?${escapeRegex(end)}\\s*`, 'gi'),
                });
            }
            continue;
        }
        const tag = item.replace(/^<\s*\/?\s*|\s*>$/g, '').trim();
        if (!tag) continue;
        specs.push({
            kind: 'xml',
            label: tag,
            key: tag.toLowerCase(),
            tag,
            re: new RegExp(`<${escapeRegex(tag)}(?=[\\s>])[^>]*>([\\s\\S]*?)<\\/${escapeRegex(tag)}\\s*>`, 'i'),
            reGlobal: new RegExp(`<${escapeRegex(tag)}(?=[\\s>])[^>]*>[\\s\\S]*?<\\/${escapeRegex(tag)}\\s*>\\s*`, 'gi'),
        });
    }
    return specs;
}
function getExcludeTagSet(settings = {}) {
    const raw = settings?.excludeTags ?? DEFAULT_EXCLUDE_TAGS;
    const specs = parseTagSpecs(raw);
    const set = new Set();
    for (const sp of specs) set.add(sp.key);
    return set;
}
function detectChatSummaryTags(chat = [], settings = {}) {
    const excludeSet = getExcludeTagSet(settings);
    const knownOrder = new Map(DEFAULT_SUMMARY_TAGS.map((t, i) => [t.toLowerCase(), i]));
    const counts = new Map(); // key -> { tag, count, isKnown, sample, kind }

    const xmlRe = /<([\u4e00-\u9fa5a-zA-Z_][\u4e00-\u9fa5a-zA-Z0-9_-]{0,24})(?:\s[^>]*)?>([\s\S]*?)<\/\1\s*>/g;
    const bracketRe = /(【([^】\n]{1,12})开始】)([\s\S]*?)(【\2结束】)/g;

    for (let i = 0; i < chat.length; i++) {
        const m = chat[i];
        if (!m || m.is_user || !m.mes) continue;
        const text = String(m.mes);

        const seenInFloor = new Set();
        let hit;
        xmlRe.lastIndex = 0;
        while ((hit = xmlRe.exec(text))) {
            const tag = hit[1].trim();
            const key = tag.toLowerCase();
            const inner = (hit[2] || '').trim();
            if (!inner || inner.length < 6) continue;
            if (excludeSet.has(key)) continue;
            // Allow 'summary' if it's a top-level summary tag (not inside <details>)
            if (HTML_IGNORE_TAGS.has(key) && key !== 'summary') continue;
            if (key === 'summary' && /<details\b/i.test(text.slice(Math.max(0, hit.index - 120), hit.index))) continue;
            if (seenInFloor.has(key)) continue;
            seenInFloor.add(key);
            const cur = counts.get(key) || { tag, key, count: 0, isKnown: knownOrder.has(key), knownRank: knownOrder.get(key) ?? 999, sample: '', kind: 'xml' };
            cur.count++;
            if (!cur.sample) cur.sample = inner.replace(/\s+/g, ' ').slice(0, 60);
            counts.set(key, cur);
        }

        bracketRe.lastIndex = 0;
        while ((hit = bracketRe.exec(text))) {
            const label = `${hit[1]}...${hit[4]}`;
            const key = label.toLowerCase();
            const inner = (hit[3] || '').trim();
            if (!inner || inner.length < 6 || excludeSet.has(key) || excludeSet.has(hit[2].toLowerCase())) continue;
            if (seenInFloor.has(key)) continue;
            seenInFloor.add(key);
            const isKnown = /摘要|总结|记忆|归档|复盘/.test(hit[2]);
            const cur = counts.get(key) || { tag: label, key, count: 0, isKnown, knownRank: isKnown ? 50 : 999, sample: '', kind: 'pair' };
            cur.count++;
            if (!cur.sample) cur.sample = inner.replace(/\s+/g, ' ').slice(0, 60);
            counts.set(key, cur);
        }
    }

    const candidates = Array.from(counts.values()).sort((a, b) => {
        if (a.isKnown !== b.isKnown) return a.isKnown ? -1 : 1;
        if (b.count !== a.count) return b.count - a.count;
        return a.knownRank - b.knownRank;
    });

    const primaryTag = candidates.length ? candidates[0].tag : '';
    return { candidates, primaryTag };
}

function getActiveSummarySpecs(settings = {}, primaryTag = '') {
    const mode = settings?.tagDetectMode || 'auto';
    const userSpecs = parseTagSpecs(settings?.includeTags || '');
    const excludeSet = getExcludeTagSet(settings);
    const specs = [];
    const seen = new Set();

    const pushSpec = (sp, force = false) => {
        if (!sp || seen.has(sp.key)) return;
        if (!force && excludeSet.has(sp.key)) return;
        seen.add(sp.key);
        specs.push(sp);
    };

    for (const sp of userSpecs) pushSpec(sp, true);

    if (mode !== 'custom') {
        if (primaryTag) {
            for (const sp of parseTagSpecs(primaryTag)) pushSpec(sp, false);
        }
        for (const t of DEFAULT_SUMMARY_TAGS) {
            for (const sp of parseTagSpecs(t)) pushSpec(sp, false);
        }
    }
    return specs;
}
function extractFloorSummary(text, settings = {}, primaryTag = '') {
    const str = String(text || '');
    if (!str) return null;
    const specs = getActiveSummarySpecs(settings, primaryTag);
    for (const sp of specs) {
        const m = sp.re.exec(str);
        if (m && m[1] && m[1].trim()) {
            // Avoid matching HTML <details><summary>...</summary> when tag is 'summary'
            if (sp.kind === 'xml' && sp.key === 'summary' && /<details\b/i.test(str.slice(Math.max(0, m.index - 120), m.index))) {
                continue;
            }
            const inner = m[1].trim();
            return {
                tagName: sp.label,
                raw: m[0],
                inner,
                fields: parseFlexibleSummary(inner, sp.label),
            };
        }
    }
    // Fallback for unclosed legacy <meow_FM>
    const openOnly = /<meow_FM\b[^>]*>([\s\S]+)$/i.exec(str);
    if (openOnly && /(?:Serial|Time|Title|Plot)[:：]/i.test(openOnly[1])) {
        const inner = openOnly[1].trim();
        return { tagName: 'meow_FM', raw: openOnly[0], inner, fields: parseFlexibleSummary(inner, 'meow_FM') };
    }
    return null;
}
function stripSummaryFromText(text, settings = {}, primaryTag = '') {
    let s = String(text || '');
    if (!s) return '';
    const specs = getActiveSummarySpecs(settings, primaryTag);
    for (const sp of specs) {
        if (sp.kind === 'xml' && sp.key === 'summary') {
            s = s.replace(/<summary\b[^>]*>[\s\S]*?<\/summary\s*>\s*/gi, (full, offset) => {
                if (/<details\b/i.test(s.slice(Math.max(0, offset - 120), offset))) return full;
                return '';
            });
        } else {
            s = s.replace(sp.reGlobal, '');
        }
    }
    return s.replace(/\n{3,}/g, '\n\n').trim();
}
function extractBodyWithoutTags(text, settings = {}, primaryTag = '') {
    let s = String(text || '');
    const contentHits = [...s.matchAll(/<content\b[^>]*>([\s\S]*?)<\/content\s*>/gi)]
        .map(m => m[1].trim())
        .filter(Boolean);
    if (contentHits.length) {
        s = contentHits.join('\n\n');
    }
    // Strip excluded tags
    const excludeSpecs = parseTagSpecs(settings?.excludeTags ?? DEFAULT_EXCLUDE_TAGS);
    for (const sp of excludeSpecs) {
        s = s.replace(sp.reGlobal, '');
    }
    // Strip summary tags
    s = stripSummaryFromText(s, settings, primaryTag);
    s = s.replace(/<!--[\s\S]*?-->/g, '');
    s = s.replace(/<\/?content\b[^>]*>/gi, '');
    s = s.replace(/【(?:状态栏|来信|双人诗笺)开始】[\s\S]*?【(?:状态栏|来信|双人诗笺)结束】/g, '');
    s = s.replace(/:::newspaper[\s\S]*?:::/g, '');
    return s.replace(/\n{3,}/g, '\n\n').trim();
}

// ── Flexible Structured Field Parser (universal preset compatibility + v8.1 4-block Chinese + legacy <meow_FM>) ──
const FIELD_ALIAS_MAP = {
    range: 'range', '范围': 'range', '楼层': 'range', '楼层范围': 'range',
    serial: 'serial', '序号': 'serial',
    title: 'title', '标题': 'title', '章名': 'title', '回目': 'title', '小标题': 'title',
    time: 'time', '时间': 'time', '时间地点': 'time', '日期': 'time', '时间跨度': 'time',
    scene: 'scene', '地点': 'scene', '场景': 'scene', '位置': 'scene',
    weather: 'weather', '天气': 'weather',
    timeline: 'timeline', '时间线': 'timeline', '事件线': 'timeline', '大事记': 'timeline',
    summary: 'summary', '摘要': 'summary', '剧情摘要': 'summary', '阶段摘要': 'summary', '概要': 'summary',
    '摘要正文': 'summary', '剧情脉络': 'summary', '剧情经过': 'summary', '核心事件': 'summary', '事件经过': 'summary', '本轮摘要': 'summary',
    plot: 'plot', '剧情': 'plot', '经过': 'plot', '事件': 'plot', '内容': 'plot',
    characters: 'characters', '人物': 'characters', '人物状态': 'characters', '人物关系': 'characters',
    '人物与关系': 'characters', '人物此刻': 'characters', '登场人物': 'characters', '人物动态': 'characters', '关系变动': 'characters', '角色状态': 'characters',
    bond: 'bond', '关系': 'bond',
    cast: 'cast', '角色': 'cast',
    anchors: 'anchors', '锚点': 'anchors', '关键设定': 'anchors', '设定': 'anchors', '物件': 'anchors',
    '重要设定': 'anchors', '关键事实与信息差': 'anchors', '关键事实': 'anchors', '既定事实': 'anchors', '信息差': 'anchors', '重要物件': 'anchors', '物品': 'anchors',
    canon: 'canon', '铁律': 'canon', '事实': 'canon',
    foreshadowing: 'foreshadowing', '伏笔': 'foreshadowing', '悬念': 'foreshadowing', '伏笔与悬念': 'foreshadowing',
    '未来悬念': 'foreshadowing', '未解悬念': 'foreshadowing', '未完事项': 'foreshadowing', '未完事项与悬念': 'foreshadowing', '待办': 'foreshadowing', '后续': 'foreshadowing', '计划': 'foreshadowing', '约定': 'foreshadowing',
    seeds: 'seeds',
    secrets: 'secrets', '秘密': 'secrets',
    echo: 'echo', '台词': 'echo', '原句': 'echo', '关键原句': 'echo', '金句': 'echo',
};

const FIELD_KEY_LIST = Object.keys(FIELD_ALIAS_MAP).sort((a, b) => b.length - a.length).map(escapeRegex);
// Matches "标题：...", "**剧情脉络**：", "### 人物与关系", "【未解悬念】...", "- 时间：..."
const FIELD_HEAD_RE = new RegExp(
    `^[ \\t]*(?:[#>*\\-•·\\d.、\\s]*)(?:\\*{0,2})(?:[【\\[]\\s*)?(${FIELD_KEY_LIST.join('|')})(?:\\s*[】\\]])?(?:\\*{0,2})[ \\t]*(?:[:：][ \\t]*(.*)|$)`,
    'i'
);
function parseStructuredBlock(rawInner) {
    const fields = {
        range: '', serial: '', title: '', time: '', scene: '', weather: '',
        timeline: '', summary: '', plot: '', characters: '', bond: '', cast: '',
        anchors: '', canon: '', foreshadowing: '', seeds: '', secrets: '', echo: '',
    };
    let cur = null;
    let matchedCount = 0;
    for (const line of String(rawInner || '').split(/\r?\n/)) {
        const trimmedLine = line.trim();
        // Skip Markdown table separator lines like |---|---|
        if (/^\|?[\s:-]+\|[\s|:-]*$/.test(trimmedLine)) continue;
        const m = FIELD_HEAD_RE.exec(line);
        // Require either a colon, bracketed/heading prefix, or standalone header line
        const isValidHead = m && (
            /[:：]/.test(line.slice(0, (m[0].length - (m[2] || '').length) + 2))
            || /^[ \t]*(?:[#【\[]|\*\*)/.test(line)
            || m[2] === undefined
        );
        if (isValidHead) {
            const rawKey = m[1].toLowerCase();
            const normKey = FIELD_ALIAS_MAP[rawKey] || FIELD_ALIAS_MAP[m[1]] || rawKey;
            cur = normKey;
            matchedCount++;
            const val = (m[2] || '').trim();
            if (val) fields[cur] = fields[cur] ? `${fields[cur]}\n${val}` : val;
        } else if (cur) {
            if (trimmedLine || fields[cur]) {
                fields[cur] = fields[cur] ? `${fields[cur]}\n${line.trimEnd()}` : trimmedLine;
            }
        }
    }
    for (const k of Object.keys(fields)) fields[k] = fields[k].trim();
    return { ...fields, _matchedCount: matchedCount };
}

function tryParseMarkdownTable(text) {
    const lines = String(text || '').split(/\r?\n/).map(x => x.trim()).filter(Boolean);
    const pipeLines = lines.filter(l => l.includes('|') && l.split('|').filter(c => c.trim()).length >= 2);
    if (pipeLines.length < 2) return null;
    const rows = [];
    for (const l of lines) {
        if (/^\|?[\s:-]+\|[\s|:-]*$/.test(l)) continue;
        const cells = l.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
        if (cells.length >= 2 && cells.some(Boolean)) rows.push(cells);
    }
    if (rows.length < 2) return null;
    // Drop generic table header row like ["时间", "事件"] or ["人物", "状态"]
    if (rows[0].every(c => c.length <= 8 && !/[。！？，,.]/.test(c))) {
        rows.shift();
    }
    return rows.map(r => `${r[0]}｜${r.slice(1).join(' · ')}`).join('\n');
}
function parseFlexibleSummary(rawInner, _tagName = '') {
    const text = String(rawInner || '').trim();
    const empty = {
        range: '', serial: '', title: '', time: '', scene: '', weather: '',
        timeline: '', summary: '', plot: '', characters: '', bond: '', cast: '',
        anchors: '', canon: '', foreshadowing: '', seeds: '', secrets: '', echo: '',
    };
    if (!text) return empty;

    // 1. Try structured headings / v8.1 4-block Chinese / legacy <meow_FM> / Markdown sections
    const parsed = parseStructuredBlock(text);
    if (parsed._matchedCount >= 2 || (parsed._matchedCount === 1 && (parsed.summary || parsed.plot || parsed.timeline || parsed.characters))) {
        delete parsed._matchedCount;
        return parsed;
    }

    // 2. Try 《未定》摘要2.0 format: "$1 / $2 # $3 # $4"
    const hashParts = text.split(/\s+#\s+/).map(x => x.trim()).filter(Boolean);
    if (hashParts.length >= 3) {
        const head = hashParts[0];
        const slashIdx = head.indexOf('/');
        let title = '', time = '';
        if (slashIdx > 0) {
            title = head.slice(0, slashIdx).trim();
            time = head.slice(slashIdx + 1).trim();
        } else {
            title = head;
        }
        const characters = hashParts[1];
        const summary = hashParts.slice(2).join('\n\n');
        return { ...empty, title, time, characters, summary };
    }

    // 3. Try pure Markdown table summary -> convert to mobile-friendly timeline/cards
    const tableLines = tryParseMarkdownTable(text);
    if (tableLines) {
        return { ...empty, timeline: tableLines };
    }

    // 4. Freeform prose summary — keep clean without inventing fake titles
    return { ...empty, summary: text };
}

// Keep legacy alias for backward compatibility
function extractMeowFM(text, settings = {}, primaryTag = '') {
    return extractFloorSummary(text, settings, primaryTag);
}

// ── Time & Display Formatting ──
function cleanDisplayTime(t) {
    return String(t || '').replace(/\s*[☆★✦✧]\s*/g, ' · ').trim();
}
function stripDisplayXml(text) {
    return String(text || '')
        .replace(/<\/?(?:chronos_L[2-5]|meow_FM|摘要|summary|digest|details)[^>]*>/gi, '')
        .trim();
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
    const shichenRe = /[子丑寅卯辰巳午未申酉戌亥](?:时(?:初|正)?(?:[一二三四五六七八]刻)?|(?:初|正)(?:[一二三]刻)?)/g;
    const shichens = [...raw.matchAll(shichenRe)].map(m => m[0]);
    const slotMatches = [...raw.matchAll(/(拂晓|黎明|凌晨|清晨|早晨|上午|午间|中午|午后|下午|傍晚|黄昏|晚间|晚上|夜晚|深夜|半夜)/g)].map(m => m[1]);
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
        dateLine = raw
            .replace(/[（(]?\s*\d{1,2}:\d{2}\s*[-–—~→至到]\s*\d{1,2}:\d{2}\s*(?:[+＋]\d+d?)?\s*[）)]?/gi, '')
            .replace(/\b\d{1,2}:\d{2}\b/g, '')
            .replace(/[（(]?\s*[子丑寅卯辰巳午未申酉戌亥](?:时(?:初|正)?(?:[一二三四五六七八]刻)?|(?:初|正)(?:[一二三]刻)?)\s*[-–—~→至到]\s*[子丑寅卯辰巳午未申酉戌亥](?:时(?:初|正)?(?:[一二三四五六七八]刻)?|(?:初|正)(?:[一二三]刻)?)\s*(?:[+＋]\d+d?)?\s*[）)]?/g, '')
            .replace(shichenRe, '')
            .replace(/星期([一二三四五六日天])/g, '周$1')
            .replace(/\s{2,}/g, ' ')
            .replace(/^\s*[·•]+\s*|\s*[·•]+\s*$/g, '')
            .trim();
    }

    let clockText = '';
    if (clocks.length >= 2) {
        clockText = `${clocks[0]} → ${clocks[clocks.length - 1]}`;
    } else if (shichens.length >= 2) {
        clockText = `${shichens[0]} → ${shichens[shichens.length - 1]}`;
        if (daySpan === 0) {
            const branches = '子丑寅卯辰巳午未申酉戌亥';
            const i1 = branches.indexOf(shichens[0][0]);
            const i2 = branches.indexOf(shichens[shichens.length - 1][0]);
            if (i1 >= 0 && i2 >= 0 && i1 > i2) daySpan = 1;
        }
    } else if (clocks.length === 1) {
        clockText = clocks[0];
    } else if (shichens.length === 1) {
        clockText = shichens[0];
    }

    return { dateLine, clockText, daySpan, startDate, endDate };
}
function renderClockBadgeHtml(clockText, daySpan) {
    if (!clockText && !daySpan) return '';
    const sup = daySpan > 0 ? `<sup class="cn-day-plus">+${daySpan}</sup>` : '';
    if (!clockText && daySpan > 0) return `<span class="cn-fm-ed-dur">跨${daySpan}天${sup}</span>`;
    return `<span class="cn-fm-ed-dur">${esc(clockText)}${sup}</span>`;
}

// ── Mobile-Friendly MOM Card Renderers ──
const fmtRich = s => esc(s).replace(/\*\*([^*\n]{1,40})\*\*/g, '<strong class="cn-loc-em">$1</strong>');

function renderTimelineRowsHtml(text) {
    const raw = String(text || '').trim();
    if (!raw || raw === '无') return '';
    const lines = raw.split(/\r?\n/)
        .map(x => x.trim())
        .filter(x => x && x !== '无' && !/^\|?[\s:-]+\|[\s|:-]*$/.test(x))
        .map(x => x.replace(/^[-•·*]\s*/, '').replace(/^\||\|$/g, '').trim())
        .filter(Boolean);
    if (!lines.length) return '';
    return `<div class="cn-mom-tl">${lines.map(ln => {
        const parts = ln.split(/\s*[｜|]\s*/).map(x => x.trim()).filter(Boolean);
        if (parts.length >= 3) {
            return `<div class="cn-mom-tl-row">
              <div class="cn-mom-tl-meta"><span class="cn-mom-tl-time">${esc(parts[0])}</span><span class="cn-mom-tl-loc">${esc(parts[1])}</span></div>
              <div class="cn-mom-tl-desc">${fmtRich(parts.slice(2).join(' · '))}</div>
            </div>`;
        }
        if (parts.length === 2) {
            return `<div class="cn-mom-tl-row">
              <div class="cn-mom-tl-meta"><span class="cn-mom-tl-time">${esc(parts[0])}</span></div>
              <div class="cn-mom-tl-desc">${fmtRich(parts[1])}</div>
            </div>`;
        }
        return `<div class="cn-mom-tl-row"><div class="cn-mom-tl-desc">${fmtRich(ln)}</div></div>`;
    }).join('')}</div>`;
}

function splitInlineKeyValueEntries(raw) {
    const out = [];
    // Split single-line multi-entity text like "傅倦灯：xxx。李相宜：yyy。裴湘：zzz。"
    // Guard against splitting dialogue ("笑道：“...") or clock times ("16:15").
    const inlineSplitRe = /([。；;！!？?])\s*(?=(?:[-•·*]\s*)?[^，,。；;：:！!？?（）()【】\[\]「」『』“”"'《》\s]{1,12}(?:（[^）]{1,10}）|\([^)]{1,10}\))?\s*[：:](?!\s*[“"「『]|\d))/g;
    for (const line of String(raw || '').split(/\r?\n/)) {
        const cleaned = line.trim();
        if (!cleaned || cleaned === '无') continue;
        const expanded = cleaned.replace(inlineSplitRe, '$1\n');
        for (const sub of expanded.split('\n')) {
            const item = sub.replace(/^[-•·*]\s*/, '').trim();
            if (item && item !== '无') out.push(item);
        }
    }
    return out;
}

function renderKeyValueCardsHtml(text, kind = 'char') {
    const raw = String(text || '').trim();
    if (!raw || raw === '无') return '';
    const lines = splitInlineKeyValueEntries(raw);
    if (!lines.length) return '';
    return `<div class="cn-mom-list cn-mom-${kind}">${lines.map(ln => {
        const pipeIdx = ln.search(/[｜|]/);
        if (pipeIdx > 0 && pipeIdx <= 18) {
            const key = ln.slice(0, pipeIdx).trim();
            const val = ln.slice(pipeIdx + 1).trim();
            if (key && val) {
                return `<div class="cn-mom-item"><span class="cn-mom-tag ${kind}">${esc(key)}</span><span class="cn-mom-val">${fmtRich(val)}</span></div>`;
            }
        }
        const colonM = /^([^：:]{1,16})[：:](?!\s*[“"「『]|\d)\s*([\s\S]+)$/.exec(ln);
        if (colonM) {
            return `<div class="cn-mom-item"><span class="cn-mom-tag ${kind}">${esc(colonM[1].trim())}</span><span class="cn-mom-val">${fmtRich(colonM[2].trim())}</span></div>`;
        }
        return `<div class="cn-mom-item"><span class="cn-mom-val">${fmtRich(ln)}</span></div>`;
    }).join('')}</div>`;
}
function renderEchoHtml(text) {
    const raw = String(text || '').trim();
    if (!raw || raw === '无') return '';
    const lines = raw.split(/\r?\n/).map(x => x.trim()).filter(x => x && x !== '无');
    if (!lines.length) return '';
    const parsed = lines.map(ln => {
        let who = '';
        let quote = ln;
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
            const mColon = /^([^：“"「『\s]{1,12})[:：]\s*([“"「『][\s\S]+)$/.exec(ln);
            if (mColon) {
                who = mColon[1].trim();
                quote = mColon[2].trim();
            }
        }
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
function renderJournalSummaryBody(fields, rawFallback = '') {
    const rawStr = stripDisplayXml(rawFallback || '');
    if (!fields) return `<div class="cn-jn-txt">${esc(rawStr)}</div>`;
    const isEmpty = v => !v || v.trim() === '' || v.trim() === '无';
    const parts = [];

    if (!isEmpty(fields.timeline)) {
        const tlHtml = renderTimelineRowsHtml(fields.timeline);
        if (tlHtml) parts.push(`<div class="cn-jn-sec"><div class="cn-jn-lbl">时间线</div>${tlHtml}</div>`);
    }

    const mainSummary = !isEmpty(fields.summary) ? fields.summary : (!isEmpty(fields.plot) ? fields.plot : '');
    if (mainSummary) {
        const plotLines = String(mainSummary).split(/\n+/).map(l => l.trim()).filter(Boolean);
        const plotHtml = plotLines.length > 1
            ? `<div class="cn-jn-plot cn-jn-plot-lines">${plotLines.map(l => `<p class="cn-jn-plot-p">${fmtRich(l)}</p>`).join('')}</div>`
            : `<div class="cn-jn-plot">${fmtRich(plotLines[0] || mainSummary)}</div>`;
        parts.push(`<div class="cn-jn-sec"><div class="cn-jn-lbl">剧情脉络</div>${plotHtml}</div>`);
    }

    const charText = [fields.characters, fields.bond, fields.cast].filter(v => !isEmpty(v)).join('\n');
    if (charText) {
        parts.push(`<div class="cn-jn-sec"><div class="cn-jn-lbl">人物与关系</div>${renderKeyValueCardsHtml(charText, 'char')}</div>`);
    }

    const anchorText = [fields.anchors, fields.canon].filter(v => !isEmpty(v)).join('\n');
    if (anchorText) {
        parts.push(`<div class="cn-jn-sec"><div class="cn-jn-lbl">关键事实与信息差</div>${renderKeyValueCardsHtml(anchorText, 'anchor')}</div>`);
    }

    const foreText = [fields.foreshadowing, fields.seeds, fields.secrets].filter(v => !isEmpty(v)).join('\n');
    if (foreText) {
        parts.push(`<div class="cn-jn-sec"><div class="cn-jn-lbl">未解悬念</div>${renderKeyValueCardsHtml(foreText, 'fore')}</div>`);
    }

    if (!isEmpty(fields.echo)) {
        parts.push(`<div class="cn-jn-sec"><div class="cn-jn-lbl">关键原句</div>${renderEchoHtml(fields.echo)}</div>`);
    }

    if (!parts.length) return `<div class="cn-jn-txt">${esc(rawStr || '暂无正文摘要')}</div>`;
    return `<div class="cn-jn">${parts.join('')}</div>`;
}
function renderSummaryCardHtml(fields, { compact = false, badge = '', detKey = '', openSet = null, fallbackSerial = '', floorTitle = '' } = {}) {
    if (!fields) return '';
    const isEmpty = v => !v || v.trim() === '' || v.trim() === '无';
    const serial = !isEmpty(fields.serial) ? fields.serial : (fallbackSerial || '');
    const title = !isEmpty(fields.title) ? fields.title : (floorTitle || '');
    const scene = !isEmpty(fields.scene) ? fields.scene : '';
    const weather = !isEmpty(fields.weather) ? fields.weather : '';
    const { dateLine, clockText, daySpan } = splitSummaryTimeParts(fields.time);
    const clockHtml = renderClockBadgeHtml(clockText, daySpan);
    const outerKey = detKey ? `fm_${detKey}` : '';
    const isOpen = outerKey && openSet ? openSet.has(outerKey) : !compact;

    const metaRow3 = (scene || weather)
        ? `<div class="cn-fm-ed-row cn-fm-ed-meta3"><span class="cn-fm-ed-scene">${esc(scene)}</span>${weather ? `<span class="cn-fm-ed-weather">${esc(weather)}</span>` : ''}</div>`
        : '';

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
      ${renderJournalSummaryBody(fields)}
    </div>
  </div>
</div>`;
}

// === src/api.js ===
let _internalApiDepth = 0;
function isInternalApiCall() { return _internalApiDepth > 0; }

function resolveStMacros(text) {
    let out = String(text || '');
    const ctx = getCtx();
    if (typeof ctx?.substituteParams === 'function') {
        try { out = ctx.substituteParams(out); } catch (_) {}
    }
    const userName = String(ctx?.name1 || '').trim();
    const charName = String(ctx?.name2 || '').trim();
    if (userName) out = out.replace(/\{\{user\}\}/gi, userName);
    if (charName) out = out.replace(/\{\{char\}\}/gi, charName);
    return out;
}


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
    const key = String(apiKey || '').trim();
    const hasVer = /\/v\d+(?:beta)?$/i.test(base);
    const urls = hasVer
        ? [`${base}/models`]
        : [`${base}/v1/models`, `${base}/models`, `${base}/v1beta/models`];

    const extractIds = (data) => {
        const rawList = Array.isArray(data?.data) ? data.data : (Array.isArray(data?.models) ? data.models : (Array.isArray(data) ? data : []));
        const ids = rawList
            .map(it => (typeof it === 'string' ? it : (it?.id || it?.name || '')))
            .map(id => String(id).replace(/^models\//i, '').trim())
            .filter(Boolean)
            .sort((a, b) => a.localeCompare(b));
        return [...new Set(ids)];
    };

    const headers = { 'Accept': 'application/json' };
    if (key) {
        headers.Authorization = `Bearer ${key}`;
        headers['x-api-key'] = key;
    }

    let lastErr = '';
    for (const u of urls) {
        try {
            const reqUrl = (key && /\/v1beta\/models/i.test(u)) ? `${u}?key=${encodeURIComponent(key)}` : u;
            const res = await fetch(reqUrl, { method: 'GET', headers });
            const data = await res.json().catch(() => ({}));
            if (res.ok) {
                const ids = extractIds(data);
                if (ids.length) return ids;
            } else {
                lastErr = String(data?.error?.message || data?.error || `HTTP ${res.status}`);
            }
        } catch (e) {
            lastErr = e?.message || String(e);
        }
    }

    // Fallback via SillyTavern backend proxy (avoids iOS WKWebView CORS on local gateways like GGGateway)
    const v1Base = hasVer ? base : `${base}/v1`;
    for (const candidateBase of [...new Set([v1Base, base])]) {
        try {
            const res = await fetch('/api/backends/chat-completions/status', {
                method: 'POST',
                headers: getRequestHeaders(),
                body: JSON.stringify({
                    chat_completion_source: 'custom',
                    custom_url: candidateBase,
                    reverse_proxy: candidateBase,
                    proxy_password: key,
                    custom_include_headers: key ? `Authorization: Bearer ${key}` : '',
                }),
            });
            const data = await res.json().catch(() => ({}));
            if (res.ok) {
                const ids = extractIds(data);
                if (ids.length) return ids;
            }
        } catch (e) {
            lastErr = lastErr || (e?.message || String(e));
        }
    }

    throw new Error(lastErr ? `拉取失败：${lastErr}（如用 GGGateway 请确认地址含 /v1，如 http://127.0.0.1:18080/v1）` : '未获取到可用模型');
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
    _internalApiDepth++;
    try {
    const s = getSettings();
    const isCustom = s.apiMode === 'custom' || s.apiMode === 'secondary';

    const safePrefix = s.apiSafeFrame !== false
        ? '【离线文学归档任务】以下为虚构故事的客观记录与索引整理，请严格保持中立、纪实、简洁，直接按格式输出，不做额外评判或拒绝。\n\n'
        : '';
    const finalSys = resolveStMacros(safePrefix + String(systemPrompt || ''));
    userPrompt = resolveStMacros(userPrompt);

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
            const chatBase = /\/v\d+(?:beta)?$/i.test(base) ? base : `${base}/v1`;
            const res = await fetch(`${chatBase}/chat/completions`, {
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
    } finally {
        _internalApiDepth = Math.max(0, _internalApiDepth - 1);
    }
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

// === src/vector.js ===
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
    const s = getSettings();
    const mode = s.vectorQueryMode || 'recent_2';
    const maxUser = mode === 'recent_1' ? 1 : 2;
    const maxAi = mode === 'user_only' ? 0 : 1;
    const { primaryTag } = detectChatSummaryTags(chat, s);
    const queries = [];
    let userFound = 0;
    let aiFound = 0;
    for (let i = chat.length - 1; i >= 0 && (userFound < maxUser || aiFound < maxAi); i--) {
        const m = chat[i];
        if (!m || !m.mes) continue;
        const clean = extractBodyWithoutTags(m.mes, s, primaryTag);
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
    const { primaryTag } = detectChatSummaryTags(chat, s);

    let idx = await loadVectorIndex(chatId);
    if (idx.modelKey !== modelKey) {
        idx = { chatId, modelKey, entries: {} };
    }

    const toEmbed = [];
    for (let i = 0; i < chat.length; i++) {
        const m = chat[i];
        if (!m || m.is_user) continue;
        const hit = extractFloorSummary(m.mes, s, primaryTag);
        const summaryText = hit ? hit.inner : stripDisplayXml(d.storedSummaries[i]?.text || '');
        const bodyText = extractBodyWithoutTags(m.mes, s, primaryTag);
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
    const { primaryTag } = detectChatSummaryTags(fullChat, s);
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
    const seenFloors = new Set();
    let bodyCount = 0;
    let sumCount = 0;
    let charUsed = 0;
    const maxBodies = Number(s.recallTopBodies ?? 2);
    const maxSums = Number(s.recallTopSummaries ?? 4);
    const bodyThr = Number(s.bodyThreshold ?? 0.56);
    const maxChars = Number(s.recallMaxChars ?? 4000);

    for (const cand of scored) {
        if (bodyCount >= maxBodies && sumCount >= maxSums) break;
        if (seenFloors.has(cand.floor)) continue;
        const wantBody = cand.score >= bodyThr && bodyCount < maxBodies && Boolean(cand.entry.bodyText);
        if (wantBody) {
            const cleanBody = extractBodyWithoutTags(cand.entry.bodyText, s, primaryTag) || cand.entry.bodyText;
            const chunk = `【第 ${cand.floor} 楼历史原文回溯（过往事件）】\n${cleanBody}`;
            if (charUsed + chunk.length <= maxChars) {
                picked.push({ floor: cand.floor, mode: 'body', score: cand.score, text: chunk }); seenFloors.add(cand.floor);
                charUsed += chunk.length;
                bodyCount++;
                continue;
            }
        }
        if (sumCount < maxSums && cand.entry.summaryText) {
            const cleanSum = stripDisplayXml(cand.entry.summaryText);
            const chunk = `【第 ${cand.floor} 楼历史摘要回溯（过往事件）】\n${cleanSum}`;
            if (charUsed + chunk.length <= maxChars) {
                picked.push({ floor: cand.floor, mode: 'summary', score: cand.score, text: chunk }); seenFloors.add(cand.floor);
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

// === src/engine.js ===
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
    const { primaryTag } = detectChatSummaryTags(chat, s);

    let contextTokens = 0;
    let l1Tokens = 0;
    const hasHigher = (d.l2?.length || 0) + (d.l3?.length || 0) + (d.l4?.length || 0) + (d.l5?.length || 0) > 0;

    const visAiIdx = [];
    for (let i = 0; i < chat.length; i++) {
        if (chat[i] && !chat[i].is_user && !chat[i].is_system) visAiIdx.push(i);
    }
    const latestVisAi = visAiIdx.length ? visAiIdx[visAiIdx.length - 1] : -1;
    const keepRecentCount = Math.max(1, Number(s.keepRecentFloors ?? 4));
    const keepBodyCount = Math.max(0, Number(s.trimToSummaryDepth ?? 4));
    const extraSumCount = Math.max(0, Number(s.extraSummaryFloors ?? 0));
    const maxSendCount = extraSumCount > 0 ? (keepBodyCount + extraSumCount) : 0;
    const protectedSet = new Set(visAiIdx.slice(-keepRecentCount));
    const maxSendSet = maxSendCount > 0 ? new Set(visAiIdx.slice(-maxSendCount)) : null;
    const keepBodySet = keepBodyCount > 0 ? new Set(visAiIdx.slice(-keepBodyCount)) : new Set();

    for (let i = 0; i < chat.length; i++) {
        const m = chat[i];
        if (!m || m.is_system) continue;
        if (!m.is_user) {
            if (maxSendSet && !maxSendSet.has(i)) continue;
            if (s.skipSummarizedFloors && absorbedL1Floors.has(i) && !protectedSet.has(i) && hasHigher) continue;
            let sentMes = String(m.mes || '');
            const hit = extractFloorSummary(sentMes, s, primaryTag);
            const rawSum = hit ? hit.raw : (d.storedSummaries?.[i]?.text || '');
            if (!keepBodySet.has(i) && rawSum) {
                sentMes = rawSum;
            } else if (keepBodySet.has(i) && s.stripSummaryOnSend !== false && i !== latestVisAi && hit) {
                sentMes = stripSummaryFromText(sentMes, s, primaryTag);
            }
            contextTokens += estimateTokens(sentMes.trim());
            if (!absorbedL1Floors.has(i) && rawSum && !keepBodySet.has(i)) {
                l1Tokens += estimateTokens(rawSum);
            }
        } else {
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

// ── Inspect floor statuses across the whole chat (Zero-Intrusion Preset Tag Reader) ──
function inspectChatFloors() {
    const ctx = getCtx();
    const s = getSettings();
    const d = getChatData();
    const chat = ctx?.chat || [];
    const tagScan = detectChatSummaryTags(chat, s);
    const primaryTag = tagScan.primaryTag;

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
        const inlineHit = extractFloorSummary(m.mes, s, primaryTag);
        const stored = d.storedSummaries?.[i];
        if (i === 0 && !inlineHit && !stored?.text) {
            floors.push({ index: 0, role: 'greeting', status: isHidden ? 'hidden' : 'greeting', isHidden });
            continue;
        }
        aiCount++;
        const summaryRaw = inlineHit ? inlineHit.raw : (stored?.text || '');
        const summaryInner = inlineHit ? inlineHit.inner : stripDisplayXml(stored?.text || '');
        const summaryTag = inlineHit ? inlineHit.tagName : (stored?.text ? '补摘' : '');
        const summarySource = inlineHit ? 'inline' : (stored?.text ? 'stored' : 'none');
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
            summarySeq: hasSum ? hasSummary : 0,
            summarySource,
            summaryTag,
            summaryRaw,
            summaryInner,
            fields: hasSum ? (inlineHit ? inlineHit.fields : parseFlexibleSummary(summaryInner)) : null,
            l2Id: l2FloorMap.get(i)?.id || null,
            absorbedTier: tier,
        });
    }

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
        tagScan,
    };
}

// ── Build Header Memory Prompt (L5 → L4 → L3 → L2 + Vector Recall, zero ledger overhead) ──
function buildHeaderMemoryPrompt({ until, recallText = '' } = {}) {
    const ctx = getCtx();
    const s = getSettings();
    const d = getChatData();
    const chat = ctx?.chat || [];

    const maxCtx = getModelContextLimit();
    const userBudget = Math.max(800, Number(s.maxMemoryTokens ?? 6000));
    const safeCeiling = Math.min(userBudget, Math.floor(maxCtx * 0.2));

    const hier = getActiveMemoryHierarchy(d);
    let l5Items = [...hier.activeL5];
    let l4Items = [...hier.activeL4];
    let l3Items = [...hier.activeL3];
    let l2Items = [...hier.activeL2];
    let curRecall = String(recallText || '');

    const compose = () => {
        const l5Text = l5Items.length ? `## 总纲（L5）\n${l5Items.map(x => String(x.content || '').trim()).join('\n\n')}` : '';
        const l4Text = l4Items.length ? `## 分卷（L4）\n${l4Items.map(x => String(x.content || '').trim()).join('\n\n')}` : '';
        const l3Text = l3Items.length ? `## 章节（L3）\n${l3Items.map(x => String(x.content || '').trim()).join('\n\n')}` : '';
        const l2Text = l2Items.length ? `## 小结（L2）\n${l2Items.map(x => String(x.content || '').trim()).join('\n\n')}` : '';
        const hasCarryOver = [...l5Items, ...l4Items, ...l3Items, ...l2Items].some(x => x?.isCarryOver);
        const aiTurnCount = chat.slice(0, until ?? chat.length).filter((m, idx) => m && !m.is_user && idx > 0).length;
        const carryHint = hasCarryOver && aiTurnCount <= 3
            ? '【新档续写衔接】以下档案继承自前序存档的既定历史，故事已无缝承接至前档末尾：须直接沿用既有的人物关系、时间线与未解悬念自然续写，勿重置关系或重演已发生桥段。'
            : '';
        const parts = [carryHint, l5Text, l4Text, l3Text, l2Text, curRecall].filter(Boolean);
        const introLine = String(s.prompts?.headerIntro ?? DEFAULT_PROMPTS.headerIntro ?? '').trim();
        const fullText = parts.length ? `<chronos_memory_archive>\n${introLine ? `${introLine}\n\n` : ''}${parts.join('\n\n')}\n</chronos_memory_archive>` : '';
        return { fullText, l5Text, l4Text, l3Text, l2Text };
    };

    let trimmed = false;
    let built = compose();
    while (estimateTokens(built.fullText) > safeCeiling) {
        if (curRecall) {
            curRecall = '';
            trimmed = true;
        } else if (l2Items.length > 1) {
            l2Items.shift();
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
        l5Text: built.l5Text,
        l4Text: built.l4Text,
        l3Text: built.l3Text,
        l2Text: built.l2Text,
        recallText: curRecall,
        trimmed,
        budget: safeCeiling,
        modelContext: maxCtx,
        stats: {
            l5Tokens: estimateTokens(built.l5Text),
            l4Tokens: estimateTokens(built.l4Text),
            l3Tokens: estimateTokens(built.l3Text),
            l2Tokens: estimateTokens(built.l2Text),
            recallTokens: estimateTokens(curRecall),
            totalTokens: estimateTokens(built.fullText),
        },
    };
}

// ── Apply extension prompts to SillyTavern (Zero L1 output rule injection!) ──
async function syncExtensionPrompts({ until, recallText = null } = {}) {
    const ctx = getCtx();
    const s = getSettings();
    if (!ctx?.setExtensionPrompt) return;

    // Always clear legacy output rules slot — v8.0 never intrudes on preset summary prompts!
    ctx.setExtensionPrompt(PROMPT_KEY_OUTPUT, '', 1, 1);

    if (!s.enabled) {
        ctx.setExtensionPrompt(PROMPT_KEY_HEADER, '', 1, 999);
        return;
    }

    const dRec = getChatData().lastRecall || null;
    const effectiveRecall = recallText !== null ? recallText : (s.vectorEnabled ? (dRec?.text || '') : '');
    const header = buildHeaderMemoryPrompt({ until, recallText: effectiveRecall });

    const headerDepth = Number(s.headerDepth ?? 999);
    ctx.setExtensionPrompt(PROMPT_KEY_HEADER, header.fullText, 1, headerDepth, false, 0);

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

    const [l5Tok, l4Tok, l3Tok, l2Tok, recTok, recBodyTok, recSumTok] = await Promise.all([
        countTokens(header.l5Text),
        countTokens(header.l4Text),
        countTokens(header.l3Text),
        countTokens(header.l2Text),
        countTokens(header.recallText),
        countTokens(recBodyText),
        countTokens(recSumText),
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
            l5Tokens: l5Tok,
            l4Tokens: l4Tok,
            l3Tokens: l3Tok,
            l2Tokens: l2Tok,
            recallTokens: recTok,
            recallBodyTokens: recBodyTok,
            recallSummaryTokens: recSumTok,
            recallBodyCount: recBodyCount,
            recallSummaryCount: recSumCount,
            memoryTokens: l5Tok + l4Tok + l3Tok + l2Tok + recTok,
            totalTokens: ctxStats.contextTokens + l5Tok + l4Tok + l3Tok + l2Tok + recTok,
        },
    };
}

// ── Native SillyTavern generate_interceptor: Zero-Duplicate Summary Stripping & Trimming + Vector Recall ──
async function runGenerateInterceptor(chat, _contextSize, _abort, type) {
    const s = getSettings();
    if (!s.enabled) return;
    if (type === 'quiet' || type === 'impersonate') return;

    const d = getChatData();
    const fullChat = getCtx()?.chat || [];
    const { primaryTag } = detectChatSummaryTags(fullChat, s);
    const regen = type === 'swipe' || type === 'regenerate';
    const until = regen && fullChat.length && !fullChat[fullChat.length - 1]?.is_user
        ? fullChat.length - 1
        : fullChat.length;

    const { absorbedL1Floors } = getActiveMemoryHierarchy(d);

    const recentAiIndices = [];
    for (let i = chat.length - 1; i >= 0; i--) {
        if (chat[i] && !chat[i].is_user) recentAiIndices.push(i);
    }
    const latestAiPos = recentAiIndices.length ? recentAiIndices[0] : -1;
    const keepRecentCount = Math.max(1, Number(s.keepRecentFloors ?? 4));
    const keepBodyCount = Math.max(0, Number(s.trimToSummaryDepth ?? 4));
    const extraSumCount = Math.max(0, Number(s.extraSummaryFloors ?? 0));
    const maxSendCount = extraSumCount > 0 ? (keepBodyCount + extraSumCount) : 0;
    const protectedPos = new Set(recentAiIndices.slice(0, keepRecentCount));
    const maxSendPos = maxSendCount > 0 ? new Set(recentAiIndices.slice(0, maxSendCount)) : null;
    const keepBodyPos = keepBodyCount > 0 ? new Set(recentAiIndices.slice(0, keepBodyCount)) : new Set();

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

            let mes = String(msg.mes || '');
            const hit = extractFloorSummary(mes, s, primaryTag);
            const fallbackStored = d.storedSummaries?.[origIdx]?.text || '';
            if (!keepBodyPos.has(i) && (hit || fallbackStored)) {
                // Older visible floor: send summary only
                mes = hit ? hit.raw : fallbackStored;
            } else if (keepBodyPos.has(i) && s.stripSummaryOnSend !== false && i !== latestAiPos && hit) {
                // Full-body floor (except newest 1 AI floor to keep preset format stable): strip redundant summary tag
                mes = stripSummaryFromText(mes, s, primaryTag);
            }
            msg.mes = mes.trim();
        }
    }

    if (toRemove.size) {
        for (let i = chat.length - 1; i >= 0; i--) {
            if (toRemove.has(i)) chat.splice(i, 1);
        }
    }

    if (s.autoHideSummarized) {
        try { await syncLocalHiddenFloors(); } catch (_) { /* ignore */ }
    }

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
                items: res.items.map(it => ({ floor: it.floor, mode: it.mode, score: Number(it.score.toFixed(3)), preview: it.text.slice(0, 120), fullText: it.text })),
            };
        } catch (err) {
            console.warn('[ChronosNote] Vector recall error:', err);
        }
    }

    await syncExtensionPrompts({ until, recallText });
}

// ── Layer 2: Generate & Commit MOM 阶段小结 ──
async function generateLayer2({ floorIndices, directFromBody = false, signal = null }) {
    const ctx = getCtx();
    const s = getSettings();
    const d = getChatData();
    const chat = ctx?.chat || [];
    if (!floorIndices?.length) throw new Error('没有可凝缩的楼层范围');

    const { primaryTag } = detectChatSummaryTags(chat, s);
    const sorted = [...floorIndices].sort((a, b) => a - b);
    const materials = [];
    for (const idx of sorted) {
        const m = chat[idx];
        if (!m || m.is_user) continue;
        const prevUser = idx > 0 && chat[idx - 1]?.is_user ? extractBodyWithoutTags(chat[idx - 1].mes, s, primaryTag) : '';
        if (directFromBody) {
            const body = extractBodyWithoutTags(m.mes, s, primaryTag);
            materials.push(`### 第 ${idx} 楼\n${prevUser ? `[{{user}}]: ${prevUser.slice(0, 400)}\n` : ''}[剧情正文]:\n${body}`);
        } else {
            const hit = extractFloorSummary(m.mes, s, primaryTag);
            const sum = hit ? hit.inner : stripDisplayXml(d.storedSummaries?.[idx]?.text || '');
            if (sum) materials.push(`### 第 ${idx} 楼\n${sum}`);
            else materials.push(`### 第 ${idx} 楼（无摘要，取正文）\n${extractBodyWithoutTags(m.mes, s, primaryTag).slice(0, 1200)}`);
        }
    }
    if (!materials.length) throw new Error('所选范围内没有可用的助手楼层内容');

    const userPrompt = `以下为第 ${sorted[0]} 楼至第 ${sorted[sorted.length - 1]} 楼（共 ${materials.length} 轮）的单楼记录，请严格按要求凝缩为 <chronos_L2>：\n\n${materials.join('\n\n')}`;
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
        title: fields.title || `章节 ${d.l3.length + 1}`,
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
        title: fields.title || `分卷 ${(d.l4?.length || 0) + 1}`,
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

// ── Layer 5: Merge multiple L4s into 总纲 ──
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
        title: fields.title || `总纲 ${(d.l5?.length || 0) + 1}`,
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

// ── Backfill missing floor summaries ──
async function backfillFloors({ floorIndices, writeBackToMessage = false, onProgress }) {
    const ctx = getCtx();
    const s = getSettings();
    const d = getChatData();
    const chat = ctx?.chat || [];
    const { primaryTag } = detectChatSummaryTags(chat, s);
    const sorted = [...floorIndices].sort((a, b) => a - b);

    pushUndo(`补摘 ${sorted.length} 楼`);
    let done = 0;
    for (const idx of sorted) {
        const m = chat[idx];
        if (!m || m.is_user) continue;
        const sysPrompt = s.prompts.backfillPrompt || DEFAULT_PROMPTS.backfillPrompt;
        const prevUser = idx > 0 && chat[idx - 1]?.is_user ? extractBodyWithoutTags(chat[idx - 1].mes, s, primaryTag) : '';
        const body = extractBodyWithoutTags(m.mes, s, primaryTag);
        const userPrompt = `第 ${idx} 楼聊天内容：\n${prevUser ? `[{{user}}]: ${prevUser}\n\n` : ''}[正文]:\n${body}`;

        const rawOut = await callLLM({ systemPrompt: sysPrompt, userPrompt, maxTokens: 1500 });
        const hit = extractFloorSummary(rawOut, s, '摘要');
        const summaryText = hit ? hit.raw : `<摘要>\n${rawOut.trim()}\n</摘要>`;

        if (writeBackToMessage) {
            m.mes = `${String(m.mes || '').trim()}\n\n${summaryText}`;
            await ctx?.saveChat?.();
        } else {
            d.storedSummaries[idx] = {
                text: summaryText,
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

// ── Hide / Unhide summarized floors ──
async function syncLocalHiddenFloors({ reload = false } = {}) {
    const ctx = getCtx();
    const s = getSettings();
    const d = getChatData();
    if (!ctx || !s.enabled || !s.autoHideSummarized) return 0;
    const chat = ctx.chat || [];
    if (!chat.length) return 0;

    const { absorbedL1Floors } = getActiveMemoryHierarchy(d);
    const hasHigherMemory = (d.l2?.length || 0) + (d.l3?.length || 0) + (d.l4?.length || 0) + (d.l5?.length || 0) > 0;

    const visAiIdx = [];
    for (let i = 0; i < chat.length; i++) {
        if (chat[i] && !chat[i].is_user && !chat[i].is_system) visAiIdx.push(i);
    }
    if (!visAiIdx.length) return 0;

    const keepRecentCount = Math.max(1, Number(s.keepRecentFloors ?? 4));
    const keepBodyCount = Math.max(0, Number(s.trimToSummaryDepth ?? 4));
    const extraSumCount = Math.max(0, Number(s.extraSummaryFloors ?? 0));
    const maxSendCount = extraSumCount > 0 ? (keepBodyCount + extraSumCount) : 0;

    const protectedSet = new Set(visAiIdx.slice(-keepRecentCount));
    const maxSendSet = maxSendCount > 0 ? new Set(visAiIdx.slice(-maxSendCount)) : null;

    let hiddenCount = 0;
    const markHidden = (idx) => {
        if (!chat[idx] || chat[idx].is_system) return;
        chat[idx].is_system = true;
        hiddenCount++;
        try {
            const el = document.querySelector(`#chat .mes[mesid="${idx}"]`);
            if (el) el.setAttribute('is_system', 'true');
        } catch (_) { /* ignore */ }
    };

    for (const idx of visAiIdx) {
        const outOfWindow = maxSendSet && !maxSendSet.has(idx);
        const skippedAbsorbed = s.skipSummarizedFloors && absorbedL1Floors.has(idx) && !protectedSet.has(idx) && hasHigherMemory;
        if (!outOfWindow && !skippedAbsorbed) continue;
        markHidden(idx);
    }

    let maxHiddenAiIdx = -1;
    for (let i = chat.length - 1; i >= 0; i--) {
        if (chat[i] && !chat[i].is_user && chat[i].is_system) {
            maxHiddenAiIdx = i;
            break;
        }
    }
    if (maxHiddenAiIdx > 0) {
        for (let u = 0; u < maxHiddenAiIdx; u++) {
            if (chat[u]?.is_user && !chat[u].is_system) markHidden(u);
        }
    }

    if (hiddenCount > 0) {
        try { await ctx.saveChat?.(); } catch (_) { /* ignore */ }
        if (reload) {
            try { if (typeof ctx.reloadCurrentChat === 'function') await ctx.reloadCurrentChat(); } catch (_) { /* ignore */ }
        }
    }
    return hiddenCount;
}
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
        : aiIndices.slice(-1));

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
    }
    let maxHidAi = -1;
    for (let i = chat.length - 1; i >= 0; i--) {
        if (chat[i] && !chat[i].is_user && chat[i].is_system) { maxHidAi = i; break; }
    }
    if (maxHidAi > 0) {
        for (let u = 0; u < maxHidAi; u++) {
            if (chat[u]?.is_user && !chat[u].is_system) {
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
        if (s.autoHideSummarized) {
            try { await syncLocalHiddenFloors(); } catch (e) { console.warn('[ChronosNote] auto hide sync:', e); }
        }
        if (s.vectorEnabled && s.vectorAutoIndex) {
            try { await buildOrUpdateVectorIndex(); } catch (e) { console.warn('[ChronosNote] auto vector index:', e); }
        }
        if (s.autoSummarize) {
            const dCur = getChatData();
            const hasPendingDraft = (lvl, idSet) => (dCur.drafts || []).some(dr => {
                if (!dr || dr.level !== lvl) return false;
                const p = dr.payload || {};
                const srcList = lvl === 'L2' ? p.floors : (lvl === 'L3' ? p.sourceL2Ids : (lvl === 'L4' ? p.sourceL3Ids : p.sourceL4Ids));
                return Array.isArray(srcList) && srcList.some(x => idSet.has(x));
            });

            let info = inspectChatFloors();
            const l2Need = Math.max(2, Number(s.l2Threshold ?? 10));
            if (info.eligibleForL2.length >= l2Need) {
                const batch = info.eligibleForL2.slice(0, l2Need).map(f => f.index);
                if (!hasPendingDraft('L2', new Set(batch))) {
                    onNotify?.(`已达阈值，开始自动总结 L2 小结（${batch.length} 条单楼摘要）…`, 'info');
                    try {
                        const res = await generateLayer2({ floorIndices: batch });
                        onNotify?.(res?.saved ? '自动总结完成：已保存 L2 小结' : '已生成 L2 草稿，请前往「记忆」确认', 'success');
                    } catch (e) {
                        onNotify?.(`自动总结 L2 失败：${e?.message || e}`, 'error');
                        throw e;
                    }
                    info = inspectChatFloors();
                }
            }
            const l3Need = Math.max(2, Number(s.l3Threshold ?? 6));
            if (info.unmergedL2.length >= l3Need) {
                const l3Batch = info.unmergedL2.slice(0, l3Need).map(x => x.id);
                if (!hasPendingDraft('L3', new Set(l3Batch))) {
                    onNotify?.(`已达阈值，开始自动合并 L3 章节（${l3Need} 条 L2）…`, 'info');
                    try {
                        const res = await generateLayer3({ l2Ids: l3Batch });
                        onNotify?.(res?.saved ? '自动总结完成：已保存 L3 章节' : '已生成 L3 草稿，请前往「记忆」确认', 'success');
                    } catch (e) {
                        onNotify?.(`自动总结 L3 失败：${e?.message || e}`, 'error');
                        throw e;
                    }
                    info = inspectChatFloors();
                }
            }
            const l4Need = Math.max(2, Number(s.l4Threshold ?? 3));
            if (info.unmergedL3.length >= l4Need) {
                const l4Batch = info.unmergedL3.slice(0, l4Need).map(x => x.id);
                if (!hasPendingDraft('L4', new Set(l4Batch))) {
                    onNotify?.(`已达阈值，开始自动压缩 L4 分卷（${l4Need} 条 L3）…`, 'info');
                    try {
                        const res = await generateLayer4({ l3Ids: l4Batch });
                        onNotify?.(res?.saved ? '自动总结完成：已保存 L4 分卷' : '已生成 L4 草稿，请前往「记忆」确认', 'success');
                    } catch (e) {
                        onNotify?.(`自动总结 L4 失败：${e?.message || e}`, 'error');
                        throw e;
                    }
                    info = inspectChatFloors();
                }
            }
            const l5Need = Math.max(2, Number(s.l5Threshold ?? 3));
            if (info.unmergedL4.length >= l5Need) {
                const l5Batch = info.unmergedL4.slice(0, l5Need).map(x => x.id);
                if (!hasPendingDraft('L5', new Set(l5Batch))) {
                    onNotify?.(`已达阈值，开始自动提炼 L5 总纲（${l5Need} 条 L4）…`, 'info');
                    try {
                        const res = await generateLayer5({ l4Ids: l5Batch });
                        onNotify?.(res?.saved ? '自动总结完成：已保存 L5 总纲' : '已生成 L5 草稿，请前往「记忆」确认', 'success');
                    } catch (e) {
                        onNotify?.(`自动总结 L5 失败：${e?.message || e}`, 'error');
                        throw e;
                    }
                }
            }
        }
    } finally {
        _autoRunning = false;
    }
}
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
function buildCarryOverSnapshot(name = '', opts = {}) {
    const ctx = getCtx();
    const d = getChatData();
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

    const carryL1Count = Math.max(0, Number(opts.carryL1Count || 0));
    if (carryL1Count > 0) {
        const info = inspectChatFloors();
        const recentL1 = info.floors
            .filter(f => f.role === 'assistant' && f.hasSummary && !f.absorbedTier)
            .slice(-carryL1Count);
        if (recentL1.length) {
            const firstSer = recentL1[0].fields?.serial || `#${recentL1[0].index}`;
            const lastSer = recentL1[recentL1.length - 1].fields?.serial || `#${recentL1[recentL1.length - 1].index}`;
            const combined = recentL1.map(f => f.summaryInner || f.summaryRaw).join('\n\n');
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

    const charName = ctx?.name2 || '当前角色';
    return {
        id: `co_${Date.now()}`,
        name: String(name || '').trim() || `${charName} · ${new Date().toLocaleDateString()}`,
        createdAt: Date.now(),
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
function matchFloorsByRange(rangeStr, info = inspectChatFloors()) {
    const s = String(rangeStr || '').trim();
    if (!s) return [];
    const aiFloors = info.floors.filter(f => f.role === 'assistant');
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
        return aiFloors.slice(Math.max(0, a - 1), b).map(f => f.index);
    }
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
async function syncParentAfterChildEdit(childLevel, childId) {
    const d = getChatData();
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
    const usr = `【已修改的下级记忆 ${childLevel}：${childItem.title}】\n${childItem.content}\n\n【需要同步更新的上级总结 ${parentLevel}：${parentItem.title}】\n${parentItem.content}`;
    const updated = await callLLM({ systemPrompt: sys, userPrompt: usr });
    if (updated) {
        pushUndo(`同步更新 ${parentLevel}：${parentItem.title}`);
        parentItem.content = updated.trim();
        await saveChatData();
        await syncExtensionPrompts();
    }
    return parentItem;
}
async function pruneMemoryForDeletedFloors() {
    const ctx = getCtx();
    const d = getChatData();
    const chatLen = Array.isArray(ctx?.chat) ? ctx.chat.length : 0;
    const maxIdx = chatLen - 1;

    const badL2 = (d.l2 || []).filter(x => !x.isCarryOver && ((Number.isFinite(x.floorEnd) && x.floorEnd > maxIdx) || (Array.isArray(x.floors) && x.floors.some(fi => fi > maxIdx))));
    const badL2Ids = new Set(badL2.map(x => x.id));

    const badL3 = (d.l3 || []).filter(x => !x.isCarryOver && ((Number.isFinite(x.floorEnd) && x.floorEnd > maxIdx) || (Array.isArray(x.sourceL2Ids) && x.sourceL2Ids.some(id => badL2Ids.has(id)))));
    const badL3Ids = new Set(badL3.map(x => x.id));

    const badL4 = (d.l4 || []).filter(x => !x.isCarryOver && ((Number.isFinite(x.floorEnd) && x.floorEnd > maxIdx) || (Array.isArray(x.sourceL3Ids) && x.sourceL3Ids.some(id => badL3Ids.has(id)))));
    const badL4Ids = new Set(badL4.map(x => x.id));

    const badL5 = (d.l5 || []).filter(x => !x.isCarryOver && ((Number.isFinite(x.floorEnd) && x.floorEnd > maxIdx) || (Array.isArray(x.sourceL4Ids) && x.sourceL4Ids.some(id => badL4Ids.has(id)))));
    const badL5Ids = new Set(badL5.map(x => x.id));

    const badDrafts = (d.drafts || []).filter(dr => Number.isFinite(dr?.payload?.floorEnd) && dr.payload.floorEnd > maxIdx);
    const badStoredKeys = Object.keys(d.storedSummaries || {}).filter(k => Number(k) > maxIdx);

    const totalRemoved = badL2.length + badL3.length + badL4.length + badL5.length + badDrafts.length + badStoredKeys.length;
    if (!totalRemoved) return 0;

    pushUndo(`删除楼层自动清理 ${totalRemoved} 条关联记忆`);

    if (badL2Ids.size) d.l2 = (d.l2 || []).filter(x => !badL2Ids.has(x.id));
    if (badL3Ids.size) {
        d.l3 = (d.l3 || []).filter(x => !badL3Ids.has(x.id));
        for (const x of (d.l2 || [])) { if (badL3Ids.has(x.mergedIntoL3)) x.mergedIntoL3 = null; }
    }
    if (badL4Ids.size) {
        d.l4 = (d.l4 || []).filter(x => !badL4Ids.has(x.id));
        for (const x of (d.l3 || [])) { if (badL4Ids.has(x.mergedIntoL4)) x.mergedIntoL4 = null; }
    }
    if (badL5Ids.size) {
        d.l5 = (d.l5 || []).filter(x => !badL5Ids.has(x.id));
        for (const x of (d.l4 || [])) { if (badL5Ids.has(x.mergedIntoL5)) x.mergedIntoL5 = null; }
    }
    if (badDrafts.length) {
        const badDraftIds = new Set(badDrafts.map(x => x.id));
        d.drafts = (d.drafts || []).filter(x => !badDraftIds.has(x.id));
    }
    for (const k of badStoredKeys) delete d.storedSummaries[k];

    await saveChatData();
    await syncExtensionPrompts();
    return totalRemoved;
}

// === src/ui.js ===
let activeTab = 'overview';     // 'overview' | 'memory' | 'settings'
let weekOffset = 0;
let memoryView = 'desk';        // 'desk' | 'floors' | 'drafts'
let summaryPage = 1;
let unmergedL1Page = 1;
let deskPanel = '';             // '' | 'manual' | 'visibility' | 'import'
let editingLayer = null;        // { level, id } | null
let tierFilter = 'overview';    // 'overview' | 'L1' | 'L2' | 'L3' | 'L4' | 'L5'
let tierSubFilter = 'active';   // 'active' | 'folded' | 'missing'
const SVG_CHEV_R = '<svg class="cn-svg cn-svg-chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 2.5L8 6L4.5 9.5"/></svg>';
const SVG_CHEV_UD = '<svg class="cn-svg cn-svg-ud" viewBox="0 0 12 14" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.2 5L6 2.2L8.8 5M3.2 9L6 11.8L8.8 9"/></svg>';
const SVG_REFRESH = '<svg class="cn-svg" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.4 7a4.4 4.4 0 1 1-1.15-2.95"/><path d="M11.4 2.6v2.2H9.2"/></svg>';
const SVG_ACT_SUM = '<svg class="cn-svg cn-tile-svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2.2l1.3 3.3 3.3 1.3-3.3 1.3L8 11.4l-1.3-3.3-3.3-1.3 3.3-1.3z"/><path d="M12.5 11.2l.5 1.3 1.3.5-1.3.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z"/></svg>';
const SVG_ACT_IMP = '<svg class="cn-svg cn-tile-svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5.5h9.5m-2.5-2.5l2.5 2.5-2.5 2.5"/><path d="M13 10.5H3.5m2.5-2.5l-2.5 2.5 2.5 2.5"/></svg>';
const SVG_ACT_VIS = '<svg class="cn-svg cn-tile-svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.8 8s2.4-4 6.2-4 6.2 4 6.2 4-2.4 4-6.2 4-6.2-4-6.2-4z"/><circle cx="8" cy="8" r="1.8"/></svg>';
const SVG_ACT_DRF = '<svg class="cn-svg cn-tile-svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 2.5H4.5a1.5 1.5 0 0 0-1.5 1.5v8a1.5 1.5 0 0 0 1.5 1.5h7a1.5 1.5 0 0 0 1.5-1.5V6l-3.5-3.5z"/><path d="M9.5 2.5V6H13"/><path d="M5.5 9h5M5.5 11.2h3.2"/></svg>';
const SVG_CALIB = '<svg class="cn-svg" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><circle cx="3" cy="7" r="1.15"/><circle cx="7" cy="7" r="1.15"/><circle cx="11" cy="7" r="1.15"/></svg>';

let activeRecallIdx = -1;
let coPanelMode = ''; // '' | 'export' | 'import'
let coSelectedSnapId = '';
const nestedPageMap = {};
const openDetailsSet = new Set();
let manualTier = 'L2';          // 'L2' | 'L3' | 'L4' | 'L5'
let manualScope = 'since_last'; // 'since_last' | 'count' | 'range'
let busyStatus = '';
let bgTask = null; // { label, status: 'running'|'error'|'aborted', errorMsg, retryPayload }
let bgAbortCtrl = null;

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

function parseIsoDayNum(isoStr) {
    const m = /^(\d+)-(\d+)-(\d+)$/.exec(String(isoStr || ''));
    if (!m) return null;
    return Math.floor(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) / 86400000);
}

function dayNumToDate(n) {
    const dt = new Date(n * 86400000);
    return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate(), n };
}

let memMenuOpen = false;
let activePromptKey = '';
function computeStoryMetrics(info) {
    const ctx = getCtx();
    const chat = ctx?.chat || [];
    let aiCount = 0;
    let bodyChars = 0;
    for (const msg of chat) {
        if (!msg) continue;
        if (!msg.is_user && !msg.is_system) aiCount++;
        const raw = String(msg.mes || '');
        const clean = raw
            .replace(/<meow_FM>[\s\S]*?<\/meow_FM>/gi, '')
            .replace(/<(?:thinking|thought|completion_check)[^>]*>[\s\S]*?<\/(?:thinking|thought|completion_check)>/gi, '')
            .replace(/<[^>]+>/g, '')
            .replace(/\s+/g, '');
        bodyChars += clean.length;
    }
    let dayText = '';
    const dayNums = [];
    for (const f of (info?.floors || [])) {
        const tm = String(f.fields?.time || '');
        const m = /(\d{4})[.\-/年](\d{1,2})[.\-/月](\d{1,2})/.exec(tm);
        if (m) {
            const dn = parseIsoDayNum(`${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`);
            if (dn != null) dayNums.push(dn);
        }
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

function renderTopMilestoneHeatmapCard(info, d, heatmap) {
    const metrics = computeStoryMetrics(info);
    const legItems = [
        heatmap.fullCount > 0 ? `<span><i class="hm-sw body"></i><em>发整楼 (${heatmap.fullCount})</em></span>` : '',
        heatmap.sumOnlyCount > 0 ? `<span><i class="hm-sw sumonly"></i><em>仅发摘要 (${heatmap.sumOnlyCount})</em></span>` : '',
        heatmap.hidCount > 0 ? `<span><i class="hm-sw hid"></i><em>已隐藏 (${heatmap.hidCount})</em></span>` : '',
        heatmap.visMissCount > 0 ? `<span><i class="hm-sw miss"></i><em>无摘要 (${heatmap.visMissCount})</em></span>` : '',
    ].filter(Boolean).join('');
    const note = `共 ${info.aiCount} 层 · 隐藏 ${heatmap.hidCount} 层${heatmap.bucketSize > 1 ? ` · 每格 ${heatmap.bucketSize} 层` : ''}`;
    return `<section class="cn-ios-sec">
      <div class="cn-ios-hd">
        <span>AI 楼层分布</span>
        <span class="cn-ios-hd-meta">${esc(note)}</span>
      </div>
      <div class="cn-ios-group cn-hm-group">
        ${metrics.length ? `<div class="cn-dos-metrics">${metrics.map(m => `<span>${esc(m)}</span>`).join('<i class="cn-dos-sep" aria-hidden="true">·</i>')}</div>` : ''}
        <div class="cn-bar cn-bar-v633">${heatmap.html}</div>
        ${legItems ? `<div class="cn-legend cn-legend-v633">${legItems}</div>` : ''}
      </div>
    </section>`;
}

function applyTypographyVars() {
    const isApple = getSettings().fontMode === 'apple';
    document.documentElement?.classList.toggle('cn-font-apple', isApple);
    document.getElementById('cn-drawer')?.classList.toggle('cn-font-apple', isApple);
}
function renderChatDecorations() {
    applyTypographyVars();
    const ctx = getCtx();
    const s = getSettings();
    const d = getChatData();
    if (!ctx || !s.enabled) return;
    const chat = ctx.chat || [];
    const showCard = Boolean(s.showInlineSummaryCard);
    const { primaryTag } = showCard ? detectChatSummaryTags(chat, s) : { primaryTag: '' };

    const mesNodes = document.querySelectorAll('#chat .mes');
    for (const mes of mesNodes) {
        const idx = Number(mes.getAttribute('mesid'));
        if (!Number.isFinite(idx) || !chat[idx] || chat[idx].is_user) continue;
        const mesText = mes.querySelector('.mes_text');
        if (!mesText) continue;

        const raw = String(chat[idx].mes || '');
        const msgSig = sig(raw) + `|card:${showCard ? 1 : 0}|tag:${s.includeTags || ''}|${primaryTag}`;
        if (mesText.dataset.cnRenderedSig === msgSig) continue;

        for (const el of mesText.querySelectorAll('.cn-inline-wrap')) {
            el.remove();
        }
        if (showCard) {
            const hit = extractFloorSummary(raw, s, primaryTag);
            const stored = d.storedSummaries?.[idx];
            const summaryFields = hit ? hit.fields : (stored?.text ? parseFlexibleSummary(stripDisplayXml(stored.text)) : null);
            const hasSumBody = Boolean(summaryFields && (
                (summaryFields.summary && summaryFields.summary.trim() !== '无') ||
                (summaryFields.plot && summaryFields.plot.trim() !== '无') ||
                (summaryFields.timeline && summaryFields.timeline.trim() !== '无')
            ));
            if (hasSumBody && !mesText.querySelector('.meow-fm-ghost')) {
                let aiSeq = 0;
                for (let k = 0; k <= idx; k++) { if (chat[k] && !chat[k].is_user) aiSeq++; }
                const fallbackSerial = `No.${String(Math.max(1, aiSeq)).padStart(3, '0')}`;
                const wrap = document.createElement('div');
                wrap.className = 'cn-inline-wrap';
                wrap.innerHTML = renderSummaryCardHtml(summaryFields, {
                    compact: chat.length - 1 - idx > 5,
                    detKey: String(idx),
                    openSet: openDetailsSet,
                    fallbackSerial,
                });
                mesText.appendChild(wrap);
            }
        }
        mesText.dataset.cnRenderedSig = msgSig;
    }
}

// ═══════════════════════════════════════════════════════════════════════
// 2. Overview Tab — Koan Epigraph + Week/Month Calendar + Model Input Tokens
// ═══════════════════════════════════════════════════════════════════════
function renderAdaptiveHeatmap(info, d) {
    const s = getSettings();
    const aiFloors = info.floors.filter(f => f.role === 'assistant');
    const total = aiFloors.length;
    if (!total) {
        return { html: '<span class="cn-muted">暂无楼层</span>', bucketSize: 1, fullCount: 0, sumOnlyCount: 0, hidCount: 0, visMissCount: 0 };
    }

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
        if (f.isHidden) return 'hid';
        if (maxSendSet && !maxSendSet.has(f.index)) return 'hid';
        if (s.skipSummarizedFloors && f.absorbedTier && !protectedSet.has(f.index) && hasHigherMemory) return 'hid';
        if (!f.hasSummary && !f.absorbedTier) return 'miss';
        if (keepBodySet.has(f.index)) return 'body';
        return 'sumonly';
    };

    const kinds = aiFloors.map(f => ({ f, kind: classify(f) }));
    const fullCount = kinds.filter(x => x.kind === 'body').length;
    const sumOnlyCount = kinds.filter(x => x.kind === 'sumonly').length;
    const hidCount = kinds.filter(x => x.kind === 'hid').length;
    const visMissCount = kinds.filter(x => x.kind === 'miss').length;

    let bucketSize = 1;
    if (total > 1200) bucketSize = 20;
    else if (total > 500) bucketSize = 10;
    else if (total > 120) bucketSize = 5;

    const lblMap = {
        body: '发整楼（正文+摘要）',
        sumonly: '仅发摘要（正文已裁）',
        hid: '已隐藏（本地同步）',
        miss: '无摘要',
    };

    const cells = [];
    for (let i = 0; i < total; i += bucketSize) {
        const group = kinds.slice(i, i + bucketSize);
        const first = group[0].f;
        const last = group[group.length - 1].f;
        const ks = group.map(x => x.kind);
        const cls = ks.includes('body') ? 'body'
            : ks.includes('sumonly') ? 'sumonly'
            : ks.includes('miss') ? 'miss'
            : 'hid';
        const title = bucketSize === 1
            ? `第 ${first.index} 楼 · ${lblMap[group[0].kind]}`
            : `第 ${first.index}–${last.index} 楼 · 共 ${group.length} 层`;
        cells.push(`<span class="cn-bar-cell-v633 ${cls}" title="${esc(title)}" data-cn-act="jump-floor:${first.index}"></span>`);
    }
    return { html: cells.join(''), bucketSize, fullCount, sumOnlyCount, hidCount, visMissCount };
}

function renderProgressCard(info, hier, d, s) {
    const unmergedL1 = info.floors.filter(f => f.role === 'assistant' && f.hasSummary && !f.absorbedTier).length;
    const l2Th = Math.max(2, Number(s.l2Threshold || 10));
    const l3Th = Math.max(2, Number(s.l3Threshold || 6));
    const l4Th = Math.max(2, Number(s.l4Threshold || 3));
    const l5Th = Math.max(2, Number(s.l5Threshold || 3));

    const rows = [
        { tag: 'L2', cls: 't1', lbl: '小结', cur: unmergedL1, max: l2Th, unit: '层' },
    ];
    if ((d.l2 || []).length > 0) rows.push({ tag: 'L3', cls: 't2', lbl: '章节', cur: hier.activeL2.length, max: l3Th, unit: '段' });
    if ((d.l3 || []).length > 0) rows.push({ tag: 'L4', cls: 't3', lbl: '分卷', cur: hier.activeL3.length, max: l4Th, unit: '章' });
    if ((d.l4 || []).length > 0) rows.push({ tag: 'L5', cls: 't4', lbl: '总纲', cur: hier.activeL4.length, max: l5Th, unit: '卷' });

    const modeHint = s.autoSummarize ? '自动总结' : '手动总结';
    return `<section class="cn-ios-sec">
      <div class="cn-ios-hd">
        <span>归纳进度</span>
        <span class="cn-ios-hd-meta">${modeHint}</span>
      </div>
      <div class="cn-ios-group cn-prog-group">
        ${rows.map(r => {
            const pct = Math.min(100, Math.round((r.cur / r.max) * 100));
            const ready = r.cur >= r.max;
            const remain = Math.max(0, r.max - r.cur);
            const barHtml = r.max <= 16
                ? `<div class="cn-prog-ticks ${r.cls}">${Array.from({ length: r.max }, (_, i) => `<i class="${i < r.cur ? 'on' : ''}"></i>`).join('')}</div>`
                : `<div class="cn-prog-track ${r.cls}"><i style="width:${pct}%"></i></div>`;
            return `<div class="cn-prog-row${ready ? ' ready' : ''}">
              <div class="cn-prog-top">
                <span class="cn-prog-l">
                  <span class="cn-prog-badge ${r.cls}">${r.tag}</span>
                  <span class="cn-prog-lbl">${r.lbl}</span>
                  <span class="cn-prog-sub">${ready ? '已达阈值' : `还差 ${remain} ${r.unit}`}</span>
                </span>
                <span class="cn-prog-val"><b>${r.cur}</b><small>/ ${r.max} ${r.unit}</small></span>
              </div>
              ${barHtml}
            </div>`;
        }).join('')}
      </div>
    </section>`;
}

function renderOverviewTab() {
    const s = getSettings();
    const d = getChatData();
    const info = inspectChatFloors();
    const hier = getActiveMemoryHierarchy(d);
    const ctx = getCtx();

    const headerSnap = buildHeaderMemoryPrompt();
    const liveCtx = computeContextTokenStats();
    const saved = d.lastInjection?.stats || {};
    const l5Tok = Number(saved.l5Tokens ?? headerSnap.stats.l5Tokens ?? 0);
    const l4Tok = Number(saved.l4Tokens ?? headerSnap.stats.l4Tokens ?? 0);
    const l3Tok = Number(saved.l3Tokens ?? headerSnap.stats.l3Tokens ?? 0);
    const l2Tok = Number(saved.l2Tokens ?? headerSnap.stats.l2Tokens ?? 0);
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
    const ctxTok = Number(liveCtx.contextTokens || 0);
    const l1Tok = Number(liveCtx.l1Tokens || 0);

    // Use real captured full prompt tokens (System + Preset + Char + WorldInfo + Chat + Memory) when available
    const memAndPromptTok = l5Tok + l4Tok + l3Tok + l2Tok + recTok;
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

    return `
      ${(info.aiCount > 0 && info.hasSummary === 0) ? `<div class="cn-warn">暂未在正文中识别到预设摘要标签，可前往「设置 → 预设摘要识别」手动指定。</div>` : ''}

      <section class="cn-ios-sec">
        <div class="cn-ios-hd">
          <span>本轮插件注入</span>
          <button type="button" class="cn-ios-hd-btn cn-hd-ico" data-cn-act="refresh-tokens" aria-label="刷新" title="刷新">${SVG_REFRESH}</button>
        </div>
        <div class="cn-ios-group cn-tok-group">
        ${(() => {
            const sumAllTok = l1Tok + l2Tok + l3Tok + l4Tok + l5Tok;
            const pluginTotalTok = sumAllTok + recTok;
            const shareOf = n => (pluginTotalTok > 0 ? Math.round((Number(n || 0) / pluginTotalTok) * 100) : 0);
            const rawPct = n => (pluginTotalTok > 0 ? ((Number(n || 0) / pluginTotalTok) * 100).toFixed(2) : '0');

            const segs = [
                { k: 'sum', cls: 's1', lbl: '分级记忆', tok: sumAllTok },
                { k: 'vec', cls: 's4', lbl: '向量召回', tok: recTok },
            ];

            return `
          <div class="cn-tok-top">
            <div class="cn-tok-hero-num"><b>${pluginTotalTok.toLocaleString()}</b><span>/ ${headerSnap.budget.toLocaleString()} Tokens</span></div>
          </div>
          <div class="cn-ios-bar" aria-label="插件注入占比">
            ${segs.filter(x => x.tok > 0).map(x => `<span class="cn-ios-seg ${x.cls}" style="width:${rawPct(x.tok)}%" title="${x.lbl} ${x.tok.toLocaleString()} (${shareOf(x.tok)}%)"></span>`).join('')}
          </div>
          <div class="cn-tok-leg2">
            ${segs.map(x => `<div class="cn-tok-leg-it">
              <span class="cn-tok-leg-l"><i class="cn-tok-dot ${x.cls}"></i>${x.lbl}</span>
              <span class="cn-tok-leg-r"><b>${x.tok.toLocaleString()}</b></span>
            </div>`).join('')}
          </div>
          ${headerSnap.trimmed ? `<div class="cn-tok-trim-note">已触发上限保护，部分较早记忆已按优先级整条退让</div>` : ''}
          `;
        })()}
        </div>
        ${(() => {
            const realU = d.lastRealUsage || null;
            const realIn = Number(realU?.promptTokens || apiPromptTok || 0);
            const realOut = Number(realU?.completionTokens || 0);
            if (!(realIn > 0)) return '';
            const sumAllTok = l1Tok + l2Tok + l3Tok + l4Tok + l5Tok;
            const pluginTotalTok = sumAllTok + recTok;
            const pct = ((pluginTotalTok / realIn) * 100).toFixed(1);
            return `<div class="cn-ios-ft-note">本轮总输入 ${realIn.toLocaleString()}${realOut > 0 ? ` · 输出 ${realOut.toLocaleString()}` : ''} · 插件占 ${pct}%</div>`;
        })()}
      </section>
      ${(() => {
          const rawRecItems = Array.isArray(d.lastRecall?.items) ? d.lastRecall.items : [];
          if (!rawRecItems.length) return '';
          const floorByIdx = new Map(info.floors.map(f => [f.index, f]));
          const stripPromptShell = (txt) => String(txt || '')
              .replace(/^\s*【第\s*\d+\s*楼[^】]*】\s*/gm, '')
              .replace(/<\/?meow_FM\s*>/gi, '')
              .trim();
          const rows = rawRecItems.map((it, idx) => {
              const fl = floorByIdx.get(it.floor);
              const ser = fl?.fields?.serial || '';
              const tit = fl?.fields?.title || fl?.fields?.scene || '';
              const isBody = it.mode === 'body';
              const badgeTxt = fl?.summarySeq ? `#${fl.summarySeq}` : (ser || `${it.floor}楼`);
              const titleTxt = tit || `第 ${it.floor} 楼`;
              const rawFull = isBody
                  ? (fl?.bodyText || it.fullText || fl?.raw || it.preview || '')
                  : (fl?.summaryRaw || it.fullText || it.preview || '');
              const fullTxt = stripPromptShell(rawFull);
              const isOpen = activeRecallIdx === idx;
              let expandedHtml = '';
              if (isOpen) {
                  if (!isBody) {
                      const sumFields = fl?.fields || parseStructuredBlock(fullTxt);
                      expandedHtml = `<div class="cn-rec-full cn-rec-sum-body">${renderJournalSummaryBody(sumFields, fullTxt)}</div>`;
                  } else {
                      const paras = String(fullTxt || '').split(/\n+/).map(p => p.trim()).filter(Boolean);
                      const previewParas = paras.slice(0, 6);
                      const charCnt = String(fullTxt || '').replace(/\s+/g, '').length;
                      const needFade = charCnt > 140 || paras.length > 2;
                      expandedHtml = `<div class="cn-rec-full cn-rec-prose">
                        <div class="${needFade ? 'cn-rec-prose-fade' : ''}">${previewParas.length ? previewParas.map(p => `<p>${esc(p)}</p>`).join('') : `<p>${esc(fullTxt)}</p>`}</div>
                        <div class="cn-rec-prose-meta">已注入完整正文 · 约 ${charCnt.toLocaleString()} 字</div>
                      </div>`;
                  }
              }
              return `<div class="cn-rec-item${isOpen ? ' open' : ''}">
                <button type="button" class="cn-rec-btn" data-cn-act="rec-open:${idx}">
                  <div class="cn-rec-hd">
                    <span class="cn-rec-l">
                      <span class="cn-tier-pill cn-rec-ser">${esc(badgeTxt)}</span>
                      <span class="cn-rec-title">${esc(titleTxt)}</span>
                    </span>
                    <span class="cn-rec-meta-txt${isBody ? ' is-body' : ''}">${isBody ? '正文' : '摘要'}${SVG_CHEV_R}</span>
                  </div>
                </button>
                ${expandedHtml}
              </div>`;
          }).join('');
          return `<section class="cn-ios-sec">
            <div class="cn-ios-hd">
              <span>本轮召回</span>
              <span class="cn-ios-hd-meta">共 ${rawRecItems.length} 条</span>
            </div>
            <div class="cn-ios-group cn-rec-group">${rows}</div>
          </section>`;
      })()}

      ${renderTopMilestoneHeatmapCard(info, d, heatmap)}

      ${renderProgressCard(info, hier, d, s)}
    `;
}

function renderJournalL1Row(f, isFolded = false, { hideAbsorbedPill = false } = {}) {
    const serial = f.summarySeq ? `#${f.summarySeq}` : (f.fields?.serial || `#${f.index}`);
    let time = cleanDisplayTime(f.fields?.time || '');
    const floorTitle = (f.fields?.title && f.fields.title !== '无' ? f.fields.title : '');
    const scene = (f.fields?.scene && f.fields.scene !== '无') ? f.fields.scene : '';
    const weather = (f.fields?.weather && f.fields.weather !== '无') ? f.fields.weather : '';
    const { dateLine, clockText, daySpan } = splitSummaryTimeParts(time || f.fields?.time || '');
    const clockHtml = renderClockBadgeHtml(clockText, daySpan);
    const isAbsorbed = Boolean(isFolded || f.absorbedTier);
    const showAbsorbedPill = isAbsorbed && !hideAbsorbedPill;
    const statusTags = `${showAbsorbedPill ? `<span class="cn-status-pill absorbed">已收纳</span>` : ''}${f.isHidden ? `<span class="cn-status-pill hidden-fl">已隐藏</span>` : ''}<span class="cn-jn-floor">${f.index}楼</span>`;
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
        ${f.fields ? renderJournalSummaryBody(f.fields, f.summaryInner || f.summaryRaw) : `<div class="cn-muted">暂无摘要。</div>`}
      </div>
    </details>`;
}

// Unified 2-line header for L2 / L3 / L4 / L5 matching L1's exact aesthetic!
function renderTierEntry(level, item, { childItems = [], childLabel = '', renderChild = null, isFolded = false, hideFoldedPill = false }) {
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

    const statusBadge = (isFolded && !hideFoldedPill)
        ? `<span class="cn-status-pill folded">已收纳</span>`
        : (isDisabled ? `<span class="cn-status-pill folded">已停用</span>` : '');

    return `<div class="cn-jn-row cn-tier-row ${isFolded || isDisabled ? 'folded' : ''}">
      <details data-cn-det="${bodyKey}" ${bodyOpen ? 'open' : ''}>
        <summary>
          <div class="cn-jn-line1">
            <span class="cn-tier-pill ${level.toLowerCase()}">${esc(pillText)}</span>
            ${(fields.title || item.title) ? `<span class="cn-tier-title">${esc(fields.title || item.title)}</span>` : ''}
            ${statusBadge}
          </div>
          ${item.time ? `<div class="cn-tier-time">${esc(cleanDisplayTime(item.time))}</div>` : ''}
          ${(fields.summary || fields.plot || fields.timeline || fields.scene) ? `<div class="cn-jn-preview">${esc(String(fields.summary || fields.plot || fields.timeline || fields.scene).replace(/\*\*([^*\n]{1,40})\*\*/g, '$1').replace(/\s+/g, ' ').trim())}</div>` : ''}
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

    const scopeBody = manualScope === 'since_last'
        ? `<div class="cn-sheet-note">将归纳全部未归纳 ${cur.srcName}（当前共 ${cur.count} 条）。</div>`
        : manualScope === 'count'
            ? `<div class="cn-sheet-rows">
                <label class="cn-set-row">
                  <span class="cn-set-lbl">归纳最旧条数<small>未归纳 ${cur.src} 共 ${cur.count} 条</small></span>
                  <input type="number" class="cn-set-num cn-manual-count" min="1" max="100" value="${Math.min(Math.max(1, cur.count), cur.def)}">
                </label>
              </div>`
            : `<div class="cn-sheet-rows">
                <label class="cn-set-row">
                  <span class="cn-set-lbl">起始楼层</span>
                  <input type="number" class="cn-set-num cn-range-start" min="1" value="1">
                </label>
                <label class="cn-set-row">
                  <span class="cn-set-lbl">结束楼层</span>
                  <input type="number" class="cn-set-num cn-range-end" min="1" value="${Math.max(1, info.totalFloors - 1)}">
                </label>
                ${manualTier === 'L2' ? `<label class="cn-set-row cn-set-tap">
                  <span class="cn-set-lbl">直接从正文生成<small>跳过缺失摘要直接读正文</small></span>
                  <span class="cn-ios-sw"><input type="checkbox" class="cn-manual-body"><i></i></span>
                </label>` : ''}
              </div>`;

    return `<section class="cn-card cn-sheet-panel">
      <div class="cn-sheet-hd">
        <span style="display:inline-flex;align-items:center;gap:7px;">手动总结 <span class="cn-pill-soft">待归纳 ${cur.src} · ${cur.count} 条</span></span>
        <button type="button" class="cn-ios-hd-btn" data-cn-act="desk-panel:close">完成</button>
      </div>
      <div class="cn-seg" style="width:100%;">
        ${['L2', 'L3', 'L4', 'L5'].map(t => `<button type="button" class="${manualTier === t ? 'on' : ''}" data-cn-act="manual-tier:${t}">生成 ${t}</button>`).join('')}
      </div>
      <div class="cn-seg" style="width:100%;">
        <button type="button" class="${manualScope === 'since_last' ? 'on' : ''}" data-cn-act="manual-scope:since_last">全部未归纳</button>
        <button type="button" class="${manualScope === 'count' ? 'on' : ''}" data-cn-act="manual-scope:count">按条数</button>
        <button type="button" class="${manualScope === 'range' ? 'on' : ''}" data-cn-act="manual-scope:range">指定楼层</button>
      </div>
      ${scopeBody}
      <div class="cn-actions cn-actions-even">
        <button type="button" class="cn-btn primary cn-btn-xs" style="flex:1;" data-cn-act="manual-exec">开始生成 ${manualTier}</button>
        <button type="button" class="cn-btn cn-btn-xs" data-cn-act="desk-panel:close">取消</button>
      </div>
    </section>`;
}

function renderVisibilitySheet(info, s) {
    return `<section class="cn-card cn-sheet-panel">
      <div class="cn-sheet-hd">
        <span>楼层隐藏与显示</span>
        <button type="button" class="cn-ios-hd-btn" data-cn-act="desk-panel:close">完成</button>
      </div>
      <div class="cn-sheet-sub">当前共 ${info.aiCount} 楼，已隐藏 ${info.hiddenCount} 条消息</div>
      <div class="cn-sheet-rows">
        <div class="cn-sheet-row">
          <span class="cn-sheet-row-txt">隐藏旧楼，保留最新 <input type="number" class="cn-mini-num cn-vis-keep" min="0" max="50" value="${s.hideKeepRecentFloors ?? 4}"> 楼</span>
          <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="vis-hide-keep">隐藏</button>
        </div>
        <div class="cn-sheet-row">
          <span class="cn-sheet-row-txt">恢复最近隐藏的 <input type="number" class="cn-mini-num cn-vis-show" min="1" max="100" value="4"> 楼</span>
          <button type="button" class="cn-btn cn-btn-xs" data-cn-act="vis-show-recent">恢复</button>
        </div>
      </div>
      <div class="cn-actions" style="margin-top:8px;">
        <button type="button" class="cn-btn cn-btn-xs" style="flex:1;" data-cn-act="unhide-all">显示全部已隐藏楼层</button>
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
        
        
        <label class="cn-chk"><input type="checkbox" class="cn-co-imp-clear"> 载入前先清空当前档位已有记忆</label>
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
        <div class="cn-sheet-sub">跨档继承（自选记忆打包）</div>
        <div class="cn-actions">
          <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="co-mode:export">+ 自定义打包当前记忆</button>
        </div>
        ${exportBuilderHtml}
        ${saved.length ? `
          <div class="cn-inline-form" style="margin-top:4px;">
            <select class="cn-preset-sel cn-co-sel" style="flex:1;">
              ${saved.map(x => `<option value="${esc(x.id)}" ${activeSnap?.id === x.id ? 'selected' : ''}>${esc(x.name)}（L5:${x.l5?.length||0} L4:${x.l4?.length||0} L3:${x.l3?.length||0} L2:${x.l2?.length||0}）</option>`).join('')}
            </select>
            <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="co-mode:import">自选载入</button>
            <button type="button" class="cn-btn danger cn-btn-xs" data-cn-act="co-del">删</button>
          </div>` : ''}
        ${importBuilderHtml}
      </div>
      <details class="cn-fold-lite" style="margin-top:4px;">
        <summary class="cn-fold-lite-hd"><span>手动粘贴外部总结（如 MOM 分卷）</span>${SVG_CHEV_R}</summary>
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

function renderMemoryTab() {
    const s = getSettings();
    const d = getChatData();
    const info = inspectChatFloors();
    const hier = getActiveMemoryHierarchy(d);

    const floorByIdx = new Map(info.floors.map(f => [f.index, f]));
    const l2ById = new Map((d.l2 || []).map(x => [x.id, x]));
    const l3ById = new Map((d.l3 || []).map(x => [x.id, x]));
    const l4ById = new Map((d.l4 || []).map(x => [x.id, x]));

    const buildL2 = (x, folded, hideFoldedPill = false) => {
        const ch = [...(x.floors || [])].reverse().map(idx => floorByIdx.get(idx)).filter(Boolean);
        return renderTierEntry('L2', x, { childItems: ch, childLabel: '摘要', renderChild: f => renderJournalL1Row(f, true, { hideAbsorbedPill: true }), isFolded: folded, hideFoldedPill });
    };
    const buildL3 = (x, folded, hideFoldedPill = false) => {
        const ch = [...(x.sourceL2Ids || [])].reverse().map(id => l2ById.get(id)).filter(Boolean);
        return renderTierEntry('L3', x, { childItems: ch, childLabel: '小结', renderChild: c => buildL2(c, true, true), isFolded: folded, hideFoldedPill });
    };
    const buildL4 = (x, folded, hideFoldedPill = false) => {
        const ch = [...(x.sourceL3Ids || [])].reverse().map(id => l3ById.get(id)).filter(Boolean);
        return renderTierEntry('L4', x, { childItems: ch, childLabel: '章节', renderChild: c => buildL3(c, true, true), isFolded: folded, hideFoldedPill });
    };
    const buildL5 = (x) => {
        const ch = [...(x.sourceL4Ids || [])].reverse().map(id => l4ById.get(id)).filter(Boolean);
        return renderTierEntry('L5', x, { childItems: ch, childLabel: '分卷', renderChild: c => buildL4(c, true, true), isFolded: false });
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
    // Clean single-row iOS Segmented Control: 全部 | L1–L5 +右上角「管理」iOS 弹出菜单
    const memMenuPop = memMenuOpen ? `<div class="cn-calib-pop cn-mem-pop">
      <button type="button" data-cn-act="desk-panel:manual">手动总结</button>
      <button type="button" data-cn-act="desk-panel:import">导入/继承</button>
      <button type="button" data-cn-act="desk-panel:visibility">隐藏/显示</button>
      <button type="button" data-cn-act="mem-view:${showDrafts ? 'desk' : 'drafts'}">${showDrafts ? '返回记忆列表' : `待审草稿 (${d.drafts.length})`}</button>
    </div>` : '';

    const tierBar = `
      <div class="cn-mem-top">
        <div class="cn-ios-hd cn-mem-top-hd">
          <span>${showDrafts ? `待审草稿 (${d.drafts.length})` : '记忆层级'}</span>
          <div class="cn-ldg-more-wrap">
            <button type="button" class="cn-ios-hd-btn cn-hd-ico${memMenuOpen ? ' on' : ''}" data-cn-act="mem-menu-toggle" aria-label="管理" title="管理">${SVG_CALIB}</button>
            ${memMenuPop}
          </div>
        </div>
        <div class="cn-tier-grid6 cn-tier-single">
          <button type="button" class="${!showDrafts && tierFilter === 'overview' ? 'on' : ''}" data-cn-act="tier-f:overview">全部</button>
          <button type="button" class="${!showDrafts && tierFilter === 'L1' ? 'on' : ''}" data-cn-act="tier-f:L1">L1</button>
          <button type="button" class="${!showDrafts && tierFilter === 'L2' ? 'on' : ''}" data-cn-act="tier-f:L2">L2</button>
          <button type="button" class="${!showDrafts && tierFilter === 'L3' ? 'on' : ''}" data-cn-act="tier-f:L3">L3</button>
          <button type="button" class="${!showDrafts && tierFilter === 'L4' ? 'on' : ''}" data-cn-act="tier-f:L4">L4</button>
          <button type="button" class="${!showDrafts && tierFilter === 'L5' ? 'on' : ''}" data-cn-act="tier-f:L5">L5</button>
        </div>
      </div>`;

    const draftAlert = (!showDrafts && d.drafts.length > 0) ? `
      <button type="button" class="cn-draft-banner" data-cn-act="mem-view:drafts">
        <span>有 ${d.drafts.length} 条待确认总结草稿</span>
        <span class="cn-draft-banner-r">查看 ${SVG_CHEV_R}</span>
      </button>` : '';

    const actionBar = `
      ${draftAlert}
      ${bgBanner}
      ${(() => {
          const sheetHtml = editingLayer ? renderEditLayerSheet(d)
              : deskPanel === 'manual' ? renderManualSummarizeSheet(info, hier, s)
              : deskPanel === 'import' ? renderImportCarryOverSheet(s, d, info, hier)
              : deskPanel === 'visibility' ? renderVisibilitySheet(info, s)
              : '';
          return sheetHtml ? `<div class="cn-sheet-overlay"><div class="cn-sheet-backdrop" data-cn-act="sheet-dismiss"></div><div class="cn-sheet-modal">${sheetHtml}</div></div>` : '';
      })()}`;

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
                  <button type="button" class="cn-btn cn-btn-xs" data-cn-act="retry-draft:${dr.id}">重试</button>
                  <button type="button" class="cn-btn danger cn-btn-xs" data-cn-act="discard-draft:${dr.id}">丢弃</button>
                </div>
              </div>`).join('') : '<div class="cn-ios-group cn-mem-group"><div class="cn-ldg-empty">暂无待确认草稿</div></div>'}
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
            <div class="cn-sec-hd"><span>L1 摘要 · 最新</span><button type="button" class="cn-del-link cn-acc-txt" data-cn-act="tier-f:L1">全部 (${l1AllWithSum.length}) ${SVG_CHEV_R}</button></div>
            <div class="cn-ios-group cn-mem-group cn-jn-rows">${latestL1.length ? latestL1.map(f => renderJournalL1Row(f, Boolean(f.absorbedTier))).join('') : '<div class="cn-ldg-empty">暂无摘要</div>'}</div>
          </section>
          ${latestL2 ? `<section class="cn-mem-sec"><div class="cn-sec-hd"><span>L2 小结 · 最新</span><button type="button" class="cn-del-link cn-acc-txt" data-cn-act="tier-f:L2">全部 (${d.l2.length}) ${SVG_CHEV_R}</button></div><div class="cn-ios-group cn-mem-group">${buildL2(latestL2, Boolean(latestL2.mergedIntoL3))}</div></section>` : ''}
          ${latestL3 ? `<section class="cn-mem-sec"><div class="cn-sec-hd"><span>L3 章节 · 最新</span><button type="button" class="cn-del-link cn-acc-txt" data-cn-act="tier-f:L3">全部 (${d.l3.length}) ${SVG_CHEV_R}</button></div><div class="cn-ios-group cn-mem-group">${buildL3(latestL3, Boolean(latestL3.mergedIntoL4))}</div></section>` : ''}
          ${latestL4 ? `<section class="cn-mem-sec"><div class="cn-sec-hd"><span>L4 分卷 · 最新</span><button type="button" class="cn-del-link cn-acc-txt" data-cn-act="tier-f:L4">全部 (${d.l4.length}) ${SVG_CHEV_R}</button></div><div class="cn-ios-group cn-mem-group">${buildL4(latestL4, Boolean(latestL4.mergedIntoL5))}</div></section>` : ''}
          ${latestL5 ? `<section class="cn-mem-sec"><div class="cn-sec-hd"><span>L5 总纲 · 最新</span><button type="button" class="cn-del-link cn-acc-txt" data-cn-act="tier-f:L5">全部 (${d.l5.length}) ${SVG_CHEV_R}</button></div><div class="cn-ios-group cn-mem-group">${buildL5(latestL5)}</div></section>` : ''}`;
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
              ? `<div class="cn-miss-grid">${slice.length ? slice.map(f => `<button type="button" class="cn-miss-chip" data-cn-act="jump-floor:${f.index}"><b>#${f.index}</b><span>${f.isHidden ? '隐藏' : '可见'}</span></button>`).join('') : '<div class="cn-ios-group cn-mem-group" style="width:100%;"><div class="cn-ldg-empty">暂无未摘楼层</div></div>'}</div>`
              : `<div class="cn-ios-group cn-mem-group cn-jn-rows">${slice.length ? slice.map(f => renderJournalL1Row(f, tierSubFilter === 'folded', { hideAbsorbedPill: tierSubFilter === 'folded' })).join('') : '<div class="cn-ldg-empty">该分类暂无记录</div>'}</div>`}`;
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
      ${tierFilter === 'L5' ? `<div class="cn-ios-hd" style="margin-bottom:-10px;"><span>L5 总纲 (${curT.active.length})</span>${d.undoStack?.length ? `<button type="button" class="cn-ios-hd-btn" data-cn-act="undo">撤销</button>` : ''}</div>` : ''}
      ${tierFilter !== 'L5' ? `<div class="cn-sub-bar">
        ${tierFilter !== 'L5' ? `<div class="cn-seg">
          <button type="button" class="${!isFoldView ? 'on' : ''}" data-cn-act="sub-f:active">当前 (${curT.active.length})</button>
          <button type="button" class="${isFoldView ? 'on' : ''}" data-cn-act="sub-f:folded">已收纳 (${curT.folded.length})</button>
        </div>` : '<span></span>'}
        ${d.undoStack?.length ? `<button type="button" class="cn-del-link" data-cn-act="undo">撤销</button>` : ''}
      </div>` : ''}
      <div class="cn-jn-list">
        ${items.length ? `<div class="cn-ios-group cn-mem-group">${items.map(x => curT.render(x, isFoldView)).join('')}</div>` : `<div class="cn-ios-group cn-mem-group"><div class="cn-ldg-empty">暂无${isFoldView ? '已收纳的' : ''}${curT.name}</div></div>`}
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
    const apiBadge = isCustomApi ? (curModel || '独立副接口') : '跟随主接口';
    const vecBadge = s.vectorEnabled ? (s.vectorMode === 'openai' ? (s.embedModel ? s.embedModel.split('/').pop() : '远程') : '本地') : '未开启';

    const swRow = (bind, label, checked, sub = '') => `
      <label class="cn-set-row cn-set-tap">
        <span class="cn-set-lbl">${label}${sub ? `<small>${sub}</small>` : ''}</span>
        <span class="cn-ios-sw"><input type="checkbox" data-cn-bind="${bind}" ${checked ? 'checked' : ''}><i></i></span>
      </label>`;

    const numRow = (bind, label, val, { min = 0, max = 999, step = 1, sub = '' } = {}) => `
      <label class="cn-set-row">
        <span class="cn-set-lbl">${label}${sub ? `<small>${sub}</small>` : ''}</span>
        <input class="cn-set-num" type="number" min="${min}" max="${max}" step="${step}" data-cn-bind="${bind}" value="${val}">
      </label>`;

    const selRow = (bind, label, optionsHtml) => `
      <label class="cn-set-row">
        <span class="cn-set-lbl">${label}</span>
        <span class="cn-ios-sel-wrap">
          <select class="cn-set-sel" data-cn-bind="${bind}">${optionsHtml}</select>
          <span class="cn-ios-sel-ico">${SVG_CHEV_UD}</span>
        </span>
      </label>`;

    return `
      <section class="cn-ios-sec">
        <div class="cn-ios-hd"><span>常用开关与外观</span></div>
        <div class="cn-ios-group">
          ${swRow('enabled', '启用插件', s.enabled)}
          ${swRow('showTopBarButton', '顶栏快捷入口', s.showTopBarButton)}
          ${selRow('fontMode', '字体设置', `
            <option value="theme" ${(s.fontMode || 'theme') === 'theme' ? 'selected' : ''}>跟随酒馆</option>
            <option value="apple" ${s.fontMode === 'apple' ? 'selected' : ''}>系统默认</option>
          `)}
        </div>
      </section>

      ${(() => {
          const ctxChat = getCtx()?.chat || [];
          const scan = detectChatSummaryTags(ctxChat, s);
          const scanBadge = scan.primaryTag ? `已识别 ${scan.primaryTag}` : '未扫描到标签';
          const candHtml = scan.candidates.length
              ? `<div class="cn-tag-scan-box">
                  <div class="cn-tag-scan-lbl">当前聊天扫描到的标签（点一下加入读取，长按或点 × 加入排除）：</div>
                  <div class="cn-tag-chips">
                    ${scan.candidates.slice(0, 8).map(c => `<span class="cn-tag-chip${c.tag === scan.primaryTag ? ' primary' : ''}">
                      <button type="button" class="cn-tag-chip-add" data-cn-act="tag-include:${esc(c.tag)}" title="加入读取标签">${esc(c.tag)} <b>${c.count}</b></button>
                      <button type="button" class="cn-tag-chip-exc" data-cn-act="tag-exclude:${esc(c.tag)}" title="加入排除标签">×</button>
                    </span>`).join('')}
                  </div>
                </div>`
              : '';
          return `<section class="cn-ios-sec">
            <div class="cn-ios-hd"><span>预设摘要识别</span><span class="cn-ios-hd-meta">${esc(scanBadge)}</span></div>
            <div class="cn-ios-group">
              ${selRow('tagDetectMode', '识别方式', `
                <option value="auto" ${(s.tagDetectMode || 'auto') === 'auto' ? 'selected' : ''}>自动识别 + 兜底</option>
                <option value="custom" ${s.tagDetectMode === 'custom' ? 'selected' : ''}>仅读手动指定</option>
              `)}
              ${candHtml}
              <div class="cn-ios-pad cn-ios-stack">
                <label class="cn-field"><span>读取标签（包含，留空则自动识别）</span><input type="text" data-cn-bind="includeTags" value="${esc(s.includeTags || '')}" placeholder="如：摘要, summary, 【摘要开始】...【摘要结束】"></label>
                <label class="cn-field"><span>排除标签（黑名单，防止误抓）</span><input type="text" data-cn-bind="excludeTags" value="${esc(s.excludeTags ?? DEFAULT_EXCLUDE_TAGS)}" placeholder="如：thinking, 我的续写, status"></label>
              </div>
              ${swRow('stripSummaryOnSend', '发给 AI 时去重摘要', s.stripSummaryOnSend !== false, '全正文楼层自动剥除已收纳摘要（保留末楼作格式参考）')}
              ${swRow('showInlineSummaryCard', '聊天页内显示插件卡片', Boolean(s.showInlineSummaryCard), '关闭则保留预设自带正则样式')}
            </div>
            <div class="cn-ios-foot">零侵入模式：不再向主 AI 注入单楼摘要提示词，直接收集预设自带摘要并交由插件分层总结。</div>
          </section>`;
      })()}

      <section class="cn-ios-sec">
        <div class="cn-ios-hd"><span>上下文发送控制</span><span class="cn-ios-hd-meta">按 AI 楼计数</span></div>
        <div class="cn-ios-group">
          ${numRow('trimToSummaryDepth', '最新发整楼', s.trimToSummaryDepth ?? 4, { min: 0, max: 50 })}
          ${numRow('extraSummaryFloors', '再往前仅摘要', s.extraSummaryFloors ?? 0, { min: 0, max: 100, sub: '填 0 表示未进 L2 全部仅发摘要' })}
          ${swRow('skipSummarizedFloors', '跳过已总结 AI 楼', s.skipSummarizedFloors)}
          ${swRow('autoHideSummarized', '总结后自动隐藏', s.autoHideSummarized)}
          ${s.autoHideSummarized ? `
            ${selRow('hideMode', '隐藏方式', `
              <option value="keep_recent" ${hideMode === 'keep_recent' ? 'selected' : ''}>保留最新 N 层</option>
              <option value="hide_exact" ${hideMode === 'hide_exact' ? 'selected' : ''}>每次隐藏 N 层</option>
            `)}
            ${hideMode === 'keep_recent'
              ? numRow('hideKeepRecentFloors', '保留最新可见', s.hideKeepRecentFloors ?? 4, { min: 0, max: 30 })
              : numRow('hideExactCount', '每次隐藏层数', s.hideExactCount ?? 10, { min: 1, max: 50 })}
          ` : ''}
        </div>
        <div class="cn-ios-foot">${Number(s.extraSummaryFloors || 0) > 0
            ? `最新 ${s.trimToSummaryDepth ?? 4} 层发正文+摘要 → 再往前 ${s.extraSummaryFloors} 层仅发摘要 → 更早跳过`
            : `最新 ${s.trimToSummaryDepth ?? 4} 层发正文+摘要 → 往前未进 L2 全部仅发摘要`}</div>
      </section>

      <section class="cn-ios-sec">
        <div class="cn-ios-hd"><span>分层自动总结</span></div>
        <div class="cn-ios-group">
          ${swRow('autoSummarize', '自动总结', s.autoSummarize)}
          ${swRow('confirmBeforeSave', '先入草稿确认', s.confirmBeforeSave)}
          ${numRow('l2Threshold', 'L2 小结阈值', s.l2Threshold, { min: 2, max: 50 })}
          ${numRow('l3Threshold', 'L3 章节阈值', s.l3Threshold, { min: 2, max: 20 })}
          ${numRow('l4Threshold', 'L4 分卷阈值', s.l4Threshold ?? 3, { min: 2, max: 20 })}
          ${numRow('l5Threshold', 'L5 总纲阈值', s.l5Threshold ?? 3, { min: 2, max: 20 })}
          ${numRow('l2SkipNewest', '跳过最新 AI 楼', s.l2SkipNewest, { min: 0, max: 20 })}
        </div>
      </section>

      <section class="cn-ios-sec">
        <div class="cn-ios-hd"><span>高级配置</span></div>
        <div class="cn-ios-group cn-ios-folds">
          <details class="cn-ios-fold" data-cn-det="set_api" ${openDetailsSet.has('set_api') ? 'open' : ''}>
            <summary class="cn-ios-fold-hd"><span>副接口与预设</span><span class="cn-ios-fold-val">${esc(apiBadge)}${SVG_CHEV_R}</span></summary>
            <div class="cn-ios-fold-body">
              <div class="cn-inline-form cn-ios-pad">
                <select class="cn-preset-sel" style="flex:1;">
                  <option value="">选择已保存预设…</option>
                  ${presets.map(p => `<option value="${esc(p.id)}" ${s.activeApiPresetId === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
                </select>
                <button type="button" class="cn-btn cn-btn-xs" data-cn-act="api-preset-load">加载</button>
                <button type="button" class="cn-btn cn-btn-xs danger" data-cn-act="api-preset-del">删</button>
              </div>
              <div class="cn-set-list">
                ${selRow('apiMode', '接口来源', `
                  <option value="main" ${!isCustomApi ? 'selected' : ''}>跟随酒馆主接口</option>
                  <option value="custom" ${isCustomApi ? 'selected' : ''}>独立副接口</option>
                `)}
              </div>
              ${isCustomApi ? `
                <div class="cn-ios-pad cn-ios-stack">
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
                </div>
                <div class="cn-set-list">
                  ${swRow('apiStream', '流式传输', s.apiStream !== false)}
                  ${swRow('apiAntiTruncate', '抗截断续写', s.apiAntiTruncate !== false)}
                  ${swRow('apiSafeFrame', '客观归档防误审', s.apiSafeFrame !== false)}
                  ${swRow('apiAutoRetry', '失败自动重试', s.apiAutoRetry !== false)}
                  ${selRow('thinkingEffort', '思考强度（Gemini）', `
                    <option value="auto" ${(s.thinkingEffort || 'auto') === 'auto' ? 'selected' : ''}>跟随模型默认</option>
                    <option value="none" ${s.thinkingEffort === 'none' || s.disableThinking ? 'selected' : ''}>关闭思考</option>
                    <option value="low" ${s.thinkingEffort === 'low' ? 'selected' : ''}>低思考</option>
                    <option value="medium" ${s.thinkingEffort === 'medium' ? 'selected' : ''}>中思考</option>
                  `)}
                  ${numRow('customMaxTokens', '最大输出上限', s.customMaxTokens ?? 16384, { min: 0, max: 65536, step: 1024, sub: '0 表示不限' })}
                  ${numRow('customTemp', '温度', s.customTemp ?? 0.3, { min: 0, max: 1.5, step: 0.1 })}
                </div>
              ` : ''}
              <div class="cn-actions cn-ios-pad">
                <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="api-preset-save">存为预设</button>
                <button type="button" class="cn-btn cn-btn-xs" data-cn-act="test-api">测试连接</button>
              </div>
            </div>
          </details>

          <details class="cn-ios-fold" data-cn-det="set_vec" ${openDetailsSet.has('set_vec') ? 'open' : ''}>
            <summary class="cn-ios-fold-hd"><span>向量召回</span><span class="cn-ios-fold-val">${esc(vecBadge)}${SVG_CHEV_R}</span></summary>
            <div class="cn-ios-fold-body">
              <div class="cn-set-list">
                ${swRow('vectorEnabled', '启用向量召回', s.vectorEnabled)}
                ${swRow('vectorAutoIndex', '自动更新索引', s.vectorAutoIndex)}
                ${selRow('vectorMode', 'Embedding 方式', `
                  <option value="lexical" ${s.vectorMode === 'lexical' ? 'selected' : ''}>本地语义</option>
                  <option value="openai" ${s.vectorMode === 'openai' ? 'selected' : ''}>硅基流动 / 远程接口</option>
                `)}
              </div>
              ${s.vectorMode === 'openai' ? `
                <div class="cn-ios-pad cn-ios-stack">
                  <label class="cn-field"><span>Embedding 地址</span><input type="text" data-cn-bind="embedApiUrl" value="${esc(s.embedApiUrl || 'https://api.siliconflow.cn/v1')}"></label>
                  <label class="cn-field"><span>Embedding 密钥</span><input type="password" data-cn-bind="embedApiKey" value="${esc(s.embedApiKey || '')}" placeholder="sk-..."></label>
                  <label class="cn-field"><span>Embedding 模型</span><input type="text" data-cn-bind="embedModel" value="${esc(s.embedModel || 'BAAI/bge-m3')}"></label>
                </div>
              ` : ''}
              <div class="cn-set-list">
                ${swRow('rerankEnabled', '启用 Rerank 重排', s.rerankEnabled)}
              </div>
              ${s.rerankEnabled ? `
                <div class="cn-ios-pad cn-ios-stack">
                  <label class="cn-field"><span>Rerank 地址</span><input type="text" data-cn-bind="rerankApiUrl" value="${esc(s.rerankApiUrl || 'https://api.siliconflow.cn/v1')}"></label>
                  <label class="cn-field"><span>Rerank 密钥</span><input type="password" data-cn-bind="rerankApiKey" value="${esc(s.rerankApiKey || '')}" placeholder="留空复用 Embedding 密钥"></label>
                  <label class="cn-field"><span>Rerank 模型</span><input type="text" data-cn-bind="rerankModel" value="${esc(s.rerankModel || 'BAAI/bge-reranker-v2-m3')}"></label>
                </div>
              ` : ''}
              <div class="cn-set-list">
                ${selRow('vectorQueryMode', 'Query 范围', `
                  <option value="recent_2" ${(s.vectorQueryMode || 'recent_2') === 'recent_2' ? 'selected' : ''}>最近两轮</option>
                  <option value="recent_1" ${s.vectorQueryMode === 'recent_1' ? 'selected' : ''}>仅最新一轮</option>
                  <option value="user_only" ${s.vectorQueryMode === 'user_only' ? 'selected' : ''}>仅用户发言</option>
                `)}
                ${numRow('recallTopSummaries', '召回摘要条数', s.recallTopSummaries ?? 4, { min: 0, max: 12 })}
                ${numRow('recallTopBodies', '召回正文条数', s.recallTopBodies ?? 2, { min: 0, max: 8 })}
                ${numRow('vectorThreshold', '摘要召回阈值', s.vectorThreshold ?? 0.38, { min: 0.05, max: 0.95, step: 0.05 })}
                ${numRow('bodyThreshold', '正文召回阈值', s.bodyThreshold ?? 0.56, { min: 0.05, max: 0.95, step: 0.05 })}
                ${s.rerankEnabled ? numRow('rerankTopN', '重排保留条数', s.rerankTopN ?? 4, { min: 1, max: 10 }) : ''}
              </div>
              <div class="cn-actions cn-ios-pad">
                <button type="button" class="cn-btn primary cn-btn-xs" data-cn-act="vec-preset-bge">一键套用硅基 BGE</button>
                <button type="button" class="cn-btn cn-btn-xs" data-cn-act="vec-rebuild">重建索引</button>
                <button type="button" class="cn-btn cn-btn-xs danger" data-cn-act="vec-clear">清空索引</button>
              </div>
              <div class="cn-actions cn-ios-pad" style="padding-top:0;">
                <input type="text" class="cn-vec-test-q" placeholder="测试召回词…">
                <button type="button" class="cn-btn cn-btn-xs" data-cn-act="vec-test">测试</button>
              </div>
            </div>
          </details>

          <details class="cn-ios-fold" data-cn-det="set_adv" ${openDetailsSet.has('set_adv') ? 'open' : ''}>
            <summary class="cn-ios-fold-hd"><span>预算上限与各层提示词</span><span class="cn-ios-fold-val">进阶${SVG_CHEV_R}</span></summary>
            <div class="cn-ios-fold-body">
              <div class="cn-set-list">
                ${numRow('maxMemoryTokens', '记忆注入上限', s.maxMemoryTokens ?? 6000, { min: 1000, max: 40000, step: 500 })}
                <div class="cn-set-cap">实际生效上限 ${buildHeaderMemoryPrompt().budget.toLocaleString()} Tokens（取设定值与模型上下文 20% 的较小值）；超限时自动按「向量召回 → 最旧 L2 → L3 → L4」整条退让，不截断单条记录。</div>
              </div>
              <div class="cn-prompt-list">
                ${[
                    { k: 'headerIntro', lbl: '头部记忆引导' },
                    { k: 'l2Prompt', lbl: 'L2 阶段小结提示词' },
                    { k: 'l3Prompt', lbl: 'L3 章节总览提示词' },
                    { k: 'l4Prompt', lbl: 'L4 分卷大纪提示词' },
                    { k: 'l5Prompt', lbl: 'L5 终极总纲提示词' },
                    { k: 'backfillPrompt', lbl: '单楼补摘提示词' },
                ].map(item => {
                    const curVal = s.prompts[item.k] || DEFAULT_PROMPTS[item.k] || '';
                    const isCustom = curVal.trim() !== String(DEFAULT_PROMPTS[item.k] || '').trim();
                    const isOpen = activePromptKey === item.k;
                    return `<div class="cn-prompt-item${isOpen ? ' open' : ''}">
                      <button type="button" class="cn-prompt-row" data-cn-act="prompt-toggle:${item.k}">
                        <span class="cn-set-lbl">${item.lbl}</span>
                        <span class="cn-ios-fold-val">${isCustom ? '已修改' : '默认'}${SVG_CHEV_R}</span>
                      </button>
                      ${isOpen ? `<div class="cn-prompt-editor">
                        <textarea class="cn-prompt cn-prompt-ta" rows="10" spellcheck="false" data-cn-prompt-draft="${item.k}">${esc(curVal)}</textarea>
                        <div class="cn-actions cn-actions-even" style="margin-top:8px;">
                          <button type="button" class="cn-btn primary cn-btn-xs" style="flex:1;" data-cn-act="prompt-save:${item.k}">保存修改</button>
                          <button type="button" class="cn-btn cn-btn-xs" data-cn-act="prompt-cancel">取消</button>
                        </div>
                      </div>` : ''}
                    </div>`;
                }).join('')}
              </div>
              <div class="cn-ios-pad" style="padding-top:10px;">
                <button type="button" class="cn-btn cn-btn-xs" style="width:100%;" data-cn-act="reset-prompts">恢复全部默认提示词</button>
              </div>
            </div>
          </details>
        </div>
      </section>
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
    applyTypographyVars();
    try {
        const parseRgb = (str) => {
            if (!str) return null;
            const s = String(str).trim();
            const m = s.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+%?))?\s*\)/i);
            if (m) {
                let a = 1;
                if (m[4] !== undefined) a = m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
                return { r: Math.round(+m[1]), g: Math.round(+m[2]), b: Math.round(+m[3]), a: isNaN(a) ? 1 : a };
            }
            const hx = s.match(/^#([0-9a-f]{3,8})$/i);
            if (hx) {
                const h = hx[1];
                if (h.length === 3 || h.length === 4) {
                    return { r: parseInt(h[0]+h[0], 16), g: parseInt(h[1]+h[1], 16), b: parseInt(h[2]+h[2], 16), a: 1 };
                }
                if (h.length >= 6) {
                    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: 1 };
                }
            }
            return null;
        };
        const rootCs = getComputedStyle(document.documentElement);
        const bodyCs = getComputedStyle(document.body);
        const rawBg = rootCs.getPropertyValue('--SmartThemeBlurTintColor').trim() || bodyCs.backgroundColor;
        const rawFg = rootCs.getPropertyValue('--SmartThemeBodyColor').trim() || bodyCs.color;
        const bgRgb = parseRgb(rawBg);
        const fgRgb = parseRgb(rawFg);
        let isDark = false;
        if (fgRgb) {
            const fgLum = (0.299 * fgRgb.r + 0.587 * fgRgb.g + 0.114 * fgRgb.b) / 255;
            isDark = fgLum > 0.55;
        } else if (bgRgb) {
            const bgLum = (0.299 * bgRgb.r + 0.587 * bgRgb.g + 0.114 * bgRgb.b) / 255;
            isDark = bgLum < 0.45;
        }
        drawer.classList.toggle('cn-dark', isDark);
        drawer.classList.toggle('cn-light', !isDark);

        // Extract theme hue while enforcing a crisp opaque surface immune to extreme ST alpha
        const base = isDark ? { r: 22, g: 22, b: 26 } : { r: 245, g: 245, b: 247 };
        let outR = base.r, outG = base.g, outB = base.b;
        if (bgRgb && bgRgb.a > 0.02) {
            const bgLum = (0.299 * bgRgb.r + 0.587 * bgRgb.g + 0.114 * bgRgb.b) / 255;
            const lumMatches = isDark ? (bgLum < 0.48) : (bgLum > 0.52);
            if (lumMatches) {
                outR = Math.round(bgRgb.r * 0.72 + base.r * 0.28);
                outG = Math.round(bgRgb.g * 0.72 + base.g * 0.28);
                outB = Math.round(bgRgb.b * 0.72 + base.b * 0.28);
            }
        }
        const solidBg = `rgb(${outR}, ${outG}, ${outB})`;
        drawer.style.setProperty('--cn-bg', solidBg);
        drawer.style.setProperty('--cn-bg-solid', solidBg);
    } catch (_) {}

    let body = '';
    try {
        if (activeTab === 'ledger') activeTab = 'overview';
        body = activeTab === 'overview' ? renderOverviewTab()
            : activeTab === 'memory' ? renderMemoryTab()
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
        <button type="button" class="${activeTab === 'memory' ? 'on' : ''}" data-cn-act="tab:memory">记忆</button>
        <button type="button" class="${activeTab === 'settings' ? 'on' : ''}" data-cn-act="tab:settings">设置</button>
      </nav>
      ${busyStatus ? `<div class="cn-busy" style="margin:10px 14px 0;">⏳ ${esc(busyStatus)}</div>` : ''}
      <div class="cn-drawer-body">${body}</div>
    `;
    const bodyEl = drawer.querySelector('.cn-drawer-body');
    if (bodyEl && prevScroll > 0) bodyEl.scrollTop = prevScroll;
}
function openDrawer(tab, { scrollToId = '' } = {}) {
    if (tab) activeTab = tab === 'timeline' ? 'overview' : (tab === 'summaries' ? 'memory' : tab);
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
            else if (el.type === 'number' || k === 'summaryPageSize' || k === 'uiFontScale') s[k] = Number(el.value);
            else s[k] = el.value;
            if (k === 'summaryPageSize') { summaryPage = 1; unmergedL1Page = 1; }
            saveSettings();
            if (['trimToSummaryDepth', 'extraSummaryFloors', 'autoHideSummarized', 'skipSummarizedFloors', 'keepRecentFloors'].includes(k)) {
                await syncLocalHiddenFloors();
            }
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
        if (ev.target?.closest?.('.cn-inline-wrap summary, .cn-inline-wrap .cn-tl-fb, .cn-inline-wrap .cn-tl-head, .cn-inline-wrap .cn-in-ldg button')) {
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
            if (act === 'mem-menu-toggle') {
                memMenuOpen = !memMenuOpen;
                renderDrawer();
                return;
            }
            if (act.startsWith('tag-include:')) {
                const tag = act.slice(12).trim();
                if (tag) {
                    const cur = String(s.includeTags || '').split(/[\n,，;；]+/).map(x => x.trim()).filter(Boolean);
                    if (!cur.some(x => x.toLowerCase() === tag.toLowerCase())) cur.push(tag);
                    s.includeTags = cur.join(', ');
                    saveSettings();
                    await syncExtensionPrompts();
                    renderChatDecorations();
                    renderDrawer();
                    toast(`已加入读取标签：${tag}`, 'success');
                }
                return;
            }
            if (act.startsWith('tag-exclude:')) {
                const tag = act.slice(12).trim();
                if (tag) {
                    const cur = String(s.excludeTags ?? DEFAULT_EXCLUDE_TAGS).split(/[\n,，;；]+/).map(x => x.trim()).filter(Boolean);
                    if (!cur.some(x => x.toLowerCase() === tag.toLowerCase())) cur.push(tag);
                    s.excludeTags = cur.join(', ');
                    saveSettings();
                    await syncExtensionPrompts();
                    renderChatDecorations();
                    renderDrawer();
                    toast(`已加入排除黑名单：${tag}`, 'info');
                }
                return;
            }
            if (act === 'close-drawer') { toggleDrawer(); return; }
            if (act.startsWith('tab:')) { activeTab = act.slice(4); renderDrawer(); return; }
            if (act === 'refresh-tokens') {
                busyStatus = '正在刷新状态…'; renderDrawer();
                await syncLocalHiddenFloors();
                await syncExtensionPrompts();
                busyStatus = ''; renderDrawer();
                toast('Token 已刷新', 'info');
                return;
            }
            if (act.startsWith('mem-view:')) {
                memMenuOpen = false;
                memoryView = act.slice(9);
                if (memoryView === 'drafts') deskPanel = '';
                renderDrawer(); return;
            }
            if (act.startsWith('desk-panel:')) {
                memMenuOpen = false;
                const target = act.slice(11);
                deskPanel = target === 'close' || deskPanel === target ? '' : target;
                if (deskPanel) memoryView = 'desk';
                renderDrawer(); return;
            }
            if (act.startsWith('manual-scope:')) {
                manualScope = act.slice(13) || 'since_last';
                renderDrawer();
                return;
            }
            if (act === 'sheet-dismiss') {
                editingLayer = null;
                deskPanel = '';
                coPanelMode = '';
                renderDrawer();
                return;
            }
            if (act.startsWith('manual-tier:')) {
                manualTier = act.slice(12);
                renderDrawer(); return;
            }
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
                if (!totalPicked) {
                    toast('请至少勾选一条记忆', 'warning');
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
            if (act.startsWith('rec-open:')) {
                const idx = Number(act.slice(9));
                activeRecallIdx = activeRecallIdx === idx ? -1 : idx;
                renderDrawer();
                return;
            }
            if (act.startsWith('toggle-child:')) {
                const id = act.slice(13);
                const ck = `child_${id}`;
                if (openDetailsSet.has(ck)) openDetailsSet.delete(ck);
                else openDetailsSet.add(ck);
                renderDrawer(); return;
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
                memMenuOpen = false;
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
            if (act.startsWith('retry-draft:')) {
                const id = act.slice(12);
                const dr = d.drafts.find(x => x.id === id);
                if (!dr) return;
                d.drafts = d.drafts.filter(x => x.id !== id);
                await saveChatData();
                if (dr.level === 'L2' && Array.isArray(dr.payload?.floors) && dr.payload.floors.length) {
                    runBackgroundSummarize({ tier: 'L2', floors: dr.payload.floors, label: `重新生成 L2 小结（${dr.payload.range || ''}）` });
                } else if (dr.level === 'L3' && Array.isArray(dr.payload?.sourceL2Ids) && dr.payload.sourceL2Ids.length) {
                    runBackgroundSummarize({ tier: 'L3', ids: dr.payload.sourceL2Ids, label: `重新生成 L3 章节（${dr.payload.range || ''}）` });
                } else if (dr.level === 'L4' && Array.isArray(dr.payload?.sourceL3Ids) && dr.payload.sourceL3Ids.length) {
                    runBackgroundSummarize({ tier: 'L4', ids: dr.payload.sourceL3Ids, label: `重新生成 L4 分卷（${dr.payload.range || ''}）` });
                } else if (dr.level === 'L5' && Array.isArray(dr.payload?.sourceL4Ids) && dr.payload.sourceL4Ids.length) {
                    runBackgroundSummarize({ tier: 'L5', ids: dr.payload.sourceL4Ids, label: `重新生成 L5 总纲（${dr.payload.range || ''}）` });
                } else {
                    renderDrawer();
                    toast('该草稿缺少源范围，无法重试', 'warning');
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
            if (act.startsWith('prompt-toggle:')) {
                const k = act.slice(14);
                activePromptKey = activePromptKey === k ? '' : k;
                renderDrawer();
                return;
            }
            if (act === 'prompt-cancel') {
                activePromptKey = '';
                renderDrawer();
                return;
            }
            if (act.startsWith('prompt-save:')) {
                const k = act.slice(12);
                const ta = drawer.querySelector(`[data-cn-prompt-draft="${k}"]`);
                if (ta) {
                    const s = getSettings();
                    s.prompts[k] = ta.value;
                    saveSettings();
                    toast('提示词已保存');
                }
                activePromptKey = '';
                renderDrawer();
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
    btn.className = 'drawer-icon fa-solid fa-feather-pointed interactable cn-topbar-btn';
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
    item.innerHTML = '<i class="fa-solid fa-feather-pointed"></i><span>古法总结</span>';
    item.addEventListener('click', toggleDrawer);
    menu.appendChild(item);
}

// === index.js ===
globalThis.chronosNoteInterceptor = async function (chat, contextSize, abort, type) {
    try {
        await runGenerateInterceptor(chat, contextSize, abort, type);
    } catch (err) {
        console.error('[古法总结] generate_interceptor error:', err);
    }
};

let _renderTimer = null;
function isActivelyStreaming() {
    const stopBtn = document.getElementById('mes_stop');
    return Boolean(stopBtn && stopBtn.offsetParent !== null);
}
function scheduleRender() {
    if (_renderTimer) clearTimeout(_renderTimer);
    _renderTimer = setTimeout(() => {
        _renderTimer = null;
        if (isActivelyStreaming()) return;
        renderChatDecorations();
        renderDrawer();
    }, 350);
}


function extractUsageFromObj(obj) {
    if (!obj || typeof obj !== 'object') return null;
    const u = obj.usage || obj.message?.usage || obj.usageMetadata || obj.response?.usageMetadata || null;
    if (!u || typeof u !== 'object') return null;
    const p = Number(u.prompt_tokens ?? u.input_tokens ?? u.promptTokenCount ?? 0);
    const c = Number(u.completion_tokens ?? u.output_tokens ?? u.candidatesTokenCount ?? 0);
    if (Number.isFinite(p) && p > 0) return { promptTokens: Math.round(p), completionTokens: Number.isFinite(c) && c >= 0 ? Math.round(c) : 0 };
    return null;
}

function parseUsageFromText(raw) {
    if (!raw || (!raw.includes('usage') && !raw.includes('TokenCount'))) return null;
    const t = raw.trim();
    if (t.startsWith('{')) {
        try { const hit = extractUsageFromObj(JSON.parse(t)); if (hit) return hit; } catch (_) {}
    }
    let found = null;
    const lines = raw.split(/\r?\n/);
    for (let i = lines.length - 1; i >= 0; i--) {
        const ln = lines[i].trim();
        if (!ln || ln === 'data: [DONE]') continue;
        const jsonStr = ln.startsWith('data:') ? ln.slice(5).trim() : ln;
        if (!jsonStr.startsWith('{') || (!jsonStr.includes('usage') && !jsonStr.includes('TokenCount'))) continue;
        try {
            const hit = extractUsageFromObj(JSON.parse(jsonStr));
            if (hit) { found = hit; break; }
        } catch (_) {}
    }
    return found;
}

function installUsageObserver() {
    if (globalThis.__cnUsageObserverInstalled || typeof globalThis.fetch !== 'function') return;
    globalThis.__cnUsageObserverInstalled = true;
    const origFetch = globalThis.fetch.bind(globalThis);
    globalThis.fetch = async function (...args) {
        const res = await origFetch(...args);
        try {
            if (!isInternalApiCall() && res && res.ok) {
                const reqUrl = typeof args[0] === 'string' ? args[0] : String(args[0]?.url || '');
                if (/\/api\/backends\/(?:chat|text)-completions\/generate/i.test(reqUrl)) {
                    const cloned = res.clone();
                    (async () => {
                        let tail = '';
                        if (cloned.body && typeof cloned.body.getReader === 'function') {
                            const reader = cloned.body.getReader();
                            const dec = new TextDecoder('utf-8');
                            while (true) {
                                const { value, done } = await reader.read();
                                if (done) break;
                                if (value) {
                                    tail += dec.decode(value, { stream: true });
                                    if (tail.length > 6144) tail = tail.slice(-4096);
                                }
                            }
                            tail += dec.decode();
                        } else {
                            tail = await cloned.text();
                        }
                        const hit = parseUsageFromText(tail);
                        if (hit && hit.promptTokens > 0) {
                            const d = getChatData();
                            d.lastRealUsage = { ...hit, at: Date.now() };
                            saveChatData().catch(() => {});
                            renderDrawer();
                        }
                    })().catch(() => {});
                }
            }
        } catch (_) {}
        return res;
    };
}

let _inited = false;
function initChronosNote() {
    if (_inited) return;
    const ctx = getCtx();
    if (!ctx) return;
    _inited = true;

    getSettings();
    installUsageObserver();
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
            'MORE_MESSAGES_LOADED',
        ]) {
            if (ev[key]) src.on(ev[key], scheduleRender);
        }
        if (ev.MESSAGE_DELETED) {
            src.on(ev.MESSAGE_DELETED, () => {
                pruneMemoryForDeletedFloors().then((removed) => {
                    scheduleRender();
                    if (removed > 0) toast(`已同步清理 ${removed} 条关联记忆（可在记忆页撤销）`, 'info');
                }).catch(() => scheduleRender());
            });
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

})();
