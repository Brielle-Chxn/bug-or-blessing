import { useState, useEffect } from "react"
import "./index.css"

type FortuneResult = {
  message: string
  score: number
  date: string
}

const fortunes: string[] = [
  "วันนี้โค้ดผ่านตั้งแต่ครั้งแรก ✨",
  "จะเจอบัคตอนใกล้ส่งงาน 😭",
  "อาจารย์จะสุ่มเรียกชื่อแก",
  "มีคนชมว่า UI สวยแบบงง ๆ",
  "ระวังลืม push ขึ้น GitHub",
  "เขียน 5 ชั่วโมงแต่หาสาเหตุ 2 วัน",
  "วันนี้มีเกณฑ์ commit แล้วลืมเขียน message",
  "รอเมมอครึ่งชั่วโมง",
  "ก๋วยเตี๋ยวไก่หมด",
  "แอร์หนาวเหมือนอยู่ขั้วโลก",
  "ระวังลื่น",
  "กี้ดดดด ระวังตื่นไม่ทันนะคะคุนน้า",
  "จารปล่อยเลท ข้าวเที่ยงหมด",
  "เพื่อนรักบอกจะมาแต่ไม่มา",
  "นาฬิกาไม่ปลุกแต่เรียนแปดโมง",
  "ลืมเม้าส์ไว้ที่ห้องเรียน",
  "โดนมิสแกรนด์",
  "อกหักรักเกย์",
  "สเตรทหลอกให้รัก สมน้ำหน้า"

]

function App() {
  const [result, setResult] = useState<FortuneResult | null>(null)
  const [history, setHistory] = useState<FortuneResult[]>([])

  useEffect(() => {
    const saved = localStorage.getItem("fortune-history")
    if (saved) {
      setHistory(JSON.parse(saved) as FortuneResult[])
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("fortune-history", JSON.stringify(history))
  }, [history])

  const handleRandom = () => {
    const randomIndex = Math.floor(Math.random() * fortunes.length)
    const randomScore = Math.floor(Math.random() * 101)

    const newResult: FortuneResult = {
      message: fortunes[randomIndex],
      score: randomScore,
      date: new Date().toLocaleString()
    }

    setResult(newResult)
    setHistory(prev => [newResult, ...prev])
  }

  const getBackgroundColor = () => {
    if (!result) return "#b5b31a"
    if (result.score > 70) return "#1e3a8a"
    if (result.score > 60) return "#07ba3a"
    if (result.score > 50) return "#6d0778"
    if (result.score > 40) return "#0f766e"
    if (result.score > 30) return "#e38b11e4"
    return "#7f1d1d"
  }

  return (
    <div
      className="app-container"
      style={{ background: getBackgroundColor() }}
    >
      <h1 className="title">🔮 ดูดวงฟรี แต่ไม่แม่น 🔮</h1>

      <button onClick={handleRandom} className="fortune-btn">
        สุ่มกาลีกาลีสุ่ม
      </button>

      {result && (
        <div className="result-card">
          <h2>{result.message}</h2>
          <p className="score">{result.score}%</p>
          <small>{result.date}</small>
        </div>
      )}
    </div>
  )
}

export default App