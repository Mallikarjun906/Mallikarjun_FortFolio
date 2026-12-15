import { useState } from "react";
import { Download, Mail, ExternalLink } from "lucide-react";
import { entries, profile, projects } from "../data/profile";
import { downloadText } from "./Common";
export function Contact() {
  const [ready, setReady] = useState(false);
  return (
    <div className="contact">
      <p>For job opportunities and collaborations with Mallikarjun.</p>
      <div className="links">
        {Object.entries({
          Email: profile.email,
          GitHub: profile.github,
          LinkedIn: profile.linkedin,
        }).map(([label, url]) =>
          url ? (
            <a key={label} href={label === "Email" ? "mailto:" + url : url}>
              {label} ↗
            </a>
          ) : (
            <span key={label}>{label} · Unlisted</span>
          ),
        )}
      </div>
      <a className="textLink" download href={profile.resume}>
        <Download size={15} /> Download résumé
      </a>
      <form
        onChange={() => setReady(false)}
        onSubmit={(e) => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          const message =
            "From " +
            form.get("name") +
            " <" +
            form.get("email") +
            ">\n\n" +
            form.get("message");
          if (profile.email)
            location.href =
              "mailto:" +
              profile.email +
              "?subject=Portfolio%20enquiry&body=" +
              encodeURIComponent(message);
          else downloadText("portfolio-enquiry.txt", message);
          setReady(true);
        }}
      >
        <label>
          Your name
          <input
            name="name"
            required
            maxLength={100}
            pattern=".*\S.*"
            autoComplete="name"
          />
        </label>
        <label>
          Your email
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
          />
        </label>
        <label>
          Message
          <textarea name="message" required minLength={5} maxLength={4000} />
        </label>
        <p>
          {profile.email
            ? "Open your email app to send your enquiry."
            : "A contact address has not been listed. Save a copy of your enquiry."}
        </p>
        <button className="primary">
          <Mail size={16} />
          {profile.email ? "Open email draft" : "Download enquiry"}
        </button>
        {ready && (
          <p role="status">
            {profile.email
              ? "Email draft prepared."
              : "Your enquiry download is ready. No message has been sent."}
          </p>
        )}
      </form>
    </div>
  );
}
export function Detail({ w, i }: { w: number; i: number }) {
  const [title, desc] = entries(w)[i] || [];
  const p = projects[i];
  return (
    <article className="detail">
      <h3>{title}</h3>
      <p>{desc}</p>
      {w === 0 && (
        <>
          <p>{profile.title}</p>
          <a className="textLink" href={profile.resume} download>
            <Download size={16} /> Download résumé
          </a>
          <a className="textLink" href="/portfolio#contact">
            Contact & social profiles <ExternalLink size={14} />
          </a>
        </>
      )}
      {w === 2 && (
        <p className="muted">
          Associated projects ·{" "}
          {projects
            .filter((p) => p.stack.includes(title))
            .map((p) => p.name)
            .join(", ") || "Not documented"}
        </p>
      )}
      {w === 3 && (
        <>
          <span className="pill">{p.status}</span>
          <p>Technology stack · {p.stack.join(", ") || "Not documented"}</p>
          <p>Key features · {p.features.join(" · ") || "Not documented"}</p>
          {p.screenshots.map((s) => (
            <img key={s} src={s} alt={p.name + " application screenshot"} />
          ))}
          {p.github && <a href={p.github}>GitHub repository ↗</a>}{" "}
          {p.demo && <a href={p.demo}>Live demo ↗</a>}
          {!p.github && !p.demo && !p.screenshots.length && (
            <small>
              Screenshots, repository and demo links have not been supplied.
            </small>
          )}
        </>
      )}
      {w === 6 && <Contact />}
    </article>
  );
}
