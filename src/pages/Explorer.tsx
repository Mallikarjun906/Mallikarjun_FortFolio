import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Play,
  Volume2,
  VolumeX,
  SlidersHorizontal,
  MapPin,
  Gamepad2,
  Orbit,
  Globe2,
  Sparkles,
  PawPrint,
  Compass,
  Monitor,
  GraduationCap,
  FlaskConical,
  Layers,
  Trophy,
  Building2,
  Radio,
  BookOpen,
  Check,
  Map,
  Footprints,
  Sun,
  Moon,
  SkipForward,
  Keyboard,
  Eye,
} from "lucide-react";
import { Header, Dialog } from "../components/Common";
import { Detail } from "../components/Content";
import { worlds, entries, hello, goodbye } from "../data/profile";
import { controls, spot, useGame } from "../game/state";
import { chime, music } from "../audio";
const FieldGuide = lazy(() => import("../components/FieldGuide"));
const Scene = lazy(() => import("../game/Scene"));
const icons = [
  Monitor,
  GraduationCap,
  FlaskConical,
  Layers,
  Trophy,
  Building2,
  Radio,
];
const number = (n: number) => String(n + 1).padStart(2, "0");
type Panel =
  | "atlas"
  | "settings"
  | "guide"
  | "exhibit"
  | "progress"
  | "help"
  | "egg"
  | null;
export default function Explorer() {
  const [phase, setPhase] = useState(0),
    [rotation, setRotation] = useState(0),
    [part, setPart] = useState("");
  const resetInspection = () => {
    setPhase(0);
    setRotation(0);
    setPart("");
  };
  const [firstPerson, setFirstPerson] = useState(false);
  const [trip, setTrip] = useState(0);
  const [world, setWorld] = useState(0),
    [playing, setPlaying] = useState(false),
    [sound, setSound] = useState(false),
    [day, setDay] = useState(false),
    [low, setLow] = useState(
      () => navigator.hardwareConcurrency <= 4 || window.innerWidth < 760,
    ),
    [panel, setPanel] = useState<Panel>(null),
    [item, setItem] = useState(0),
    [tour, setTour] = useState(false),
    [near, setNear] = useState(-1),
    [ready, setReady] = useState(false),
    [skipped, setSkipped] = useState(false),
    [egg, setEgg] = useState(false),
    [deckIndex, setDeckIndex] = useState(0);
  const deck = useRef<HTMLDivElement>(null!),
    hero = useRef<HTMLElement>(null!),
    visited = useGame((s) => s.visited),
    discover = useGame((s) => s.discover);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".atlasHeading", {
        y: 16,
        opacity: 0.45,
        scrollTrigger: {
          trigger: ".atlasHeading",
          start: "top 100%",
          end: "top 70%",
          scrub: true,
        },
      });
    }, deck.current.parentElement!);
    return () => ctx.revert();
  }, []);
  useEffect(() => () => music(false), []);
  const travel = (w: number, guided = false) => {
    resetInspection();
    setTrip((t) => t + 1);
    setReady(false);
    setWorld(w);
    setPlaying(true);
    setPanel(null);
    setTour(guided);
    setNear(-1);
    controls.near = -1;
    controls.galaxyOverview = false;
    controls.jump = false;
    controls.altitudeStep = 0;
    const [x, z] = spot(0, entries(w).length, w);
    controls.target = [x, z + 1.45];
    chime(sound);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const open = (i: number) => {
    setItem(i);
    setPanel("exhibit");
    discover(world);
    chime(sound);
  };
  useEffect(() => {
    if (tour && near === 0 && panel === null) {
      setItem(0);
      setPanel("exhibit");
      discover(world);
    }
  }, [near, tour, world, panel, discover]);
  const close = () => {
    resetInspection();
    setPanel(null);
    if (panel === "exhibit") setTour(false);
  };
  const back = () => {
    setPlaying(false);
    setFirstPerson(false);
    setWorld(0);
    setPanel(null);
    controls.skip = true;
    setSkipped(true);
    setTour(false);
  };
  const toggleSound = () => {
    music(!sound);
    setSound(!sound);
  };
  const Icon = icons[world];
  return (
    <>
      <Header
        atlas={() => setPanel("atlas")}
        settings={() => setPanel("settings")}
      />
      <main className="explorer">
        <section
          ref={hero}
          className={
            "hero " +
            (playing ? "playing " : "") +
            (day ? "day " : "") +
            (playing && world < 5 && panel === "exhibit" ? "inspecting" : "")
          }
          aria-label="Interactive universe"
        >
          <div className="heroArtwork" />
          <div className="heroShade" />
          <div className={"scene " + (playing ? "gameScene" : "catScene")}>
            <Suspense
              fallback={
                <div className="loadingOrb" aria-label="Loading AIRA" />
              }
            >
              <Scene
                firstPerson={firstPerson}
                sound={sound}
                inspect={panel === "exhibit" ? item : -1}
                phase={phase}
                rotation={rotation}
                onPart={setPart}
                trip={trip}
                world={world}
                playing={playing}
                day={day}
                low={low}
                paused={!!panel}
                onOpen={open}
                onTravel={() => setPanel("atlas")}
                onNear={setNear}
                onEgg={() => {
                  setEgg(true);
                  setPanel("egg");
                }}
                onReady={() => setReady(true)}
              />
            </Suspense>
          </div>
          {!playing ? (
            <>
              <div className="introCopy">
                <div className="eyebrow">
                  <span className="liveDot" />
                  Interactive developer portfolio
                </div>
                <h1>
                  Mallikarjun’s
                  <br />
                  <em>
                    Universe<span>.</span>
                  </em>
                </h1>
                <p className="tagline">
                  Explore My World. Discover What I Build.
                </p>
                <p className="lead">
                  Join AIRA, your feline guide, on an interactive journey
                  <br className="wide" /> through my life, skills, and
                  creations.
                </p>
                <div className="actions">
                  <button
                    onPointerMove={(e) => {
                      if (
                        e.pointerType === "mouse" &&
                        !matchMedia("(prefers-reduced-motion: reduce)").matches
                      ) {
                        const b = e.currentTarget.getBoundingClientRect();
                        e.currentTarget.style.transform =
                          "translate(" +
                          (e.clientX - b.left - b.width / 2) * 0.055 +
                          "px," +
                          (e.clientY - b.top - b.height / 2) * 0.09 +
                          "px)";
                      }
                    }}
                    onPointerLeave={(e) =>
                      (e.currentTarget.style.transform = "")
                    }
                    className="primary magnetic"
                    onClick={() => travel(0)}
                  >
                    <Play size={17} fill="currentColor" />
                    Start adventure
                  </button>
                  <a className="secondary" href="/portfolio">
                    <BookOpen size={17} />
                    Quick portfolio
                  </a>
                </div>
                <div className="introMeta">
                  <span>
                    <Globe2 />7 worlds
                  </span>
                  <i />
                  <span>
                    <PawPrint />1 curious guide
                  </span>
                </div>
              </div>
              <button className="airaTag" onClick={() => setPanel("guide")}>
                <span className="liveDot" /> AIRA <span> / </span> YOUR GUIDE
                <strong>Meow! Welcome, explorer.</strong>
              </button>
            </>
          ) : (
            <div className="playTitle">
              <button className="smallBtn" onClick={back}>
                <ArrowLeft size={14} /> Explorer
              </button>
              <h2>{worlds[world][0]}</h2>
              <button className="smallBtn" onClick={() => setPanel("atlas")}>
                <Map size={14} /> Fast travel
              </button>{" "}
              <button
                className="smallBtn"
                aria-pressed={firstPerson}
                title="Toggle first-person camera"
                onClick={() => {
                  controls.galaxyOverview = false;
                  setFirstPerson((v) => !v);
                }}
              >
                <Eye size={14} /> AIRA’s view
              </button>
              {world === 1 && (
                <div className="flightHint">
                  Fly with WASD · Space to rise · C to descend
                </div>
              )}
            </div>
          )}
          {playing && <div key={trip} className="portalFlash" />}
          <div className="heroHud">
            <div className="location">
              <span className="locIcon">
                <MapPin size={19} />
              </span>
              <div>
                <small>CURRENT LOCATION</small>
                <strong>{worlds[world][0]}</strong>
              </div>
            </div>
            <div className="hudButtons">
              {!playing && !skipped && (
                <button
                  className="skip"
                  onClick={() => {
                    controls.skip = true;
                    setSkipped(true);
                  }}
                >
                  Skip intro <SkipForward size={13} />
                </button>
              )}
              {playing && (
                <button
                  className="icon"
                  title="Controls"
                  aria-label="Game controls"
                  onClick={() => setPanel("help")}
                >
                  <Keyboard size={18} />
                </button>
              )}
              <button
                className="icon"
                onClick={toggleSound}
                title={sound ? "Mute sound" : "Enable sound"}
                aria-label={sound ? "Mute sound" : "Enable sound"}
              >
                {sound ? <Volume2 size={17} /> : <VolumeX size={17} />}
              </button>
              <button
                className="icon"
                onClick={() => setPanel("settings")}
                title="Graphics settings"
                aria-label="Graphics settings"
              >
                <SlidersHorizontal size={17} />
              </button>
            </div>
          </div>
          {playing && (
            <>
              <div className="miniMap" aria-label="World mini-map">
                <MapPin size={12} />
                {entries(world).map((_, i, a) => {
                  const [x, z] = spot(i, a.length, world);
                  return (
                    <b
                      key={i}
                      style={{
                        left: 50 + x * 3.7 + "%",
                        top: 50 + z * 3.7 + "%",
                      }}
                    />
                  );
                })}
                <i id="playerDot" />
              </div>
              <div className="interact">
                {near >= 0 ? (
                  <button className="primary" onClick={() => open(near)}>
                    <kbd>E</kbd> {entries(world)[near][0]}
                  </button>
                ) : near === -2 ? (
                  <button className="primary" onClick={() => setPanel("atlas")}>
                    Enter portal
                  </button>
                ) : (
                  <button className="smallBtn" onClick={() => setPanel("help")}>
                    <Gamepad2 size={16} /> Movement controls
                  </button>
                )}
              </div>
              <div className="touchControls">
                <button
                  aria-label="Movement joystick"
                  className="joystick"
                  onPointerDown={(e) =>
                    e.currentTarget.setPointerCapture(e.pointerId)
                  }
                  onPointerMove={(e) => {
                    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                      const b = e.currentTarget.getBoundingClientRect();
                      controls.x = Math.max(
                        -1,
                        Math.min(1, (e.clientX - b.left - b.width / 2) / 27),
                      );
                      controls.z = Math.max(
                        -1,
                        Math.min(1, (e.clientY - b.top - b.height / 2) / 27),
                      );
                    }
                  }}
                  onLostPointerCapture={() => {
                    controls.x = controls.z = 0;
                  }}
                >
                  <Compass />
                </button>
                {world === 1 ? (
                  <div className="flightButtons">
                    <button
                      className="smallBtn"
                      onClick={() => (controls.altitudeStep += 0.8)}
                    >
                      Rise
                    </button>
                    <button
                      className="smallBtn"
                      onClick={() => (controls.altitudeStep -= 0.8)}
                    >
                      Descend
                    </button>
                  </div>
                ) : (
                  <button
                    className="smallBtn"
                    onClick={() => (controls.jump = true)}
                  >
                    Jump
                  </button>
                )}
              </div>
            </>
          )}
        </section>
        <section className="atlasSection" id="worlds">
          <div className="atlasHeading">
            <div>
              <div className="eyebrow">
                <Orbit size={15} />
                World atlas
              </div>
              <h2>
                Choose your world<span>.</span>
              </h2>
            </div>
            <div className="deckToolbar">
              <button
                className="progressBtn"
                onClick={() => setPanel("progress")}
              >
                <span className="progressDot" />
                {visited.length} / 7 explored
              </button>
              <button
                className="icon"
                aria-label="Previous worlds"
                disabled={deckIndex === 0}
                onClick={() =>
                  deck.current.scrollBy({
                    left: -deck.current.clientWidth * 0.75,
                    behavior: "smooth",
                  })
                }
              >
                <ChevronLeft size={18} />
              </button>
              <button
                className="icon"
                aria-label="Next worlds"
                disabled={deckIndex === 2}
                onClick={() =>
                  deck.current.scrollBy({
                    left: deck.current.clientWidth * 0.75,
                    behavior: "smooth",
                  })
                }
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
          <div
            className="worldDeck"
            ref={deck}
            onScroll={() => {
              const el = deck.current;
              setDeckIndex(
                el.scrollLeft < 5
                  ? 0
                  : el.scrollLeft + el.clientWidth >= el.scrollWidth - 5
                    ? 2
                    : 1,
              );
            }}
          >
            {worlds.map(([name, category, , c], i) => {
              const WIcon = icons[i];
              return (
                <button
                  key={name}
                  className="worldCard"
                  onClick={() => travel(i)}
                >
                  <div className="cardArt">
                    <img
                      src={"/images/world-" + i + ".webp"}
                      alt=""
                      loading={i < 4 ? "eager" : "lazy"}
                    />
                    <span className="worldNo">WORLD {number(i)}</span>
                  </div>
                  <div className="cardInfo">
                    <span className="category" style={{ color: c }}>
                      <WIcon size={13} />
                      {category}
                    </span>
                    <h3>{name}</h3>
                    <ArrowUpRight className="cardArrow" size={17} />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
        <footer>
          <span>Mallikarjun Mohan Badiger</span>
          <button onClick={() => setPanel("guide")}>
            <PawPrint size={14} /> Meet AIRA
          </button>
        </footer>
      </main>
      <AnimatePresence>
        {panel && (
          <Dialog
            title={
              {
                atlas: "World atlas",
                settings: "Explorer settings",
                guide: "Meet AIRA",
                exhibit: worlds[world][0],
                progress: "Exploration log",
                help: "Adventure controls",
                egg: "Hidden transmission",
              }[panel]
            }
            close={close}
          >
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {panel === "atlas" && (
                <>
                  <button className="primary" onClick={() => travel(0, true)}>
                    <Footprints size={17} /> Start guided tour
                  </button>
                  <div className="destinations">
                    {worlds.map(([name, cat], i) => (
                      <button key={name} onClick={() => travel(i)}>
                        <img src={"/images/world-" + i + ".webp"} alt="" />
                        <span>
                          <small>
                            WORLD {number(i)} · {cat}
                          </small>
                          <b>{name}</b>
                        </span>
                        {visited.includes(i) ? (
                          <Check size={17} />
                        ) : (
                          <ArrowRight size={17} />
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}
              {panel === "guide" && (
                <>
                  <p className="dialogue">{hello}</p>
                  <button className="primary" onClick={() => travel(0, true)}>
                    <Compass size={16} /> Take the guided tour
                  </button>
                </>
              )}
              {panel === "settings" && (
                <div className="settings">
                  <button onClick={toggleSound}>
                    {sound ? <Volume2 /> : <VolumeX />} Sound & ambience{" "}
                    <b>{sound ? "On" : "Off"}</b>
                  </button>
                  <button onClick={() => setDay(!day)}>
                    {day ? <Sun /> : <Moon />} Environment{" "}
                    <b>{day ? "Day" : "Night"}</b>
                  </button>
                  <button onClick={() => setLow(!low)}>
                    <Monitor /> Graphics quality{" "}
                    <b>{low ? "Economy" : "High"}</b>
                  </button>
                  <button onClick={() => setPanel("help")}>
                    <Gamepad2 /> Movement controls <ArrowRight />
                  </button>
                  <button onClick={() => setPanel("atlas")}>
                    <Map /> World atlas <ArrowRight />
                  </button>
                  <button onClick={() => setPanel("progress")}>
                    <Trophy />
                    Exploration log <b>{visited.length} / 7</b>
                  </button>
                  <a href="/portfolio">
                    Quick portfolio <ArrowUpRight size={16} />
                  </a>
                </div>
              )}
              {panel === "help" && (
                <>
                  <p>
                    {world === 1
                      ? "Pilot AIRA’s orbital pod with WASD or the arrow keys. Hold Shift for boost, Space to rise and C to descend. Tap a planet to fly to it."
                      : "Move with WASD or the arrow keys. Hold Shift to run and press Space to jump. Click the floor to walk there."}{" "}
                    Choose AIRA’s view to see through her eyes. Drag or swipe to
                    look all around and up or down. J and L turn, and I and K
                    tilt the view.
                  </p>
                  <p>
                    Approach an exhibit and press E to discover it. On
                    touchscreens, drag the joystick and tap the interaction
                    button.
                  </p>
                  <button
                    className="primary"
                    onClick={() => travel(world, true)}
                  >
                    <Footprints size={16} /> Guide me
                  </button>
                </>
              )}
              {panel === "exhibit" && (
                <>
                  <div className="category">
                    <Icon size={15} /> {worlds[world][1]} badge collected
                  </div>
                  {world < 5 && (
                    <Suspense fallback={null}>
                      <FieldGuide
                        key={world + "-" + item}
                        world={world}
                        i={item}
                        phase={phase}
                        setPhase={setPhase}
                        rotation={rotation}
                        setRotation={setRotation}
                        part={part}
                        close={close}
                      />
                    </Suspense>
                  )}
                  <Detail w={world} i={item} />
                  {world === 6 && <blockquote>{goodbye}</blockquote>}
                  {world === 4 && item < 3 && (
                    <div className="confetti" aria-hidden>
                      {Array.from({ length: 15 }, (_, i) => (
                        <i
                          key={i}
                          style={{
                            left: i * 7 + "%",
                            animationDelay: (i % 5) * 0.12 + "s",
                          }}
                        />
                      ))}
                    </div>
                  )}
                  <div className="actions">
                    {entries(world).length > 1 && (
                      <button
                        className="secondary"
                        onClick={() => {
                          resetInspection();
                          setItem((item + 1) % entries(world).length);
                        }}
                      >
                        Next exhibit <ChevronRight size={15} />
                      </button>
                    )}
                    <button
                      className="primary"
                      onClick={() =>
                        world < 6
                          ? travel(world + 1, tour)
                          : setPanel("progress")
                      }
                    >
                      {world < 6 ? "Next world" : "Exploration log"}{" "}
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </>
              )}
              {panel === "progress" && (
                <>
                  <p>{visited.length} of 7 world badges collected.</p>
                  {worlds.map(([name], i) => (
                    <p className="badgeRow" key={name}>
                      {visited.includes(i) ? <Check /> : <Orbit />}
                      {name}
                    </p>
                  ))}
                  {egg && (
                    <p>
                      <Sparkles size={15} /> Hidden developer message discovered
                    </p>
                  )}
                  {visited.length === 7 && (
                    <a
                      className="primary"
                      href="/certificates/universe-explorer.pdf"
                      download
                    >
                      Download completion certificate
                    </a>
                  )}
                </>
              )}
              {panel === "egg" && (
                <blockquote>
                  {world === 2 && (
                    <>
                      Cache discovery · The fastest sample read is the one the
                      database never receives. Revisit Database research and
                      read book 7 twice.
                      <br />
                    </>
                  )}
                  “Every great innovation begins with an idea.”
                  <br />— AIRA’s developer log
                </blockquote>
              )}
            </motion.div>
          </Dialog>
        )}
      </AnimatePresence>
      <span className="sr" role="status">
        {ready ? "Scene ready" : "Loading scene"}
      </span>
    </>
  );
}
