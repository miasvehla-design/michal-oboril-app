import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { GiDna1, GiMolecule } from "react-icons/gi";
import { FaCode, FaTerminal, FaFlask } from "react-icons/fa";
import { SiTypescript, SiReact } from "react-icons/si";
import "./App.css";

const amortizationData = [
  { age: 0, biochem: 0, coding: 0, coffee: 5 },
  { age: 5, biochem: 10, coding: 0, coffee: 10 },
  { age: 10, biochem: 30, coding: 2, coffee: 15 },
  { age: 15, biochem: 55, coding: 5, coffee: 20 },
  { age: 20, biochem: 80, coding: 15, coffee: 30 },
  { age: 25, biochem: 95, coding: 35, coffee: 45 },
  { age: 30, biochem: 90, coding: 60, coffee: 60 },
  { age: 35, biochem: 75, coding: 80, coffee: 70 },
  { age: 40, biochem: 60, coding: 95, coffee: 80 },
  { age: 41, biochem: 55, coding: 99, coffee: 85 },
];

const jokes = [
  {
    question: "Proč biochemici píší špatný kód?",
    answer: "Protože místo Git používají Gel a místo merge dělají hybridizaci!",
  },
  {
    question: "Jak debuguje biochemik?",
    answer: "Přidá ethidium bromide a sleduje, co se rozsvítí.",
  },
  {
    question: "Co je to stack overflow v biochemii?",
    answer: "Když pipeta přeteče. Zase.",
  },
  {
    question: "Kolik biochemiků je potřeba k výměně žárovky?",
    answer:
      "Jeden — ale musí nejdřív zjistit, jestli je to mRNA nebo DNA žárovka.",
  },
  {
    question: "Co řekl JavaScript enzymu?",
    answer:
      '"Callback hell? To je nic, ty ses někdy koukal dovnitř buněčného cyklu?"',
  },
];

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header className="hero">
        <div className="hero-icons">
          <GiDna1 className="icon-spin" />
          <SiReact className="icon-spin-slow" />
          <GiMolecule className="icon-bounce" />
        </div>
        <h1 className="title">
          Michal Obořil
          <span className="subtitle-head">— Biochemik v kódu —</span>
        </h1>
        <p className="tagline">🧬 Kde proteiny končí, pointery začínají 💻</p>
        <div className="tech-badges">
          <span className="badge badge-bio">
            <FaFlask /> Biochemist
          </span>
          <span className="badge badge-code">
            <FaCode /> Developer
          </span>
          <span className="badge badge-ts">
            <SiTypescript /> TypeScript
          </span>
        </div>
      </header>

      {/* Welcome */}
      <section className="section card glow-card">
        <div className="card-icon">
          <FaTerminal />
        </div>
        <h2>
          &gt; Zdarec, Michale!
          <span className="cursor">_</span>
        </h2>
        <p className="hantec">"Borec s pipetou i klávesnicou!" 🍺</p>
        <p className="subtitle-text">Jeden člověk. Dvě světy. Nekonečný stack.</p>
      </section>

      {/* 41 years */}
      <section className="section card birthday-card">
        <div className="birthday-content">
          <div className="age-display">
            <span className="age-number">41</span>
            <span className="age-unit">let</span>
          </div>
          <div className="birthday-text">
            <h2>
              <GiDna1 /> 41 let? To je teprv začátek kompilace!
            </h2>
            <p>
              V biochemii se říká, že buňka se dělí celý život.
              <br />
              V kódu se říká, že refactor nikdy nekončí.
              <br />
              <strong>Ty děláš obojí. Respect. 🙌</strong>
            </p>
            <div className="milestone-grid">
              <div className="milestone">
                <span className="m-icon">🔬</span>
                <span>Biochemie zvládnutá</span>
                <span className="m-status done">✓ DONE</span>
              </div>
              <div className="milestone">
                <span className="m-icon">💻</span>
                <span>Coding unlocked</span>
                <span className="m-status active">⚡ IN PROGRESS</span>
              </div>
              <div className="milestone">
                <span className="m-icon">🚀</span>
                <span>Full-stack biochemik</span>
                <span className="m-status pending">⏳ COMPILING...</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chart */}
      <section className="section card">
        <h2 className="section-title">
          <GiMolecule /> Graf amortizace života
        </h2>
        <p className="chart-desc">
          Jak biochemické znalosti postupně mutují v kódovací superschopnosti
          (a kafé zůstává konstantou)
        </p>
        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height={340}>
            <AreaChart
              data={amortizationData}
              margin={{ top: 10, right: 30, left: 0, bottom: 20 }}
            >
              <defs>
                <linearGradient id="colorBiochem" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.6} />
                  <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorCoding" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00ff9d" stopOpacity={0.7} />
                  <stop offset="95%" stopColor="#00ff9d" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorCoffee" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ff6b35" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#ff6b35" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2a3a" />
              <XAxis
                dataKey="age"
                stroke="#4a6080"
                tick={{ fill: "#7a9ab0", fontSize: 12 }}
                label={{
                  value: "Věk (let)",
                  position: "insideBottom",
                  offset: -10,
                  fill: "#7a9ab0",
                }}
              />
              <YAxis
                stroke="#4a6080"
                tick={{ fill: "#7a9ab0", fontSize: 12 }}
                label={{
                  value: "Úroveň (%)",
                  angle: -90,
                  position: "insideLeft",
                  fill: "#7a9ab0",
                }}
              />
              <Tooltip
                contentStyle={{
                  background: "#0d1b2a",
                  border: "1px solid #00d4ff",
                  borderRadius: "8px",
                  color: "#e0f0ff",
                }}
                labelFormatter={(v) => `Věk: ${v} let`}
              />
              <Legend wrapperStyle={{ paddingTop: "16px", color: "#7a9ab0" }} />
              <Area
                type="monotone"
                dataKey="biochem"
                name="Biochemie"
                stroke="#00d4ff"
                strokeWidth={2}
                fill="url(#colorBiochem)"
              />
              <Area
                type="monotone"
                dataKey="coding"
                name="Kódování"
                stroke="#00ff9d"
                strokeWidth={2}
                fill="url(#colorCoding)"
              />
              <Area
                type="monotone"
                dataKey="coffee"
                name="Kafé potřeba"
                stroke="#ff6b35"
                strokeWidth={2}
                fill="url(#colorCoffee)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="chart-note">
          * Data získána pomocí <code>git blame</code> na laboratoři.
        </p>
      </section>

      {/* Jokes */}
      <section className="section">
        <h2 className="section-title">
          <FaCode /> Programátorské hlášky z GDocs
        </h2>
        <div className="jokes-grid">
          {jokes.map((joke, i) => (
            <div key={i} className="joke-card">
              <p className="joke-q">❓ {joke.question}</p>
              <p className="joke-a">💡 {joke.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-icons">
          <GiDna1 />
          <FaCode />
          <GiMolecule />
        </div>
        <p>
          Vytvořeno s <span className="heart">❤️</span> ,{" "}
          <span className="coffee">☕</span> a <span className="dna">🧬</span>{" "}
          pro Michala
        </p>
        <p className="footer-sub">
          <code>v41.0.0-birthday-release</code> — All pipettes reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
