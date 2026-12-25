import type { ReactNode } from 'react';
import photo from './assets/sadhuram.jpg';
import twiggy from './assets/twiggy-genie.webp';
import Demos from './Demos';
import { Clock, CopyEmail, Counter, Marquee, QuickMenu, Summary, ThemeButton } from './Extras';
import Network from './Network';
import { about, achievements, autobrew, education, facts, foundations, links, moreProjects, openSource, projects, questions, skills, tools } from './content';

const Out = ({ href, children, className }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} className={className} target="_blank" rel="noreferrer">{children}</a>
);

const AtlasFlow = () => (
  <div className="flow">
    <ol>
      <li><strong>Architect</strong> splits the request</li>
      <li><strong>Coder</strong> writes code and tests</li>
      <li><strong>Verifier</strong> runs the tests in a sandbox</li>
    </ol>
    <div className="results">
      <p><strong>Tests pass</strong> The code is returned.</p>
      <p className="retry"><strong>Tests fail</strong> The coder tries again, using similar past fixes.</p>
    </div>
  </div>
);

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="progress" aria-hidden="true" />
      <header className="top">
        <div className="wrap">
          <a className="name" href="#main">Sadhuram</a>
          <nav aria-label="Main">
            <a href="#demos">Demos</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
          <QuickMenu />
          <ThemeButton />
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <Network />
          <div className="wrap">
            <div>
              <p className="open">Open to SDE, backend, AI and cloud roles</p>
              <h1>Sadhuram Agarwal</h1>
              <p className="lede">I build AI agents that do real work, and the backend that keeps them in line.</p>
              <div className="actions">
                <a className="button" href="#demos">Play with my work</a>
                <Out className="button quiet" href={links.resume}>View resume</Out>
                <Summary />
              </div>
            </div>
            <figure>
              <img src={photo} alt="Sadhuram Agarwal" width="385" height="530" />
            </figure>
          </div>
        </section>

        <Marquee items={tools} />

        <section id="about" className="wrap about">
          <h2>{about.statement}</h2>
          <div className="aboutside">
            <p>{about.text}</p>
            <p><strong>Bengaluru, India.</strong> It’s <Clock /> here right now.</p>
          </div>
          <ul className="facts">
            {facts.map(([number, suffix, label]) => <li key={label}><Counter to={number} suffix={suffix} /><span>{label}</span></li>)}
          </ul>
        </section>

        <section id="demos" className="wrap block">
          <h2>Don’t just read about it. Try it.</h2>
          <Demos />
          <p className="note">These are small simulations that run in your browser. The full projects are below.</p>
        </section>

        <section id="projects" className="wrap block">
          <h2>Projects</h2>
          <div className="stack">
            {projects.map((project) => (
              <article className="project" key={project.id}>
                <div className="copy">
                  <h3>{project.title}</h3>
                  <p className="summary">{project.summary}</p>
                  <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  <p className="tech">{project.stack}</p>
                  <div className="actions">
                    <Out className="button" href={project.live}>Try {project.title}</Out>
                    <Out className="button quiet" href={project.code}>{project.title} code</Out>
                  </div>
                  {project.note && <p className="note">{project.note}</p>}
                </div>
                <div className="visual">
                  {project.id === 'atlas'
                    ? <AtlasFlow />
                    : <img src={twiggy} width="1040" height="820" alt="Twiggy Genie start screen, with choices for city, budget, diet and allergies" />}
                </div>
              </article>
            ))}
          </div>

          <div className="trio">
            <article>
              <div className="mini auc" role="img" aria-label="Forecast score of 0.61 at 30 days and 0.52 at 5 days, where 0.50 is a coin flip">
                <p><span>30 days</span><i style={{ width: '61%' }} /><b>0.61</b></p>
                <p><span>5 days</span><i style={{ width: '52%' }} /><b>0.52</b></p>
                <small>0.50 is a coin flip</small>
              </div>
              <h3>FinSentinel Pro</h3>
              <p>Five agents study a stock, then a judge can refuse to approve the result. It shows its real forecast scores, even the weak ones.</p>
              <p className="tech">LangGraph, XGBoost, FastAPI, React</p>
              <div className="links"><Out href="https://github.com/sadhuram09/FinSentinel-pro">FinSentinel code</Out></div>
            </article>
            <article>
              <div className="mini agents" aria-hidden="true"><div>{['Market', 'Founder', 'Competitor', 'Financial', 'Risk'].map((a) => <span key={a}>{a}</span>)}</div><span>Critic</span><span>Final memo</span></div>
              <h3>VentureScope</h3>
              <p>Seven AI agents review a startup and write an investment memo in about 40 seconds. A critic challenges the others first.</p>
              <p className="tech">FastAPI, Groq, ChromaDB, React</p>
              <div className="links"><Out href="https://venture-scope-five.vercel.app/">Try VentureScope</Out><Out href="https://github.com/sadhuram09/venture-scope">VentureScope code</Out></div>
            </article>
            <article>
              <div className="mini hello" aria-hidden="true"><span lang="hi">नमस्ते</span><span lang="kn">ನಮಸ್ಕಾರ</span><span>Hello</span></div>
              <h3>Vaani Seva</h3>
              <p>A voice assistant that helps people in rural India find welfare schemes they may qualify for. Built with a team.</p>
              <p className="tech">Flask, XGBoost, SHAP, Gemini</p>
              <div className="links"><Out href="https://github.com/amanshekhar0/hack2skill">Vaani Seva code</Out></div>
            </article>
          </div>

          <ul className="more">
            {moreProjects.map(([name, text, code, live]) => (
              <li key={name}><h3>{name}</h3><p>{text}</p><div className="links">{live && <Out href={live}>Try {name}</Out>}<Out href={code}>{name} code</Out></div></li>
            ))}
          </ul>
        </section>

        <section id="skills" className="skills">
          <div className="wrap">
            <h2>What I work with</h2>
            <div className="bento">
              {skills.map((group) => (
                <article key={group.title}>
                  <h3>{group.title}</h3>
                  <p>{group.text}</p>
                  <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
              ))}
              <article className="tall">
                <h3>Foundations</h3>
                <dl>{foundations.map(([name, items]) => <div key={name}><dt>{name}</dt><dd>{items}</dd></div>)}</dl>
                <Out className="button light" href={links.github}>See my code</Out>
              </article>
            </div>
          </div>
        </section>

        <section id="experience" className="wrap block">
          <h2>Experience</h2>
          <div className="job">
            <div className="role">
              <h3>AI Software Engineer Intern</h3>
              <p><Out href="https://autobrew.ai">Autobrew</Out></p>
              <p>July 2026 to present</p>
            </div>
            <dl>{autobrew.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
          </div>
          <div className="study">
            <div>
              <h3>What’s the best way to give an AI agent context?</h3>
              <p>I tested 7 methods over 140 sessions at Autobrew. The best one cut both numbers sharply, with no drop in answer quality.</p>
            </div>
            <div className="bars">
              <p><strong>89% fewer</strong> tokens</p><div><i style={{ width: '11%' }} /></div>
              <p><strong>81% lower</strong> cost per task</p><div><i style={{ width: '19%' }} /></div>
              <small>The bright part is what was still used.</small>
            </div>
          </div>
          <div className="oss">
            <div><h3>Open source</h3><p>Contributing to <Out href="https://github.com/kubeflow/mcp-server">Kubeflow’s MCP server</Out> since December 2026.</p></div>
            <ul>{openSource.map(([title, text, href, id]) => <li key={id}><strong>{title}</strong><span>{text}</span><Out href={href}>Pull request {id}</Out></li>)}</ul>
          </div>
        </section>

        <section id="wins" className="wrap block">
          <h2>Hackathons and competitions</h2>
          <ul className="awards">
            {achievements.map(([result, name, detail]) => (
              <li key={name}><span className="result">{result}</span><strong>{name}</strong>{detail && <span>{detail}</span>}</li>
            ))}
          </ul>
        </section>

        <section className="wrap block split">
          <h2>Questions you might have</h2>
          <div>
            {questions.map(([question, answer], i) => (
              <details key={question} name="questions" open={i === 0}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </section>

        <section className="wrap block split">
          <h2>Education</h2>
          <ul className="education">
            {education.map(([course, school, year, score]) => (
              <li key={course}><div><strong>{course}</strong><span>{school}</span></div><div><span>{year}</span><span>{score}</span></div></li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2>Have a role or project in mind?</h2>
          <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
          <div className="actions"><a className="button" href={`mailto:${links.email}`}>Write to me</a><CopyEmail /></div>
          <div className="foot">
            <a href={`tel:${links.phone.replace(/-/g, '')}`}>{links.phone}</a>
            <Out href={links.linkedin}>LinkedIn</Out>
            <Out href={links.github}>GitHub</Out>
            <Out href={links.resume}>Resume</Out>
            <Out href={links.siteSource}>Code for this site</Out>
          </div>
        </div>
      </footer>
    </>
  );
}
