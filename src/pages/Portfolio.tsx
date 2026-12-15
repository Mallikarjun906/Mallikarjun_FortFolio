import { Header } from "../components/Common";
import { Contact, Detail } from "../components/Content";
import {
  awards,
  education,
  profile,
  projects,
  skills,
  startup,
  training,
} from "../data/profile";
import { ArrowDownRight, Download } from "lucide-react";
function Rows({ items }: { items: string[][] }) {
  return (
    <dl>
      {items.map(([a, b]) => (
        <div key={a}>
          <dt>{a}</dt>
          <dd>{b}</dd>
        </div>
      ))}
    </dl>
  );
}
export default function Portfolio() {
  return (
    <>
      <Header portfolio />
      <main className="resume">
        <div className="eyebrow">
          <span className="liveDot" />
          Professional portfolio
        </div>
        <h1>
          Mallikarjun Mohan
          <br />
          <em>Badiger.</em>
        </h1>
        <p>{profile.title}</p>
        <div className="actions">
          <a className="primary" href="#contact">
            Hire Me <ArrowDownRight size={17} />
          </a>
          <a className="secondary" href={profile.resume} download>
            <Download size={16} /> Résumé
          </a>
        </div>
        <section>
          <h2>About me</h2>
          <p>{profile.about}</p>
        </section>
        <section>
          <h2>Education</h2>
          <Rows items={education} />
        </section>
        <section>
          <h2>Technical skills</h2>
          {Object.entries(skills).map(([k, s]) => (
            <div key={k}>
              <h3>{k}</h3>
              <p>{Object.keys(s).join(" · ")}</p>
            </div>
          ))}
        </section>
        <section>
          <h2>Projects</h2>
          {projects.map((p, i) => (
            <details key={p.name}>
              <summary>{p.name}</summary>
              <Detail w={3} i={i} />
            </details>
          ))}
        </section>
        <section>
          <h2>Internship & certifications</h2>
          <Rows items={training} />
        </section>
        <section>
          <h2>Hackathon achievements</h2>
          <Rows items={awards} />
        </section>
        <section>
          <h2>UK RentServe</h2>
          <p>Namma Uttara Karnataka</p>
          <Rows items={startup} />
        </section>
        <section id="contact">
          <h2>Let’s build together.</h2>
          <Contact />
        </section>
      </main>
    </>
  );
}
