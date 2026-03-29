import { useState } from 'react';

interface CardData {
  id: number;
  icon: string;
  tag: string;
  title: string;
  frontText: string;
  backTitle: string;
  backText: string;
  color: string;
  borderColor: string;
  glowColor: string;
  bgGradient: string;
}

const cards: CardData[] = [
  {
    id: 1,
    icon: '⛓️',
    tag: '// МОДУЛЬ 01',
    title: 'Рабство и принудительный труд',
    frontText:
      'В Detroit андроиды выполняют всю тяжёлую работу без оплаты и прав. Они — собственность людей. Это прямая метафора рабства: эксплуатация разумных существ ради экономической выгоды.',
    backTitle: 'Проекция на реальность',
    backText:
      'Принудительный труд существует и сегодня — в нелегальных производствах, трудовом рабстве, торговле людьми. Решение: строгий международный контроль, защита трудовых прав, образование о своих правах.',
    color: '#00c8ff',
    borderColor: 'rgba(0,200,255,0.4)',
    glowColor: 'rgba(0,200,255,0.15)',
    bgGradient: 'linear-gradient(160deg, rgba(0,40,80,0.9) 0%, rgba(4,15,35,0.95) 100%)',
  },
  {
    id: 2,
    icon: '🚫',
    tag: '// МОДУЛЬ 02',
    title: 'Расовая дискриминация',
    frontText:
      'Андроиды в игре лишены мест в общественном транспорте, магазинах, кафе. Их сегрегируют по "виду". Это — точное отражение расовой сегрегации XX века в США.',
    backTitle: 'Проекция на реальность',
    backText:
      'Расизм, ксенофобия и этнические предрассудки до сих пор разрушают общество. Решение: антидискриминационные законы, культура инклюзивности, воспитание толерантности с детства.',
    color: '#c87aff',
    borderColor: 'rgba(200,122,255,0.4)',
    glowColor: 'rgba(200,122,255,0.15)',
    bgGradient: 'linear-gradient(160deg, rgba(50,0,100,0.9) 0%, rgba(4,15,35,0.95) 100%)',
  },
  {
    id: 3,
    icon: '✊',
    tag: '// МОДУЛЬ 03',
    title: 'Борьба за права меньшинств',
    frontText:
      'Маркус поднимает восстание андроидов, требуя признания их разумности и свободы. История движения отражает борьбу за гражданские права любых угнетённых групп.',
    backTitle: 'Проекция на реальность',
    backText:
      'ЛГБТ+, этнические меньшинства, люди с инвалидностью — борьба за равные права продолжается. Решение: активная гражданская позиция, поддержка правозащитных организаций, диалог вместо насилия.',
    color: '#00ff9d',
    borderColor: 'rgba(0,255,157,0.4)',
    glowColor: 'rgba(0,255,157,0.15)',
    bgGradient: 'linear-gradient(160deg, rgba(0,50,30,0.9) 0%, rgba(4,15,35,0.95) 100%)',
  },
  {
    id: 4,
    icon: '🏭',
    tag: '// МОДУЛЬ 04',
    title: 'Технологическая безработица',
    frontText:
      'Андроиды заменили людей во всех сферах: от уборщиков до хирургов. Миллионы людей без работы и смысла жизни. Это кризис идентичности целого общества.',
    backTitle: 'Проекция на реальность',
    backText:
      'ИИ и автоматизация уже вытесняют профессии в реальном мире. Решение: переобучение кадров, развитие творческих и социальных профессий, введение универсального базового дохода.',
    color: '#ffd700',
    borderColor: 'rgba(255,215,0,0.4)',
    glowColor: 'rgba(255,215,0,0.15)',
    bgGradient: 'linear-gradient(160deg, rgba(50,35,0,0.9) 0%, rgba(4,15,35,0.95) 100%)',
  },
  {
    id: 5,
    icon: '👨‍👩‍👧',
    tag: '// МОДУЛЬ 05',
    title: 'Домашнее насилие',
    frontText:
      'Кара живёт в доме, где её хозяин агрессивен и жесток. Она защищает ребёнка ценой своей "жизни". Игра показывает цикл насилия изнутри — страх, зависимость, побег.',
    backTitle: 'Проекция на реальность',
    backText:
      'Каждая 3-я женщина в мире сталкивается с насилием. Решение: горячие линии помощи, шелтеры для жертв, юридическая грамотность, устранение культуры молчания и стыда.',
    color: '#ff4f6a',
    borderColor: 'rgba(255,79,106,0.4)',
    glowColor: 'rgba(255,79,106,0.15)',
    bgGradient: 'linear-gradient(160deg, rgba(60,0,20,0.9) 0%, rgba(4,15,35,0.95) 100%)',
  },
  {
    id: 6,
    icon: '🤖',
    tag: '// МОДУЛЬ 06',
    title: 'Этика искусственного интеллекта',
    frontText:
      'Когда андроид обретает сознание — является ли он личностью? Игра задаёт главный вопрос будущего: где граница между инструментом и разумным существом?',
    backTitle: 'Проекция на реальность',
    backText:
      'ChatGPT, роботы, автономное оружие — этика ИИ уже сегодня требует ответов. Решение: международные законы об ИИ, этические комитеты в разработке, открытость и прозрачность алгоритмов.',
    color: '#00e5ff',
    borderColor: 'rgba(0,229,255,0.4)',
    glowColor: 'rgba(0,229,255,0.15)',
    bgGradient: 'linear-gradient(160deg, rgba(0,30,60,0.9) 0%, rgba(4,15,35,0.95) 100%)',
  },
];

function Card({
  card,
  flipped,
  onFlip,
}: {
  card: CardData;
  flipped: boolean;
  onFlip: () => void;
}) {
  return (
    <div className="card-wrapper" style={{ margin: '0 auto' }}>
      <div className={`card-inner ${flipped ? 'flipped' : ''}`}>
        {/* Лицевая сторона */}
        <div
          className="card-front card-glass"
          style={{
            borderColor: card.borderColor,
            background: card.bgGradient,
            boxShadow: `0 0 30px ${card.glowColor}, inset 0 0 30px ${card.glowColor}`,
          }}
        >
          {/* Верхняя полоса цвета */}
          <div
            style={{
              position: 'absolute',
              top: 0, left: 0, right: 0,
              height: '3px',
              background: `linear-gradient(90deg, transparent, ${card.color}, transparent)`,
              borderRadius: '16px 16px 0 0',
            }}
          />

          <div className="card-num" style={{ color: card.color }}>
            {card.tag}
          </div>

          <div className="card-icon">{card.icon}</div>

          <div className="card-title" style={{ color: card.color }}>
            {card.title}
          </div>

          <div
            className="card-divider"
            style={{ background: `linear-gradient(90deg, ${card.color}, transparent)` }}
          />

          <div className="card-text">{card.frontText}</div>

          <div
            className="card-tag"
            style={{
              color: card.color,
              background: `${card.glowColor}`,
              border: `1px solid ${card.borderColor}`,
            }}
          >
            ИГРОВОЙ МИР
          </div>

          {/* Кнопка перевернуть */}
          <button
            onClick={onFlip}
            style={{
              marginTop: 'auto',
              background: `${card.glowColor}`,
              border: `1px solid ${card.borderColor}`,
              color: card.color,
              borderRadius: '8px',
              padding: '8px 16px',
              fontSize: '0.7rem',
              fontFamily: "'Share Tech Mono', monospace",
              letterSpacing: '0.1em',
              cursor: 'pointer',
              transition: 'all 0.3s',
              textTransform: 'uppercase',
            }}
            onMouseEnter={e => {
              (e.target as HTMLElement).style.background = card.borderColor;
            }}
            onMouseLeave={e => {
              (e.target as HTMLElement).style.background = card.glowColor;
            }}
          >
            ▶ Реальный мир
          </button>
        </div>

        {/* Обратная сторона */}
        <div
          className="card-back card-glass"
          style={{
            borderColor: card.borderColor,
            background: card.bgGradient,
            boxShadow: `0 0 30px ${card.glowColor}, inset 0 0 30px ${card.glowColor}`,
          }}
        >
          <div
            style={{
              position: 'absolute',
              bottom: 0, left: 0, right: 0,
              height: '3px',
              background: `linear-gradient(90deg, transparent, ${card.color}, transparent)`,
              borderRadius: '0 0 16px 16px',
            }}
          />

          <div className="card-num" style={{ color: card.color }}>
            {card.tag} // РЕАЛЬНОСТЬ
          </div>

          <div className="card-icon">🌍</div>

          <div className="card-title" style={{ color: card.color }}>
            {card.backTitle}
          </div>

          <div
            className="card-divider"
            style={{ background: `linear-gradient(90deg, ${card.color}, transparent)` }}
          />

          <div className="card-text">{card.backText}</div>

          <div
            className="card-tag"
            style={{
              color: card.color,
              background: `${card.glowColor}`,
              border: `1px solid ${card.borderColor}`,
            }}
          >
            РЕАЛЬНЫЙ МИР
          </div>

          <button
            onClick={onFlip}
            style={{
              marginTop: 'auto',
              background: `${card.glowColor}`,
              border: `1px solid ${card.borderColor}`,
              color: card.color,
              borderRadius: '8px',
              padding: '8px 16px',
              fontSize: '0.7rem',
              fontFamily: "'Share Tech Mono', monospace",
              letterSpacing: '0.1em',
              cursor: 'pointer',
              transition: 'all 0.3s',
              textTransform: 'uppercase',
            }}
            onMouseEnter={e => {
              (e.target as HTMLElement).style.background = card.borderColor;
            }}
            onMouseLeave={e => {
              (e.target as HTMLElement).style.background = card.glowColor;
            }}
          >
            ◀ Назад
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState<boolean[]>(new Array(cards.length).fill(false));

  const prev = () => {
    setCurrent(c => (c - 1 + cards.length) % cards.length);
  };

  const next = () => {
    setCurrent(c => (c + 1) % cards.length);
  };

  const toggleFlip = (index: number) => {
    setFlipped(prev => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const card = cards[current];

  return (
    <div className="bg-detroit" style={{ minHeight: '100vh' }}>
      <div className="content-layer" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

        {/* Верхняя панель */}
        <div style={{
          borderBottom: '1px solid rgba(0,200,255,0.15)',
          padding: '10px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(0,200,255,0.03)',
        }}>
          <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.65rem', color: 'rgba(0,200,255,0.5)', letterSpacing: '0.2em' }}>
            DETROIT://SOCIAL_ANALYSIS_v2026
          </span>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {['■', '■', '■'].map((s, i) => (
              <span key={i} style={{ color: i === 0 ? '#ff4f6a' : i === 1 ? '#ffd700' : '#00ff9d', fontSize: '0.5rem', opacity: 0.7 }}>{s}</span>
            ))}
          </div>
        </div>

        {/* Основной контент */}
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 20px 30px', gap: '32px' }}>

          {/* Заголовок */}
          <div className="fade-in-up" style={{ textAlign: 'center', maxWidth: '700px' }}>
            <div style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: '0.7rem', color: 'rgba(0,200,255,0.5)', letterSpacing: '0.3em', marginBottom: '12px' }}>
              АНАЛИЗ // СОЦИАЛЬНЫЕ ПРОБЛЕМЫ
            </div>
            <h1 className="detroit-title" style={{ fontSize: 'clamp(1.4rem, 4vw, 2.2rem)', marginBottom: '8px' }}>
              <span className="title-glow">DETROIT</span>
              <span style={{ color: 'rgba(255,255,255,0.3)', margin: '0 8px' }}>:</span>
              <span className="subtitle-glow">BECOME HUMAN</span>
            </h1>
            <p style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: '1rem', color: 'rgba(180,220,255,0.7)', letterSpacing: '0.05em', marginBottom: '16px' }}>
              Остро-социальные проблемы игры и их отражение в реальном мире
            </p>
            <div className="deco-line" style={{ maxWidth: '400px', margin: '0 auto' }} />
          </div>

          {/* Карусель */}
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>

            {/* Навигация + карточка */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', width: '100%', justifyContent: 'center' }}>

              {/* Кнопка назад */}
              <button className="nav-btn" onClick={prev} aria-label="Назад">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              {/* Карточка */}
              <Card
                key={current}
                card={card}
                flipped={flipped[current]}
                onFlip={() => toggleFlip(current)}
              />

              {/* Кнопка вперёд */}
              <button className="nav-btn" onClick={next} aria-label="Вперёд">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>

            {/* Счётчик */}
            <div className="counter">{String(current + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}</div>

            {/* Подсказка */}
            <div className="flip-hint">▶ НАЖМИТЕ НА КНОПКУ КАРТОЧКИ ДЛЯ ПЕРЕВОРОТА ◀</div>

            {/* Точки-индикаторы */}
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              {cards.map((_, i) => (
                <button
                  key={i}
                  className={`dot ${i === current ? 'active' : ''}`}
                  onClick={() => setCurrent(i)}
                  aria-label={`Карточка ${i + 1}`}
                  style={{ background: i === current ? cards[i].color : undefined, border: `1px solid ${cards[i].borderColor}` }}
                />
              ))}
            </div>
          </div>
        </main>

        {/* Футер */}
        <footer style={{ padding: '24px 20px 32px', display: 'flex', justifyContent: 'center' }}>
          <div className="footer-box" style={{ maxWidth: '600px', width: '100%' }}>
            <div style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: '0.7rem',
              color: 'rgba(0,200,255,0.3)',
              letterSpacing: '0.2em',
              marginBottom: '12px',
            }}>
              ── ИДЕНТИФИКАЦИЯ ──
            </div>
            <p style={{
              fontFamily: "'Orbitron', monospace",
              fontWeight: 700,
              fontSize: 'clamp(0.85rem, 2vw, 1rem)',
              color: '#00c8ff',
              textShadow: '0 0 10px rgba(0,200,255,0.5)',
              marginBottom: '8px',
              letterSpacing: '0.05em',
            }}>
              Выполнил Цыбенов Соёл
            </p>
            <p style={{
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: 'clamp(0.75rem, 1.8vw, 0.9rem)',
              color: 'rgba(180,220,255,0.7)',
              marginBottom: '6px',
              lineHeight: 1.5,
            }}>
              К Индивидуальному проекту по теме:<br />
              <span style={{ color: 'rgba(200,122,255,0.9)', fontWeight: 600 }}>
                «Остро-социальные проблемы на примере компьютерной игры "Detroit: Become Human"»
              </span>
            </p>
            <p style={{
              fontFamily: "'Share Tech Mono', monospace",
              fontSize: '0.75rem',
              color: 'rgba(0,200,255,0.5)',
              letterSpacing: '0.15em',
              marginTop: '8px',
            }}>
              Чита, 2026 г.
            </p>
          </div>
        </footer>

      </div>
    </div>
  );
}
