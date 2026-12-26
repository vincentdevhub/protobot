import { useId, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  decomposeIdea,
  formatMinutes,
  formatTokens,
  type DecomposeResult,
} from './lib/decompose'
import './App.css'

const PLACEHOLDER =
  '例如：做一個把會議錄音轉成待辦清單的小工具，先不接真實語音 API，用假文字演示完整流程…'

export default function App() {
  const [idea, setIdea] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<DecomposeResult | null>(null)
  const [isBurning, setIsBurning] = useState(false)
  const inputId = useId()
  const resultRef = useRef<HTMLElement>(null)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = idea.trim()
    if (!trimmed) {
      setError('先貼上你的 Side Project 點子，才能點燃拆解。')
      setResult(null)
      return
    }

    setError(null)
    setIsBurning(true)

    // Brief playful pause — local heuristic only, no network / paid API.
    window.setTimeout(() => {
      const next = decomposeIdea(trimmed)
      setResult(next)
      setIsBurning(false)
      window.requestAnimationFrame(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }, 420)
  }

  return (
    <div className="page">
      <div className="atmosphere" aria-hidden="true" />

      <header className="hero">
        <p className="brand">Token 燃燒挑戰器</p>
        <h1 className="headline">把半成品點子燒成可平行的微型任務</h1>
        <p className="lede">
          貼上未完成的 Side Project，立刻拿到幾小時內能跑完的任務清單——含估算
          Token 與時間。純示意，不會真的啟動 Agent。
        </p>
      </header>

      <main className="main">
        <form className="burn-form" onSubmit={handleSubmit} noValidate>
          <label className="field-label" htmlFor={inputId}>
            Side Project 點子
          </label>
          <textarea
            id={inputId}
            className="idea-input"
            name="idea"
            rows={5}
            value={idea}
            onChange={(e) => {
              setIdea(e.target.value)
              if (error) setError(null)
            }}
            placeholder={PLACEHOLDER}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'idea-error' : undefined}
          />
          {error ? (
            <p id="idea-error" className="form-error" role="alert">
              {error}
            </p>
          ) : null}
          <div className="form-actions">
            <button type="submit" className="burn-btn" disabled={isBurning}>
              <span className="burn-btn__flame" aria-hidden="true" />
              {isBurning ? '燃燒拆解中…' : '點燃拆解'}
            </button>
            <p className="form-hint">本地啟發式估算 · 無付費模型呼叫</p>
          </div>
        </form>

        {result ? (
          <section
            className="results"
            ref={resultRef}
            aria-live="polite"
            aria-label="微型任務清單"
          >
            <div className="results-head">
              <div>
                <p className="eyebrow">挑戰清單已就緒</p>
                <h2 className="results-title">針對「{result.ideaSummary}」</h2>
              </div>
              <dl className="totals">
                <div className="totals__item">
                  <dt>整份清單 · 估算 Token</dt>
                  <dd>
                    <span className="num">{formatTokens(result.totalEstimatedTokens)}</span>
                    <span className="estimate-tag">估算</span>
                  </dd>
                </div>
                <div className="totals__item">
                  <dt>若全串行 · 估算時間</dt>
                  <dd>
                    <span className="num">{formatMinutes(result.totalEstimatedMinutes)}</span>
                    <span className="estimate-tag">估算</span>
                  </dd>
                </div>
                <div className="totals__item totals__item--highlight">
                  <dt>平行燃燒 · 估算牆鐘時間</dt>
                  <dd>
                    <span className="num">
                      {formatMinutes(result.parallelEstimatedMinutes)}
                    </span>
                    <span className="estimate-tag">估算</span>
                  </dd>
                </div>
              </dl>
            </div>

            <ol className="waves">
              {result.waves.map((wave) => (
                <li key={wave.wave} className="wave">
                  <div className="wave__header">
                    <h3 className="wave__label">
                      <span className="wave__badge">平行組 {wave.wave + 1}</span>
                      {wave.label}
                    </h3>
                    <p className="wave__meta">
                      本波 {wave.tasks.length} 項可同時進行 · 估算牆鐘{' '}
                      {formatMinutes(Math.max(...wave.tasks.map((t) => t.estimatedMinutes)))}
                      <span className="estimate-tag">估算</span>
                    </p>
                  </div>
                  <ul className="task-list">
                    {wave.tasks.map((task) => (
                      <li key={task.id} className="task">
                        <div className="task__top">
                          <p className="task__id">{task.id}</p>
                          <h4 className="task__title">{task.title}</h4>
                        </div>
                        <p className="task__desc">{task.description}</p>
                        <p className="task__done">
                          <span className="task__done-label">完成標準</span>
                          {task.doneWhen}
                        </p>
                        <div className="task__metrics">
                          <span>
                            Token <strong>{formatTokens(task.estimatedTokens)}</strong>
                            <span className="estimate-tag">估算</span>
                          </span>
                          <span>
                            時間 <strong>{formatMinutes(task.estimatedMinutes)}</strong>
                            <span className="estimate-tag">估算</span>
                          </span>
                          <span className="task__parallel">
                            可與同組任務平行
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <p className="disclaimer">
              以上 Token 量與完成時間皆為示意估算，僅供挑戰節奏參考；本原型不會啟動
              Agent，也不會產生真實帳單。
            </p>
          </section>
        ) : null}
      </main>

      <footer className="footer">
        <p>Protobot · Token 燃燒挑戰器 · 單一頁原型</p>
      </footer>
    </div>
  )
}
