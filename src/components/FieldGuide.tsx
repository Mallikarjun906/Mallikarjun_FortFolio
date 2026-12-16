import { controls } from "../game/state";
import { useState } from "react";
import { entries, skills, projects } from "../data/profile";
import {
  stations,
  projectDemos,
  planetTales,
  portraitTale,
} from "../data/exhibitions";
import "./field-guide.css";

type Props = {
  world: number;
  i: number;
  part: string;
  phase: number;
  setPhase: (n: number) => void;
  rotation: number;
  setRotation: (n: number) => void;
  close: () => void;
};
const labTales = [
  "Follow a component from markup to a responsive screen. Select a viewport to reflow the preview.",
  "Send a sample request through the rack. The server checks its token before it returns a response.",
  "Try a document lookup, a relational join and a cached read on the same sample book.",
  "The arm presents a geometric sample to the camera. This teaching model counts edges to identify the shape.",
  "Move between a list and a detail view in this simulated mobile app. Expo can reload the preview after an edit.",
  "Follow a sample change from a Git commit through a build to a deployment preview.",
];
const projectSteps = [
  [
    "A customer chooses a service or a rental category.",
    "The city directory illustrates connecting a local need with a provider or property owner.",
  ],
  [
    "A microphone captures a sample utterance.",
    "The command parser maps that sample to a response.",
  ],
  [
    "A scanned page becomes an image of a question.",
    "Sample text is classified by topic for review.",
  ],
  [
    "The grower lists a sample lot.",
    "A buyer places a bid and the sample auction pairs the lot with a buyer.",
  ],
  [
    "The campus brings progress reports and mentor review together.",
    "Verify a sample certificate against the campus register.",
  ],
  [
    "A sample ballot enters the voting booth.",
    "The ledger links the record to a preceding block for inspection.",
  ],
  [
    "An organizer selects a format and time slot.",
    "The sample schedule shows how the venue would be used.",
  ],
  [
    "A visitor searches for a title.",
    "The catalogue records its sample loan and return.",
  ],
  [
    "Rotate the product for inspection.",
    "Select the exploded view to separate the motor components.",
  ],
];
const sampleBook = {
  id: 7,
  title: "Designing Interfaces",
  shelf: "B-04",
  authorId: 2,
};
function Simulation({
  world,
  i,
  phase,
  setPhase,
}: {
  world: number;
  i: number;
  phase: number;
  setPhase: (v: number) => void;
}) {
  const [input, setInput] = useState(""),
    [loan, setLoan] = useState(false),
    [bid, setBid] = useState(100),
    [voted, setVoted] = useState(false),
    [token, setToken] = useState(true),
    [output, setOutput] = useState(""),
    [queries, setQueries] = useState(0);
  const lab = world === 2,
    config = lab ? stations[i] : projectDemos[i],
    options = config[lab ? 3 : 1].split("|");
  function run(n: number) {
    setPhase(n);
    const selected = options[n];
    let result = "";
    if (lab) {
      switch (i) {
        case 0:
          result = "Viewport set to " + [360, 768, 1280][n] + " CSS pixels.";
          break;
        case 1:
          result =
            n === 0
              ? "GET /sample/profile → gateway"
              : n === 1
                ? token
                  ? "Token accepted · signature matched in this simulation."
                  : "Token missing · rejected"
                : token
                  ? '200 OK · { "name": "Sample visitor" }'
                  : "401 Unauthorized";
          break;
        case 2: {
          const id = Number(input || 7);
          const item = id === 7 ? sampleBook : null;
          result = !item
            ? "0 matching documents"
            : n === 0
              ? JSON.stringify(item)
              : n === 1
                ? "book #7 → author #2 → Sample author"
                : queries
                  ? "Cache hit · book:7"
                  : "Cache miss · loaded book:7 into sample cache";
          if (item) setQueries((q) => q + 1);
          break;
        }
        case 3:
          result = n + 3 + " edges detected → " + selected.toLowerCase();
          break;
        case 4:
          result = [
            "Home · sample task list loaded",
            "Details · task #1 · Review component",
            "Bundle refreshed · local state restored",
          ][n];
          break;
        case 5:
          result = [
            "Commit a01 added to sample repository",
            "Build a01 completed → static artefact",
            "Preview a01 routed through sample edge",
          ][n];
          break;
      }
    } else
      switch (i) {
        case 0:
          result =
            selected +
            " selected · " +
            (n === 4
              ? "Explore rental enquiries in this example."
              : "Example customer enquiry routed to the " +
                selected.toLowerCase() +
                " directory.");
          break;
        case 1:
          result = [
            "Local time · " + new Date().toLocaleTimeString(),
            projects
              .slice(0, 3)
              .map((p) => p.name)
              .join(" / "),
            "Hello, explorer. AIRA is ready.",
          ][n];
          break;
        case 2:
          result = [
            "Sample page → raster scan ready",
            "OCR → “Explain insertion sort.”",
            "Topic → algorithms · question type → explanation",
          ][n];
          break;
        case 3:
          if (n === 1) setBid((v) => v + 5);
          result =
            n === 0
              ? "Sample lot A · 10 kg of tomatoes"
              : n === 1
                ? "Sample bid accepted · " + (bid + 5) + " credits"
                : "Lot A matched at " + bid + " sample credits";
          break;
        case 4:
          result = [
            "Week 4 · component exercise ready for mentor review",
            "Sample résumé · project evidence located",
            "Sample ID EDU-7 matched the local example register",
          ][n];
          break;
        case 5:
          result =
            n === 0
              ? voted
                ? "This sample ballot is already recorded."
                : "Ballot A recorded in sample block 1."
              : n === 1
                ? voted
                  ? "Block 1 → preceding block 0 · link verified"
                  : "Ledger contains only the initial block."
                : "Demo tally · A = " + Number(voted);
          if (n === 0) setVoted(true);
          break;
        case 6:
          result = [
            "Wedding · garden stage · 18:00",
            "Conference · presentation stage · 10:00",
            "Birthday · celebration stage · 16:00",
          ][n];
          break;
        case 7:
          if (n === 0)
            result = sampleBook.title
              .toLowerCase()
              .includes(input.toLowerCase())
              ? sampleBook.title + " · " + (loan ? "On loan" : "Available")
              : "No matching sample title";
          else {
            result =
              n === 1
                ? loan
                  ? "Already checked out."
                  : "Loan recorded for the sample reader."
                : loan
                  ? "Returned to shelf B-04."
                  : "Already on shelf B-04.";
            setLoan(n === 1);
          }
          break;
        case 8:
          result = [
            "Motor and rotor housing assembled.",
            "Rotor, spacers and housing separated.",
            "Turntable running. Use the viewing-angle control to inspect the assembly.",
          ][n];
          break;
      }
    setOutput(result);
  }
  return (
    <section className="simulator">
      <small>ILLUSTRATIVE SIMULATION</small>
      <h4>{config[lab ? 2 : 0]}</h4>
      {lab && i === 1 && (
        <label>
          <input
            type="checkbox"
            checked={token}
            onChange={(e) => setToken(e.target.checked)}
          />{" "}
          Include sample token
        </label>
      )}
      {((lab && i === 2) || (!lab && i === 7)) && (
        <label>
          {lab ? "Book ID (sample 7)" : "Search the sample catalogue"}
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={lab ? "7" : sampleBook.title}
          />
        </label>
      )}
      {lab && i === 0 && (
        <div className={"webPreview viewport" + phase}>
          <b>Workspace</b>
          <div>
            <span>Profile</span>
            <span>Projects</span>
            <span>Contact</span>
          </div>
        </div>
      )}
      {lab && i === 3 && (
        <svg
          viewBox="0 0 100 46"
          height="48"
          aria-label={options[phase] + " vision sample"}
        >
          <polygon
            points={Array.from({ length: phase + 3 }, (_, j) => {
              const a = (j * 2 * Math.PI) / (phase + 3) - Math.PI / 2;
              return 50 + 19 * Math.cos(a) + "," + (23 + 19 * Math.sin(a));
            }).join(" ")}
            fill="#7ccdc3"
          />
        </svg>
      )}
      <div className="simOptions">
        {options.map((name, n) => (
          <button
            key={name}
            aria-pressed={output ? phase === n : false}
            onClick={() => run(n)}
          >
            {name}
          </button>
        ))}
      </div>
      <output aria-live="polite">
        {output || "Select an operation to run the sample."}
      </output>
    </section>
  );
}
export default function FieldGuide({
  world,
  i,
  part,
  phase,
  setPhase,
  rotation,
  setRotation,
  close,
}: Props) {
  const [step, setStep] = useState(0),
    [replay, setReplay] = useState(0),
    [skill, setSkill] = useState("");
  const [name, detail] = entries(world)[i];
  let speech =
    world === 0
      ? portraitTale
      : world === 1
        ? planetTales[i]
        : world === 2
          ? labTales[i]
          : world === 3
            ? projectDemos[i][3]
            : i === 0
              ? "Meow! This is one of Mallikarjun's proud achievements. His team secured first prize at the Pahal Hackathon in Sangli!"
              : name + " · " + detail;
  if (world === 3 && step) speech = projectSteps[i][step - 1];
  return (
    <section className="fieldGuide" data-world={world}>
      <small>AIRA · FIELD GUIDE</small>
      <blockquote key={step + "-" + replay}>{speech}</blockquote>
      {part && world === 3 && (
        <p>
          Inspecting <b>{part}</b>
        </p>
      )}
      {world === 3 && (
        <>
          <div className="simOptions">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
            >
              Previous
            </button>
            <button disabled={step === 2} onClick={() => setStep(step + 1)}>
              Next
            </button>
            <button
              onClick={() => {
                setStep(0);
                setReplay((n) => n + 1);
              }}
            >
              Replay
            </button>
            <button onClick={close}>Skip</button>
          </div>
          <p>{projectDemos[i][2]}</p>
          {i === 0 ? (
            <p>
              Founder · Mallikarjun is building UK RentServe in North Karnataka.
            </p>
          ) : (
            <p>Individual technical contributions have not been documented.</p>
          )}
        </>
      )}
      {world === 2 && (
        <>
          <label>
            Inspect technology{" "}
            <select value={skill} onChange={(e) => setSkill(e.target.value)}>
              <option value="">Choose a skill</option>
              {stations[i][1].split(", ").map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
          {skill && (
            <p>
              {Object.assign({}, ...Object.values(skills))[skill]} Associated
              projects ·{" "}
              {projects
                .filter((p) => p.stack.includes(skill))
                .map((p) => p.name)
                .join(", ") || "Not documented"}
            </p>
          )}
        </>
      )}
      {(world === 2 || world === 3) && (
        <Simulation world={world} i={i} phase={phase} setPhase={setPhase} />
      )}
      {(world === 3 || world === 4) && (
        <label>
          Viewing angle{" "}
          <input
            type="range"
            min="-180"
            max="180"
            value={Math.round((rotation * 180) / Math.PI)}
            onChange={(e) =>
              setRotation((Number(e.target.value) * Math.PI) / 180)
            }
          />
        </label>
      )}
      {world === 1 && (
        <button
          className="smallBtn"
          onClick={() => {
            controls.galaxyOverview = true;
            controls.target = null;
            close();
          }}
        >
          Return to galaxy overview
        </button>
      )}
    </section>
  );
}
