import Link from "next/link";
import { CopyEmail } from "@/components/home/copy-email";
import { ProjectScreen } from "@/components/home/project-screen";
import { TileField } from "@/components/home/tile-field";
import { Tiles } from "@/components/home/tiles";
import { roles, tools } from "@/data/experience";
import { labProjects } from "@/data/lab";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import {
  courseNarrow, courseWide, emailShape, frameTall, frameWide, nameShape, queries, remaining,
} from "@/lib/tiles";
import "./home.css";

export default function Home() {
  return (
    <div className="home">
      <TileField />
      <header className="bar">
        <a href="#top" className="bar-name">{site.name}</a>
        <nav aria-label="Page sections">
          <a href="#work" className="bar-section">Work</a>
          <a href="#queries" className="bar-section">Results</a>
          <a href="#experience" className="bar-section">Experience</a>
          <a href="#email">Email</a>
          <a href={site.cv} className="bar-cv">CV</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <h1 className="sr-only">Ahmad Kassar, full stack engineer</h1>
          <div className="name" data-tiles="name" data-color="#0b1726" data-hot="#ffffff">
            <Tiles shape={nameShape} />
          </div>
          <div className="hero-text">
            <p className="lead">
              Full stack engineer. I build ERP, SaaS and online stores, from the database to the screen.
            </p>
            <div className="hero-side">
              <p>Tripoli, Lebanon. At Horecons since 2025, working on an ERP for many companies.</p>
              <div className="actions">
                <a className="button solid" href="#work">See the work</a>
                <a className="button" href={site.cv}>Download the CV</a>
              </div>
            </div>
          </div>
        </section>

        <div id="work">
          {projects.map((p) => (
            <section key={p.id} className={`project ${p.id}`} data-hold aria-labelledby={p.id}>
              <div className="project-stage" data-stage>
                <div className="project-text">
                  <h2 id={p.id}>{p.name}</h2>
                  <p className="what">{p.what}</p>
                  <p>{p.built}</p>
                  <p className="stack">{p.stack}</p>
                  <div className="actions">
                    {p.links.map((l, i) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={i ? "button" : "button solid"}>
                        {l.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ))}
                  </div>
                </div>
                <ProjectScreen name={p.name} views={p.views} color={p.color} hot={p.hot}>
                  <Tiles shape={frameWide} className="wide" />
                  <Tiles shape={frameTall} className="tall" />
                </ProjectScreen>
              </div>
            </section>
          ))}
        </div>

        <section className="cut" id="queries" data-cut aria-labelledby="queries-title">
          <div className="cut-stage" data-stage>
            <div className="cut-text">
              <h2 id="queries-title">204 database queries, cut to 72</h2>
              <p>
                In the ERP I work on, one accounting posting used to make 204 database queries. I changed how it
                loads its data and now it makes 72. The API still returns exactly the same answer.
              </p>
              <p>Each tile is one query. The sales dashboard went from 62 to 41 the same way.</p>
              <p className="count" aria-hidden="true"><span data-count>72</span></p>
            </div>
            <div className="grid" data-tiles="queries" data-color="#1d3fc0" data-hot="#ffffff">
              <Tiles shape={queries} className="sockets" />
              <Tiles shape={remaining} className="kept" />
            </div>
          </div>
        </section>

        <section className="experience" id="experience" aria-labelledby="experience-title">
          <div className="course" data-tiles="course" data-color="#1d3fc0" data-hot="#ffb000">
            <Tiles shape={courseWide} className="wide" />
            <Tiles shape={courseNarrow} className="tall" />
          </div>
          <h2 id="experience-title">Experience</h2>
          <div className="roles">
            {roles.map((r) => (
              <article key={r.company}>
                <h3>{r.company}</h3>
                <p className="role-meta">{r.title}<br />{r.period}</p>
                <ul>{r.points.map((t) => <li key={t}>{t}</li>)}</ul>
              </article>
            ))}
          </div>
          <div className="split">
            <div>
              <h2>Tools I work with</h2>
              <dl>
                {tools.map((t) => (
                  <div key={t.group}><dt>{t.group}</dt><dd>{t.items}</dd></div>
                ))}
              </dl>
            </div>
            <div>
              <h2>Five tools to try here</h2>
              <ul className="lab">
                {labProjects.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/lab/${l.slug}`}><strong>{l.name}</strong><span>{l.blurb}</span></Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="contact" id="email" aria-labelledby="email-title">
          <h2 id="email-title">The 72 tiles that stayed</h2>
          <a className="email" href={`mailto:${site.email}`} data-tiles="email" data-color="#ffffff" data-hot="#ffce3a">
            <Tiles shape={emailShape} />
            <span className="sr-only">Email Ahmad Kassar</span>
          </a>
          <p className="address">{site.email}</p>
          <div className="actions">
            <CopyEmail email={site.email} />
            <a className="button" href={site.cv}>Download the CV</a>
            <a className="button" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
            <a className="button" href={site.github} target="_blank" rel="noopener noreferrer">GitHub<span className="sr-only"> (opens in a new tab)</span></a>
          </div>
          <footer>
            <p>Designed and built by Ahmad Kassar. <a href={site.source} target="_blank" rel="noopener noreferrer">Read the source</a></p>
          </footer>
        </section>
      </main>
    </div>
  );
}
