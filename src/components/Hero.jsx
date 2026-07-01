import { useEffect, useState } from "react";
import { profile } from "../siteConfig";

function useTypewriter(words, { typeSpeed = 70, deleteSpeed = 40, pause = 1500 } = {}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => i + 1);
    } else {
      timeout = setTimeout(
        () => {
          setText((t) => (deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)));
        },
        deleting ? deleteSpeed : typeSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

export default function Hero() {
  const role = useTypewriter(profile.roles);

  return (
    <header className="hero" id="home">
      <div className="container hero-inner">
        <p className="eyebrow">Hi, my name is</p>
        <h1 className="hero-title">
          <span className="gradient-text">{profile.name}.</span>
        </h1>
        <p className="hero-role">
          {role}
          <span className="cursor" aria-hidden="true" />
        </p>
        <p className="hero-tagline">{profile.bio}</p>
        <div className="hero-ctas">
          <a className="btn btn-primary" href="#projects">
            Check out my work
          </a>
          <a className="btn btn-ghost" href="#contact">
            Get in touch
          </a>
          {profile.resumeUrl ? (
            <a className="btn btn-ghost" href={profile.resumeUrl} target="_blank" rel="noreferrer">
              Resume
            </a>
          ) : null}
        </div>
      </div>
    </header>
  );
}
