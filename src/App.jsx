
import { useState } from "react";
import "./App.css";

const surprises = [
  {
    title: "The Beginning",
    subtitle: "A beautiful chapter begins",
    icon: "✉️",
    message: [
      "My beautiful J, today is a special day. You have reached the end of one important chapter of your life.",
      "Completing your high school examinations is an achievement worth celebrating. I hope you take a moment to appreciate how far you have come.",
      "This little surprise is my way of reminding you how special you are, and how proud I am of you."
    ],
    note: "There is so much more waiting for you. Open the next surprise, my queen. 💙"
  },
  {
    title: "Your Journey",
    subtitle: "Look how far you've come",
    icon: "🌷",
    message: [
      "Behind this moment are the early mornings, the long days, the lessons, the pressure and all the effort you put into reaching this point.",
      "There were probably moments when everything felt overwhelming, but you kept going. And that is something worth celebrating.",
      "I hope you never underestimate the strength it took to get here. Every step of your journey matters."
    ],
    note: "And there is something else I want you to know. Keep going, sweetheart. ✨"
  },
  {
    title: "My Queen",
    subtitle: "More precious than words",
    icon: "👑",
    message: [
      "You are so much more than examination papers, grades or results.",
      "You are intelligent, beautiful, thoughtful and full of potential. Your value has never depended on a mark on a piece of paper.",
      "Whatever happens next, never let the world make you forget how wonderfully special you are."
    ],
    note: "I have another little thing to tell you. Tap the next surprise. 👑"
  },
  {
    title: "A Proud Moment",
    subtitle: "I celebrate you",
    icon: "🌟",
    message: [
      "I wish you could see yourself through my eyes. I see someone who has worked hard, someone who deserves to smile, and someone with so much ahead of her.",
      "I am genuinely proud of you for reaching this milestone. I have watched you put your mind to something important, and today I get to celebrate you.",
      "Not just what you have accomplished, but the person you are becoming."
    ],
    note: "But sweetheart, your story is only getting started. 💫"
  },
  {
    title: "Your Beautiful Future",
    subtitle: "The world is waiting",
    icon: "🦋",
    message: [
      "There are dreams waiting to become reality, places you have yet to visit, people you have yet to meet and wonderful opportunities ahead.",
      "May the next chapter bring you growth, happiness, wisdom and countless reasons to smile.",
      "Keep believing in yourself. Keep dreaming. And never make yourself smaller just because the future looks big."
    ],
    note: "Now, let me share a little secret with you. 🤍"
  },
  {
    title: "A Little Secret",
    subtitle: "Something I've kept close to my heart",
    icon: "💌",
    special: true,
    message: [
      "My beautiful J, there is something I have wanted you to understand, something I perhaps haven't expressed quite enough.",
      "It began on Monday, 13 May 2024. I was carrying out the census when I first saw you. I had no idea that the person I noticed that day would become someone so important to me.",
      "Since that day during the census, I have never had the chance to see you in person again. As of today, {{days}} days have passed. Think about that: all those days wishing I could sit beside you, look into your eyes and simply enjoy your presence.",
      "And yet, somehow, you never really felt that far away.",
      "Every day, we found little ways to make the distance feel smaller. Sometimes it was a phone call. Sometimes it was a voice note I could listen to again. Sometimes it was a simple message, a little encouragement, a check-in or one of those conversations that made an ordinary day feel special.",
      "There were days when we had fewer calls, days when life got busy, and moments when all we could exchange were a few messages. But even then, I loved knowing that somewhere in your day, there was a little space for me, just as there was always a space for you in mine.",
      "And you know something? The distance was never because I didn't want to be close to you.",
      "I knew how important your studies were. I knew you had a future to build, dreams to chase and examinations that needed your attention. So I chose to give you the space to focus, even when a part of me wished I could be right there with you.",
      "Sometimes, all I could do was sit back, encourage you, remind you that you could do it, cheer you on and believe in you from a distance.",
      "I couldn't always be physically present, but I wanted you to know that you weren't walking through that journey without someone in your corner.",
      "And now, look at you, sweetheart. You made it through that chapter!",
      "My little secret is that even without seeing you every day, I found reasons to feel close to you every single day.",
      "I missed seeing you, but I never stopped feeling close to you."
    ],
    note: "There is one last thing I need you to hear. Open your heart for the next surprise. 💙"
  },
  {
    title: "From My Heart",
    subtitle: "The words I've carried for so long",
    icon: "❤️",
    message: [
      "My beautiful J, before you read anything else, I want you to know that this message comes from a place in my heart that I don't always know how to explain.",
      "Since Monday, 13 May 2024, I have lived with the distance between us. That was the day I first saw you while carrying out the census, and I never got to see you in person again. As of today, {{days}} days have passed. And if I am being completely honest, it has not always been easy.",
      "There have been moments when I wished I could just see you for five minutes. Moments when I wanted to hear your voice, not through a recording, but right there beside me. Moments when I wished I could look at you, ask how your day had been and see your smile instead of imagining it.",
      "Sometimes I would find myself going back to our conversations. I would open your old messages and read them again. I would replay your voice notes, sometimes more than once, because hearing your voice brought a kind of comfort that is difficult to describe.",
      "And there is something I have never really told you.",
      "I would sometimes take screenshots of your messages and save them. I even shared some of those screenshots with Meta AI, asking it to recreate the feeling of having conversations with you, just so I could read words that reminded me of you again and again.",
      "I know an AI could never truly be you. It could never replace your voice, your thoughts, your humour or the way you express yourself. But perhaps that tells you just how much I missed those little moments with you. I was holding on to the smallest pieces of your presence because I couldn't have the real thing beside me.",
      "There were times I wanted to call more, talk longer or tell you just how much I missed you. But I also knew you had something important to finish. Your education mattered. Your dreams mattered. Your future mattered.",
      "So I tried to love you in a way that would not become another burden on your shoulders. I encouraged you. I gave you room to concentrate. I celebrated your little victories from a distance, and when I couldn't do much else, I simply hoped you were doing okay.",
      "I won't pretend that the distance never hurt. It did. Sometimes more than I could put into words. But I never wanted my missing you to become a reason you lost focus on something that could shape your future.",
      "And today, seeing you reach this milestone makes me emotional in a way I cannot fully explain. I wish I could be there to celebrate you properly. I wish I could look into your eyes and tell you how proud I am without a screen separating us.",
      "If there is one thing I want you to take from these words, it is this: you were missed in the quiet moments, remembered in the ordinary moments, and appreciated even on the days when we didn't talk as much.",
      "Thank you for every call, every voice note, every message, every laugh, every encouragement and every little moment you shared with me. You may have thought some of those things were ordinary, but to me, they became memories I kept returning to.",
      "I don't know exactly what every chapter ahead will look like, but I hope it brings us more moments together, more memories we can make in person, and more reasons to smile without having to count the distance between us.",
      "Congratulations, my beautiful girl. You have completed this chapter, and I hope you are proud of yourself. I am proud of you beyond what these words can express.",
      "I cannot give you back the days we have spent apart, but I hope one day we will have so many beautiful days together that we won't need to keep counting.",
      "Until then, please keep chasing your dreams. Keep being the wonderful girl I know. And never doubt that your presence has meant more to me than you probably realise."
    ],
    note: "But before this little journey ends, there is one more thing I want you to understand. ❤️"
  },
  {
    title: "The Person Behind These Words",
    subtitle: "A little truth from my heart",
    icon: "💙",
    final: true,
    message: [
      "Before you close this little surprise, there is something I want you to understand.",
      "You know me. We have talked, shared moments through our messages, exchanged voice notes, laughed, encouraged each other and checked on one another. I know I am often the one who starts our conversations, and perhaps sometimes you wonder why I keep reaching out.",
      "The truth is simple: because talking to you has always meant something to me.",
      "I still remember Monday, 13 May 2024, when I first saw you while carrying out the census. I never imagined that a moment like that would become such a meaningful memory to me.",
      "Since then, even though we have not met in person again, our conversations have given me a way to feel close to you. I have wanted you to concentrate on your studies, achieve your dreams and become everything you are capable of being. That is why I never wanted my feelings to become a distraction from your future.",
      "And now, here you are. You have completed your high school examinations, and I am genuinely happy for you.",
      "I made this little surprise because I wanted you to have something more than an ordinary congratulatory message. I wanted you to know that your journey has mattered to me, that I have been cheering you on, and that seeing you reach this milestone makes me happy.",
      "So, whenever you look back at this little website, I hope you remember that someone was smiling, praying for your success and quietly celebrating every step that brought you here.",
      "That someone is me. ❤️",
      "Congratulations once again, my beautiful J. You deserve every beautiful thing that life has ahead of you."
    ],
    note: "You are special, J. And I hope this little surprise makes you smile whenever you remember it. 💙"
  }
];

function App() {
  const [opened, setOpened] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [unlocked, setUnlocked] = useState([]);

  // Calculate complete calendar days since 13 May 2024.
  // UTC date arithmetic avoids daylight-saving calculation errors.
  const firstSawHer = Date.UTC(2024, 4, 13);

  const today = new Date();

  const todayUTC = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const daysSinceFirstSawHer = Math.floor(
    (todayUTC - firstSawHer) / (1000 * 60 * 60 * 24)
  );

  const activeSurprise = surprises[current];
  const isFinal = activeSurprise.final;
  const totalSurprises = surprises.length;

  const startSurprise = () => {
    setOpened(true);
    setMusicStarted(true);
  };

  const openSurprise = (index) => {
    if (index === 0 || unlocked.includes(index - 1)) {
      setCurrent(index);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const continueSurprise = () => {
    setUnlocked((previous) =>
      previous.includes(current) ? previous : [...previous, current]
    );

    if (current < totalSurprises - 1) {
      setCurrent(current + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <main className="website">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <div className="floating-decorations" aria-hidden="true">
        <span>♡</span>
        <span>✦</span>
        <span>♡</span>
        <span>✧</span>
        <span>♡</span>
        <span>✦</span>
      </div>

      {!opened ? (
        <section className="welcome-screen">
          <div className="welcome-content">
            <p className="eyebrow">A LITTLE SOMETHING FOR YOU</p>

            <div className="envelope-wrap">
              <div className="envelope-glow" />

              <div className="envelope">
                <div className="envelope-back" />

                <div className="envelope-letter">
                  <span>To my beautiful J</span>
                  <strong>With love 💙</strong>
                </div>

                <div className="envelope-front" />
                <div className="envelope-flap" />
                <div className="envelope-seal">♥</div>
              </div>
            </div>

            <p className="welcome-kicker">A SPECIAL SURPRISE FOR</p>

            <h1>
              My Beautiful <span>J</span>
            </h1>

            <p className="welcome-description">
              Eight little surprises, one beautiful celebration, and
              a message from my heart.
            </p>

            <button
              className="gold-button open-button"
              onClick={startSurprise}
            >
              Open your surprise <span>♡</span>
            </button>

            <p className="tap-hint">
              Made with love, especially for you
            </p>
          </div>
        </section>
      ) : (
        <section className="surprise-screen">
          <header className="top-header">
            <div className="brand-mark">
              J<span>♥</span>
            </div>

            <div className="header-caption">
              A CELEBRATION OF YOU
            </div>

            <div className="header-date">WITH LOVE</div>
          </header>

          <div className="music-panel">
            <div className="music-icon">♫</div>

            <div className="music-details">
              <span className="music-label">A SONG FOR YOU</span>
              <strong>Breathless</strong>
              <small>Shayne Ward</small>
            </div>

            <div className="music-status">
              <span className="equalizer">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span>YOUR SONG</span>
            </div>
          </div>

          {musicStarted && (
            <div className="youtube-player">
              <iframe
                key="breathless-player"
                title="Breathless by Shayne Ward"
                src="https://www.youtube.com/embed/3HbKnQxd0_E?autoplay=1&playsinline=1&controls=1&rel=0&loop=1&playlist=3HbKnQxd0_E"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          )}

          <div className="celebration-heading">
            <span className="tiny-star">✦</span>

            <p>YOU DID IT, BEAUTIFUL</p>

            <h2>
              This moment is <em>yours.</em>
            </h2>

            <p className="heading-description">
              Eight little messages, written just for you.
            </p>
          </div>

          <div className="progress-area">
            <div className="progress-top">
              <span>YOUR SURPRISES</span>
              <span>
                {Math.min(unlocked.length + 1, totalSurprises)} OF{" "}
                {totalSurprises}
              </span>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${
                    (Math.min(unlocked.length + 1, totalSurprises) /
                      totalSurprises) *
                    100
                  }%`
                }}
              />
            </div>
          </div>

          <nav
            className="surprise-navigation"
            aria-label="Your surprises"
          >
            {surprises.map((surprise, index) => {
              const isAvailable =
                index === 0 || unlocked.includes(index - 1);

              const isCompleted = unlocked.includes(index);

              return (
                <button
                  key={surprise.title}
                  className={`surprise-tab ${
                    current === index ? "active" : ""
                  } ${isCompleted ? "completed" : ""}`}
                  onClick={() => openSurprise(index)}
                  disabled={!isAvailable}
                  aria-label={`Surprise ${index + 1}: ${surprise.title}`}
                >
                  <span className="tab-number">
                    {isCompleted
                      ? "✓"
                      : isAvailable
                        ? index + 1
                        : "🔒"}
                  </span>

                  <span className="tab-title">
                    {surprise.title}
                  </span>
                </button>
              );
            })}
          </nav>

          <article
            key={current}
            className={`message-card ${
              isFinal ? "final-card" : ""
            } ${current === 5 ? "secret-card" : ""}`}
          >
            <div className="message-decoration">✦</div>

            {activeSurprise.special && (
              <div className="special-number">
                <span className="special-number-caption">
                  DAYS SINCE THE DAY I FIRST SAW YOU
                </span>

                <strong>{daysSinceFirstSawHer}</strong>

                <span className="special-number-caption">
                  MONDAY · 13 MAY 2024
                </span>
              </div>
            )}

            <span className="message-icon">
              {activeSurprise.icon}
            </span>

            <p className="message-number">
              A LITTLE MESSAGE FOR YOU · 0{current + 1}
            </p>

            <h3>{activeSurprise.title}</h3>

            <p className="message-subtitle">
              {activeSurprise.subtitle}
            </p>

            <div className="gold-divider">
              <span>♥</span>
            </div>

            <div className="message-text">
              {activeSurprise.message.map((paragraph, index) => (
                <p
                  key={`${current}-${index}`}
                  className="animated-paragraph"
                  style={{ "--paragraph-index": index }}
                >
                  {paragraph.replaceAll(
                    "{{days}}",
                    String(daysSinceFirstSawHer)
                  )}
                </p>
              ))}
            </div>

            <p className="message-note">
              {activeSurprise.note}
            </p>

            {!isFinal ? (
              <button
                className="gold-button next-button neon-button"
                onClick={continueSurprise}
              >
                <span className="button-sparkle">✦</span>
                Open the next surprise
                <span>→</span>
              </button>
            ) : (
              <div className="final-signature">
                <span>Forever celebrating you</span>
                <strong>♥</strong>
                <small>With all my love, always.</small>
              </div>
            )}
          </article>

          <footer className="page-footer">
            <span>MADE WITH LOVE</span>
            <span>FOR MY BEAUTIFUL J</span>
            <span>ROYAL BLUE ♥ GOLD</span>
          </footer>
        </section>
      )}
    </main>
  );
}

export default App;
