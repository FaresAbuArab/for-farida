import { useRef, useState } from 'react';
import RunawayNo from './RunawayNo.jsx';
import { CornBuddy, Squiggle } from './Doodles.jsx';
import { GiftBox, Typewriter } from './Bits.jsx';
import { NO_TAUNTS } from '../questions.js';
import { centerOf, emojiRain, floatFrom, sparkleBurst, toast } from '../fx.js';

const pickOne = (arr) => arr[Math.floor(Math.random() * arr.length)];

export default function QuestionScreen({ q, index, total, onAnswer, onContinue }) {
  const [picked, setPicked] = useState(null);
  const [pressing, setPressing] = useState(null);
  const [typed, setTyped] = useState(false);
  // Q1
  const [noTries, setNoTries] = useState(0);
  const [taunt, setTaunt] = useState('');
  const yesRef = useRef(null);
  // Q2
  const [foodCat, setFoodCat] = useState(null);
  const [customOpen, setCustomOpen] = useState(false);
  const [custom, setCustom] = useState('');
  // Q5
  const [cornConfirm, setCornConfirm] = useState(false);
  const [popcorn, setPopcorn] = useState(0);

  const commit = (answer, target, fx) => {
    if (pressing) return;
    const { x, y } = centerOf(target);
    sparkleBurst(x, y, 16);
    setPressing(answer.optionId + (answer.placeId || ''));
    fx?.();
    setTimeout(() => {
      setPicked(answer);
      onAnswer(answer);
    }, 520);
  };

  const chooseOption = (opt, e) => {
    commit(
      {
        optionId: opt.id,
        summary: opt.summary,
        emoji: opt.emoji,
        reaction: pickOne(opt.reactions),
        mascot: opt.mascot,
        mascotAnim: opt.mascotAnim,
        mascotCorn: opt.mascotCorn,
        stamp: opt.stamp,
        special: opt.special,
      },
      e.currentTarget,
      opt.fx
    );
  };

  const choosePlace = (cat, place, e, customName) => {
    const name = customName || place.label;
    const answer = {
      optionId: cat.id,
      placeId: place.id,
      place: name,
      emoji: cat.emoji,
      summary: cat.id === 'sushi' ? `Sushi at ${name}` : `Dinner at ${name}`,
    };
    answer.reaction = q.reaction(answer);
    answer.mascot = q.mascot(answer);
    answer.mascotAnim = 'bounce';
    commit(answer, e.currentTarget, () => emojiRain(q.rain(answer), 30));
  };

  const onNoTry = (n) => {
    setNoTries(n);
    setTaunt(n >= 11 ? 'The NO button has left the chat.' : NO_TAUNTS[(n - 1) % NO_TAUNTS.length]);
  };

  const tapCorn = (e) => {
    const n = popcorn + 1;
    setPopcorn(n);
    floatFrom(e.clientX, e.clientY, ['🍿', '🍿', '🌽', '✨'], 7);
    if (n === 3) toast('POP POP POP! You unlocked bonus popcorn 🍿');
    if (n === 8) toast('The corn says it loves you too 🌽💛');
  };

  // ---------- Reaction view ----------
  if (picked) {
    return (
      <section className="card q-card reaction">
        <div className="q-meta">Question {index + 1} of {total} · answered 💗</div>
        <div className={`answer-chip ${picked.special ? 'special' : ''}`}>
          <span className="answer-chip-label">You picked</span>
          <strong>{picked.summary}</strong>
        </div>

        <div className="mascot-wrap">
          {picked.mascotCorn ? (
            <CornBuddy size={96} sad={picked.mascotCorn === 'sad'} className={`corn corn-${picked.mascotCorn}`} />
          ) : (
            <span className={`mascot anim-${picked.mascotAnim || 'bounce'}`}>{picked.mascot}</span>
          )}
          <span className="orbit o1">💗</span>
          <span className="orbit o2">✨</span>
          <span className="orbit o3">🌸</span>
        </div>

        {picked.stamp && <div className="stamp">{picked.stamp}</div>}

        <p className="reaction-text">
          <Typewriter text={picked.reaction} onDone={() => setTyped(true)} />
        </p>

        <div className={`reaction-extras ${typed ? 'show' : ''}`}>
          <GiftBox note={q.note} />
          <button className="btn btn-main" onClick={onContinue}>
            {index === total - 1 ? 'See our date 💗' : 'Continue 💗'}
          </button>
        </div>
      </section>
    );
  }

  // ---------- Question view ----------
  return (
    <section className="card q-card">
      <div className="q-meta">Question {index + 1} of {total} · {q.kicker}</div>
      <h2 className="q-title">{q.title}</h2>
      <Squiggle width={180} className="q-squiggle" />
      <p className="q-hint">{q.hint}</p>

      {q.type === 'runaway' && (
        <>
          <div className="yesno">
            <button
              ref={yesRef}
              className={`btn btn-yes ${pressing ? 'pop' : ''}`}
              style={{ '--grow': Math.min(1 + noTries * 0.05, 1.4) }}
              onClick={(e) => chooseOption(q.options[0], e)}
            >
              {q.options[0].label}
            </button>
            <RunawayNo avoidRef={yesRef} onTry={onNoTry} />
          </div>
          <p className="taunt" key={noTries} aria-live="polite">{taunt || ' '}</p>
        </>
      )}

      {q.type === 'choice' && (
        <div className={`options n${q.options.length}`}>
          {q.options.map((opt, i) => (
            <button
              key={opt.id}
              className={`opt ${opt.special ? 'opt-special' : ''} ${pressing === opt.id ? 'pop' : ''} ${pressing && pressing !== opt.id ? 'fade' : ''}`}
              style={{ animationDelay: 0.15 + i * 0.12 + 's' }}
              onClick={(e) => chooseOption(opt, e)}
            >
              {opt.special && <span className="opt-badge">best answer ✨</span>}
              <span className="opt-emoji">{opt.emoji}</span>
              <span className="opt-label">{opt.label}</span>
              <span className="opt-desc">{opt.desc}</span>
            </button>
          ))}
        </div>
      )}

      {q.type === 'food' && (
        <>
          <div className="options n2">
            {q.options.map((cat, i) => (
              <button
                key={cat.id}
                className={`opt opt-food food-${cat.id} ${foodCat?.id === cat.id ? 'selected' : ''} ${foodCat && foodCat.id !== cat.id ? 'dim' : ''}`}
                style={{ animationDelay: 0.15 + i * 0.12 + 's' }}
                onClick={(e) => {
                  setFoodCat(cat);
                  setCustomOpen(false);
                  const { x, y } = centerOf(e.currentTarget);
                  sparkleBurst(x, y, 10);
                }}
                aria-pressed={foodCat?.id === cat.id}
              >
                <span className="food-art">
                  {cat.art.map((a, j) => (
                    <span key={j} className={`food-art-item fa${j}`}>{a}</span>
                  ))}
                </span>
                <span className="opt-label">{cat.emoji} {cat.label}</span>
                <span className="opt-desc">{cat.desc}</span>
              </button>
            ))}
          </div>

          {foodCat && (
            <div className="places" key={foodCat.id}>
              <p className="places-title">
                {foodCat.id === 'sushi' ? 'Ooh sushi! Which one? 🥢' : 'Fancy! Where are we going, madame? 🥂'}
              </p>
              <div className={`place-list n${foodCat.places.length}`}>
                {foodCat.places.map((pl, i) => (
                  <button
                    key={pl.id}
                    className={`place ${pressing === foodCat.id + pl.id ? 'pop' : ''} ${pl.custom && customOpen ? 'selected' : ''}`}
                    style={{ animationDelay: i * 0.1 + 's' }}
                    onClick={(e) => (pl.custom ? setCustomOpen(true) : choosePlace(foodCat, pl, e))}
                  >
                    <span className="place-emoji">{pl.emoji}</span>
                    <span className="place-name">{pl.label}</span>
                    <span className="place-desc">{pl.desc}</span>
                  </button>
                ))}
              </div>
              {customOpen && (
                <form
                  className="custom-place"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const pl = foodCat.places.find((p) => p.custom);
                    const name = custom.trim() || 'a fancy place of your choice';
                    choosePlace(foodCat, pl, { currentTarget: e.currentTarget.querySelector('button') }, name);
                  }}
                >
                  <input
                    autoFocus
                    value={custom}
                    maxLength={60}
                    onChange={(e) => setCustom(e.target.value)}
                    placeholder="Type the restaurant ✍️"
                    aria-label="Restaurant of your choice"
                  />
                  <button className="btn btn-main btn-small" type="submit">That one! ✨</button>
                </form>
              )}
            </div>
          )}
        </>
      )}

      {q.type === 'corn' && (
        <>
          <div className="corn-stage">
            <CornBuddy size={92} className="corn corn-dance corn-tappable" onClick={tapCorn} />
            <span className={`corn-speech ${cornConfirm ? 'begging' : ''}`} key={String(cornConfirm)}>{cornConfirm ? q.options[1].confirm : 'pick me pick me!!'}</span>
          </div>
          <div className="yesno corn-yesno">
            <button
              className={`btn btn-yes btn-corn ${pressing === 'yes' ? 'pop' : ''} ${cornConfirm ? 'begging' : ''}`}
              onClick={(e) => chooseOption(q.options[0], e)}
            >
              {q.options[0].label}
            </button>
            <button
              className={`btn btn-no btn-corn-no ${cornConfirm ? 'confirming' : ''} ${pressing === 'no' ? 'pop' : ''}`}
              onClick={(e) => {
                const opt = q.options[1];
                if (!cornConfirm) {
                  setCornConfirm(true);
                  const { x, y } = centerOf(e.currentTarget);
                  floatFrom(x, y, ['🥺', '🌽', '💧'], 6);
                  return;
                }
                chooseOption(opt, e);
              }}
            >
              {cornConfirm ? 'Still NO 🙅‍♀️' : q.options[1].label}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
