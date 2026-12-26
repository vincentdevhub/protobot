/** Client-side illustrative task decomposition — no paid model API. */

export type MicroTask = {
  id: string
  title: string
  description: string
  doneWhen: string
  /** Wave index: tasks in the same wave can run in parallel */
  wave: number
  estimatedTokens: number
  estimatedMinutes: number
}

export type DecomposeResult = {
  ideaSummary: string
  waves: { wave: number; label: string; tasks: MicroTask[] }[]
  tasks: MicroTask[]
  totalEstimatedTokens: number
  totalEstimatedMinutes: number
  /** Wall-clock if waves run in parallel (sum of max per wave) */
  parallelEstimatedMinutes: number
}

type Blueprint = {
  match: RegExp
  tasks: Omit<MicroTask, 'id' | 'wave' | 'estimatedTokens' | 'estimatedMinutes'>[]
  waves: number[]
  tokenBase: number[]
  minuteBase: number[]
}

const DEFAULT_BLUEPRINT: Blueprint = {
  match: /.*/,
  tasks: [
    {
      title: '釐清範圍與成功標準',
      description: '把點子收斂成一句目標、三個必做功能，以及明確的不做清單。',
      doneWhen: '寫下一頁範圍說明，含目標、必做、不做，且能獨立閱讀。',
    },
    {
      title: '搭起可點擊的骨架畫面',
      description: '用靜態或假資料做出主流程的空殼 UI，先不接真實後端。',
      doneWhen: '主路徑至少兩步可點，版面與文案就位，無空白死路。',
    },
    {
      title: '定義假資料與狀態模型',
      description: '列出核心實體與範例資料，讓畫面與邏輯能先跑起來。',
      doneWhen: '有一份 typed 假資料檔，畫面能靠它渲染完整結果。',
    },
    {
      title: '接上核心互動邏輯',
      description: '把輸入→處理→輸出串起來，錯誤與空狀態也要處理。',
      doneWhen: '用兩組不同輸入手動驗證，結果與錯誤提示都正確。',
    },
    {
      title: '補上驗收清單與 Demo 腳本',
      description: '寫出點擊路徑與截圖檢查點，方便平行 Agent 對齊完成定義。',
      doneWhen: 'README 有點擊路徑、如何啟動，以及哪些是 stub。',
    },
  ],
  waves: [0, 1, 1, 2, 2],
  tokenBase: [8_000, 22_000, 14_000, 28_000, 10_000],
  minuteBase: [25, 50, 35, 55, 30],
}

const BLUEPRINTS: Blueprint[] = [
  {
    match: /app|應用|網站|web|saas|儀表|dashboard|工具/i,
    tasks: [
      {
        title: '寫下產品一句話與使用者故事',
        description: '鎖定一位主要使用者、一個痛點，以及最短可用路徑。',
        doneWhen: '有一句定位文案與 2–3 個使用者故事，可直接當任務標題。',
      },
      {
        title: '設計資訊架構與路由草圖',
        description: '列出頁面／區塊與導覽，標出首屏必見內容。',
        doneWhen: '有一張 IA 清單或簡單線框，涵蓋首屏與結果頁。',
      },
      {
        title: '建立 UI 殼與視覺變數',
        description: '定好色彩、字級與關鍵元件，做出可點的空殼。',
        doneWhen: '首屏與結果區可切換，樣式變數寫在 CSS 裡。',
      },
      {
        title: '實作核心轉換邏輯（假資料）',
        description: '把輸入變成可展示的結果結構，全部在客戶端完成。',
        doneWhen: '送出後一定產生至少 3 筆結構化結果，空輸入有提示。',
      },
      {
        title: '串起 Demo 路徑與估計量標籤',
        description: '標示估算 Token／時間，並寫清哪些是示意資料。',
        doneWhen: '結果頁每個項目與總覽都有「估算」標籤，README 說明 stub。',
      },
    ],
    waves: [0, 0, 1, 1, 2],
    tokenBase: [9_000, 12_000, 24_000, 26_000, 11_000],
    minuteBase: [20, 30, 55, 50, 25],
  },
  {
    match: /bot|agent|機器人|自動化|爬|腳本|script/i,
    tasks: [
      {
        title: '定義 Agent 輸入輸出契約',
        description: '寫清觸發條件、輸入欄位、成功／失敗輸出格式。',
        doneWhen: '有一份契約文件或型別定義，範例輸入輸出齊全。',
      },
      {
        title: '拆出可平行的子工具邊界',
        description: '把工作切成互不阻塞的步驟，標出依賴箭頭。',
        doneWhen: '任務圖至少兩條可平行路徑，依賴關係清楚。',
      },
      {
        title: '實作本地模擬執行器',
        description: '用 stub／假回應模擬 Agent 回合，不呼叫付費 API。',
        doneWhen: '按下執行會跑完示意流程並顯示結果，全程離線可重現。',
      },
      {
        title: '加上消耗儀表（估算）',
        description: '為每步標示預估 Token 與時間，並標明為估算。',
        doneWhen: '每步與總覽都顯示估算數字與「估算」字樣。',
      },
      {
        title: '整理挑戰規則與驗收腳本',
        description: '寫出點擊路徑，方便他人用分享連結直接驗收。',
        doneWhen: '文件含點擊路徑與「未實際啟動 Agent」的說明。',
      },
    ],
    waves: [0, 0, 1, 1, 2],
    tokenBase: [10_000, 14_000, 30_000, 12_000, 9_000],
    minuteBase: [25, 35, 60, 30, 20],
  },
  {
    match: /遊戲|game|挑戰|quiz|競技/i,
    tasks: [
      {
        title: '定義關卡規則與勝敗條件',
        description: '寫清玩家目標、計分方式與一局多長。',
        doneWhen: '規則卡可獨立閱讀，含勝敗與重玩條件。',
      },
      {
        title: '準備示意題庫或關卡資料',
        description: '用本地 JSON／常數做出至少一輪可玩內容。',
        doneWhen: '資料檔可驅動一整輪流程，無需外部 API。',
      },
      {
        title: '做出遊玩主迴圈 UI',
        description: '開始→進行→結算三態可切換，動效點到為止。',
        doneWhen: '手動走完一局，狀態不會卡住或空白。',
      },
      {
        title: '加上進度與消耗提示',
        description: '顯示預估時間／Token 風格的挑戰儀表（示意）。',
        doneWhen: '畫面有估算標籤，結算頁總覽清楚。',
      },
      {
        title: '寫 Demo 腳本給平行驗收',
        description: '列出截圖檢查點與空狀態行為。',
        doneWhen: '文件寫明空輸入／重玩路徑與 stub 說明。',
      },
    ],
    waves: [0, 1, 1, 2, 2],
    tokenBase: [8_000, 16_000, 28_000, 10_000, 8_000],
    minuteBase: [20, 40, 55, 25, 20],
  },
]

function pickBlueprint(idea: string): Blueprint {
  for (const bp of BLUEPRINTS) {
    if (bp.match.test(idea)) return bp
  }
  return DEFAULT_BLUEPRINT
}

function hashSeed(text: string): number {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function jitter(seed: number, index: number, base: number, spread: number): number {
  const n = ((seed >>> (index % 16)) ^ (index * 2654435761)) >>> 0
  const f = (n % 1000) / 1000
  return Math.round(base * (1 - spread + f * spread * 2))
}

function summarize(idea: string): string {
  const trimmed = idea.trim().replace(/\s+/g, ' ')
  if (trimmed.length <= 72) return trimmed
  return `${trimmed.slice(0, 69)}…`
}

export function decomposeIdea(idea: string): DecomposeResult {
  const bp = pickBlueprint(idea)
  const seed = hashSeed(idea.trim())
  const lengthFactor = Math.min(1.35, 0.85 + idea.trim().length / 400)

  const tasks: MicroTask[] = bp.tasks.map((t, i) => ({
    ...t,
    id: `t${i + 1}`,
    wave: bp.waves[i] ?? 0,
    estimatedTokens: jitter(seed, i, Math.round(bp.tokenBase[i] * lengthFactor), 0.12),
    estimatedMinutes: jitter(seed, i + 7, Math.round(bp.minuteBase[i] * lengthFactor), 0.1),
  }))

  const waveIndexes = [...new Set(tasks.map((t) => t.wave))].sort((a, b) => a - b)
  const waveLabels = ['第一波 · 可立刻平行', '第二波 · 接上前波產出', '第三波 · 收斂與驗收']

  const waves = waveIndexes.map((wave) => ({
    wave,
    label: waveLabels[wave] ?? `第 ${wave + 1} 波`,
    tasks: tasks.filter((t) => t.wave === wave),
  }))

  const totalEstimatedTokens = tasks.reduce((s, t) => s + t.estimatedTokens, 0)
  const totalEstimatedMinutes = tasks.reduce((s, t) => s + t.estimatedMinutes, 0)
  const parallelEstimatedMinutes = waves.reduce(
    (s, w) => s + Math.max(...w.tasks.map((t) => t.estimatedMinutes)),
    0,
  )

  return {
    ideaSummary: summarize(idea),
    waves,
    tasks,
    totalEstimatedTokens,
    totalEstimatedMinutes,
    parallelEstimatedMinutes,
  }
}

export function formatTokens(n: number): string {
  if (n >= 1000) {
    const k = n / 1000
    return `${k >= 10 ? Math.round(k) : k.toFixed(1).replace(/\.0$/, '')}k`
  }
  return String(n)
}

export function formatMinutes(m: number): string {
  if (m < 60) return `約 ${m} 分鐘`
  const h = Math.floor(m / 60)
  const rem = m % 60
  if (rem === 0) return `約 ${h} 小時`
  return `約 ${h} 小時 ${rem} 分`
}
