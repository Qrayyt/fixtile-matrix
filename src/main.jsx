
import React, { useRef } from "react";
import { createRoot } from "react-dom/client";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight, ShieldCheck, Factory, FlaskConical, Waves, Gauge, Ruler,
  Check, AlertTriangle, Hexagon, Sparkles, MousePointer2, Menu
} from "lucide-react";
import "./styles.css";

const specs = [
  ["R11 / R12", "противоскольжение"],
  ["ISO 10545", "испытания"],
  ["UGL", "through-body"],
  ["PRO", "виброукладка"],
  ["≤ 0.5%", "водопоглощение"],
];

const problems = [
  ["Химия", "агрессивные среды разрушают стандартные покрытия"],
  ["Влага", "вода и загрязнения создают риск скольжения"],
  ["Пустоты", "ручная укладка оставляет слабые зоны"],
  ["Простои", "ремонт пола бьёт по экономике объекта"],
];

const stack = [
  { n: "01", name: "Бетонное основание", text: "База всей системы. От основания зависит стабильность финишного покрытия.", color: "concrete" },
  { n: "02", name: "Грунтовка Fixtile GLS100", text: "Связывает основание и следующий слой, повышая адгезию конструкции.", color: "primer" },
  { n: "03", name: "Сетка Fixtile X-Bond", text: "Армирующий слой для распределения нагрузки и стабилизации системы.", color: "mesh" },
  { n: "04", name: "Гидроизоляция Fixtile SPU", text: "Защита от влаги и агрессивной среды в технических помещениях.", color: "hydro" },
  { n: "05", name: "Клей Fixtile ELS700", text: "Химстойкое соединение между системой и финишной плиткой.", color: "glue" },
  { n: "06", name: "Плитка Fixtile MATRIX", text: "Финишное промышленное покрытие с микротекстурой и through-body структурой.", color: "tile" },
];

const tech = [
  [ShieldCheck, "Безопасность", "R11/R12 и микротекстура для устойчивого сцепления."],
  [FlaskConical, "Химстойкость", "Для цехов, моющих средств и агрессивных сред."],
  [Gauge, "Износостойкость", "Through-body структура сохраняет свойства при эксплуатации."],
  [Waves, "Низкое водопоглощение", "Снижает риск разрушения во влажных помещениях."],
  [Ruler, "Плоскостность", "PRO-укладка помогает получить ровную рабочую поверхность."],
  [Factory, "Промышленная логика", "Система рассчитана на реальную нагрузку объекта."],
];

const apps = [
  "Пищевое производство", "Молочные цеха", "Склады", "Автоиндустрия",
  "Гаражи", "Здравоохранение", "Общепит", "Образовательные учреждения", "Места продаж"
];

function Section({ id, className = "", children }) {
  return <section id={id} className={`section ${className}`}>{children}</section>;
}

function MatrixTile({ className = "" }) {
  return (
    <div className={`matrix-tile ${className}`}>
      <div className="tile-top" />
      <div className="tile-side side-a" />
      <div className="tile-side side-b" />
      <div className="tile-noise" />
    </div>
  );
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const r = useTransform(scrollYProgress, [0, 1], [0, -12]);

  return (
    <Section id="hero" className="hero">
      <div className="nav">
        <b>PSL</b>
        <span>Fixtile MATRIX</span>
        <div className="nav-links">
          <a href="#stack">Пирог</a>
          <a href="#classic">Classic / PRO</a>
        </div>
        <button className="mobile-menu"><Menu size={18}/></button>
      </div>

      <div ref={ref} className="hero-grid">
        <div className="hero-copy">
          <motion.div className="eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
            Industrial tile system
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>
            Fixtile<br />MATRIX
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
            Инженерная плиточная система для помещений, где пол каждый день принимает химию, влагу, технику и механическую нагрузку.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}>
            <a className="button" href="#stack">Смотреть пирог <ArrowRight size={18} /></a>
            <a className="button ghost" href="#tech">Характеристики</a>
          </motion.div>
        </div>

        <motion.div className="hero-stage" style={{ y, rotate: r }}>
          <div className="halo h1" />
          <div className="halo h2" />
          <div className="hero-label">through-body UGL</div>
          <MatrixTile />
        </motion.div>
      </div>

      <div className="spec-row">
        {specs.map((item) => (
          <div className="spec" key={item[0]}>
            <b>{item[0]}</b><span>{item[1]}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Problem() {
  return (
    <Section id="problem" className="dark">
      <div className="split">
        <div>
          <div className="eyebrow">Не обычная плитка</div>
          <h2>Промышленный пол не должен быть расходником.</h2>
          <p>Ошибка в материале или укладке быстро превращается в ремонт, простой и риски для персонала.</p>
        </div>
        <div className="problem-grid">
          {problems.map((p, i) => (
            <motion.div className="problem-card" key={p[0]} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}>
              <AlertTriangle size={20} />
              <b>{p[0]}</b>
              <span>{p[1]}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function LayerVisual({ layer, index }) {
  return (
    <div className={`mobile-layer-wrap ${index % 2 ? "flip" : ""}`}>
      <div className={`stack-layer static ${layer.color}`}>
        {layer.color === "mesh" && <div className="mesh-lines" />}
        {layer.color === "tile" && <div className="tile-cells"><span/><span/><span/><span/></div>}
      </div>
    </div>
  );
}

function StackReveal() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <>
      <section id="stack" ref={ref} className="stack-reveal desktop-stack">
        <div className="sticky">
          <div className="stack-left">
            <div className="eyebrow">Системный пирог</div>
            <h2>Слой за слоем система превращается в промышленное покрытие.</h2>
            <p>Каждый слой появляется по мере прокрутки, а рядом меняется пояснение.</p>
            <div className="scroll-hint"><MousePointer2 size={16} /> Прокрути вниз</div>
          </div>

          <div className="stack-stage">
            <div className="plate-shadow" />
            {stack.map((layer, i) => {
              const start = i / stack.length;
              const end = (i + 0.9) / stack.length;
              const opacity = useTransform(scrollYProgress, [start, end], [i === 0 ? 1 : 0, 1]);
              const y = useTransform(scrollYProgress, [start, end], [140 - i * 4, -i * 42]);
              const scale = useTransform(scrollYProgress, [start, end], [0.94, 1]);
              return (
                <motion.div key={layer.name} className={`stack-layer ${layer.color}`} style={{ opacity, y, scale, zIndex: i + 1 }}>
                  {layer.color === "mesh" && <div className="mesh-lines" />}
                  {layer.color === "tile" && <div className="tile-cells"><span/><span/><span/><span/></div>}
                </motion.div>
              );
            })}
          </div>

          <div className="stack-info">
            {stack.map((layer, i) => {
              const start = Math.max(0, (i - 0.15) / stack.length);
              const mid = i / stack.length;
              const end = Math.min(1, (i + 0.85) / stack.length);
              const opacity = useTransform(scrollYProgress, [start, mid, end], [0, 1, i === stack.length - 1 ? 1 : 0.1]);
              const x = useTransform(scrollYProgress, [start, mid], [40, 0]);
              return (
                <motion.div className="stack-copy-card" key={layer.name} style={{ opacity, x }}>
                  <div className="stack-number">{layer.n}</div>
                  <h3>{layer.name}</h3>
                  <p>{layer.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mobile-stack">
        <div className="mobile-stack-head">
          <div className="eyebrow">Системный пирог</div>
          <h2>Система собирается слой за слоем.</h2>
          <p>На телефонах и планшетах пирог показан как быстрые карточки, чтобы сайт не лагал и нормально читался.</p>
        </div>
        <div className="mobile-layer-list">
          {stack.map((layer, i) => (
            <motion.div className="mobile-layer-card" key={layer.name} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }}>
              <LayerVisual layer={layer} index={i} />
              <div>
                <div className="stack-number">{layer.n}</div>
                <h3>{layer.name}</h3>
                <p>{layer.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}

function ClassicPro() {
  const columns = [
    ["Classic", "Классическая технология для стандартных задач", ["Ручная корректировка", "Зависит от мастера", "Подходит для небольших площадей", "Требует контроля плоскости"]],
    ["PRO", "Виброукладка для плотного прилегания и предсказуемого результата", ["Виброуплотнение", "Минимизация пустот", "Высокая плоскостность", "Оптимально для больших площадей"]],
  ];

  return (
    <Section id="classic" className="comparison">
      <div className="center-copy">
        <div className="eyebrow">Classic / PRO</div>
        <h2>Два сценария укладки. Одна инженерная логика.</h2>
      </div>
      <div className="compare-grid">
        {columns.map((col, idx) => (
          <div className={`compare-card ${idx === 1 ? "pro" : ""}`} key={col[0]}>
            <div className="compare-head"><h3>{col[0]}</h3><p>{col[1]}</p></div>
            <div className="compare-scene"><MatrixTile className="mini" />{idx === 1 && <div className="vibration"><span/><span/><span/></div>}</div>
            {col[2].map((x) => <div className="check" key={x}><Check size={16} />{x}</div>)}
          </div>
        ))}
      </div>
    </Section>
  );
}

function Technology() {
  return (
    <Section id="tech" className="tech">
      <div className="center-copy">
        <div className="eyebrow">Характеристики</div>
        <h2>Смысл цифр — не в таблице, а в ресурсе объекта.</h2>
      </div>
      <div className="tech-grid">
        {tech.map(([Icon, title, text], i) => (
          <motion.div className="tech-card" key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}>
            <Icon /><h3>{title}</h3><p>{text}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

function Applications() {
  return (
    <Section id="apps" className="dark apps">
      <div className="split compact">
        <div><div className="eyebrow">Применение</div><h2>Для помещений, где покрытие работает каждый день.</h2></div>
        <p>Пищевые производства, склады, цеха, медицина, общепит и технические зоны с повышенными требованиями к безопасности и износостойкости.</p>
      </div>
      <div className="app-grid">
        {apps.map((a) => <div className="app" key={a}><Hexagon size={18}/><span>{a}</span></div>)}
      </div>
    </Section>
  );
}

function Formats() {
  return (
    <Section id="formats" className="formats">
      <div className="center-copy">
        <div className="eyebrow">Форматы</div>
        <h2>Прямоугольная. Квадратная. Шестигранная.</h2>
        <p>Формат выбирается под объект, геометрию пространства и эксплуатационную задачу.</p>
      </div>
      <div className="format-stage">
        <div className="format rect">прямоугольная</div>
        <div className="format hex">шестигранная</div>
        <div className="format square">квадратная</div>
      </div>
    </Section>
  );
}

function Owner() {
  return (
    <Section id="owner" className="owner">
      <div className="owner-card">
        <Sparkles size={34}/>
        <h2>Итог для собственника</h2>
        <p>Пол перестаёт быть постоянной проблемой и становится стабильным элементом инфраструктуры: меньше ремонта, меньше простоев, понятнее эксплуатация.</p>
        <div className="owner-tags"><span>Безопаснее</span><span>Долговечнее</span><span>Предсказуемее</span></div>
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" className="contact dark">
      <div>
        <div className="eyebrow">PSL</div>
        <h2>Подберём систему под объект.</h2>
        <p>Готовый responsive-прототип под телефон, планшет, ноутбук и большой экран.</p>
        <a className="button" href="mailto:info@polymer-system.ru">Запросить спецификацию <ArrowRight size={18}/></a>
      </div>
      <div className="contact-visual">
        <MatrixTile />
        <div className="contact-card"><b>8-800-551-41-45</b><span>polymer-system.ru</span></div>
      </div>
    </Section>
  );
}

function App() {
  return (
    <>
      <Hero />
      <Problem />
      <StackReveal />
      <ClassicPro />
      <Technology />
      <Applications />
      <Formats />
      <Owner />
      <Contact />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
