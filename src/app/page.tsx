import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Practice } from "@/components/Practice";
import { Events } from "@/components/Events";
import { Voices } from "@/components/Voices";
import { Contact } from "@/components/Contact";
import { Motion } from "@/components/Motion";
import { FooterHeight } from "@/components/FooterHeight";
import { Pic } from "@/components/Pic";
import { Arrow, Coil, Title } from "@/components/bits";
import { EMAIL, FACULTY, INSTAGRAM, NAV } from "@/lib/content";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Trainings />
        <Practice />
        <Events />
        <Voices />
        <Teachers />
        <Contact />
      </main>
      <Footer />
      <Motion />
      <FooterHeight />
    </>
  );
}

function About() {
  return (
    <section className="frame about" id="about" aria-labelledby="about-title">
      <div className="cell" data-clip>
        <Pic
          name="dance"
          alt="Two dancers moving together in an Embodied Flow class"
          sizes="(min-width: 1024px) max(38vw, 150vh), 100vw"
          position="58% 40%"
        />
      </div>

      <div className="about-text">
        <Title text="Remembering the totality of what we are" id="about-title" />
        <p className="lead" data-fade>
          An integrative blend of hatha yoga, somatics, movement meditation, tantric philosophy and transpersonal
          psychology. Flow as meditation in action.
        </p>
        <div className="chips" data-fade="0.1">
          <span className="chip">Body-Mind Centering®</span>
          <span className="chip">Non-dual Tantra</span>
          <span className="chip">Free movement</span>
          <span className="chip">Somatic psychology</span>
        </div>
        <p className="small" data-fade="0.15">
          Founded in Bali in 2013, with certified facilitators now teaching in over 50 countries.
        </p>
        <div data-fade="0.2">
          <a className="btn btn-ink" href="#practice">
            Explore the practice <Arrow />
          </a>
        </div>
      </div>

      <div className="about-stack">
        <div className="cell" data-clip>
          <Pic
            name="meditate"
            alt="Students meditating cross-legged in the shala"
            sizes="(min-width: 1024px) max(28vw, 90vh), max(60vw, 400px)"
            position="50% 50%"
          />
        </div>
        <div className="cell" data-clip>
          <Pic
            name="touch"
            alt="A hand extended in a slow somatic movement"
            sizes="(min-width: 1024px) max(28vw, 62vh), max(40vw, 400px)"
            position="60% 50%"
          />
        </div>
      </div>
    </section>
  );
}

function Trainings() {
  return (
    <section className="frame trainings" id="trainings" aria-labelledby="trainings-title">
      <div className="tr-head">
        <Title text="Dive into the slipstream of flow" id="trainings-title" />
        <p className="lead" data-fade>
          The technology of awakening through yoga, somatics and non-dual Tantra, from your first 200 hours to RYT-500.
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/rys-300.png" alt="Yoga Alliance RYS 300 registered school" width={76} height={76} loading="lazy" />
      </div>

      <div className="tr-grid">
        <article className="card">
          <div className="cell" data-clip>
            <Pic
              name="shala"
              alt="Trainees in a lunge in the open-air shala in Ubud"
              sizes="(min-width: 1024px) max(35vw, 76vh), 100vw"
              position="50% 55%"
            />
          </div>
          <div className="card-body">
            <h3 className="h3">200h Foundation Training</h3>
            <p className="small">
              The entry point to yoga and somatics: body systems, embodied anatomy, tantric methodology and the art of
              facilitation.
            </p>
            <div className="card-foot">
              <div className="chips">
                <span className="chip">Foundational</span>
                <span className="chip">In person</span>
              </div>
              <a className="btn btn-line" href="#contact" data-enquire="the 200h Foundation Training">
                Enquire <Arrow />
              </a>
            </div>
          </div>
        </article>

        <article className="card">
          <div className="cell" data-clip>
            <Pic
              name="hands"
              alt="A teacher guiding a student's hands during a somatic exercise"
              sizes="(min-width: 1024px) max(35vw, 76vh), 100vw"
              position="45% 45%"
            />
          </div>
          <div className="card-body">
            <h3 className="h3">300h Advanced Training</h3>
            <p className="small">
              Three 100h immersions, Somatic Body, Somatic Mind and Art of Embodied Expression, toward RYT-500.
            </p>
            <div className="card-foot">
              <div className="chips">
                <span className="chip">May – Jun 2027</span>
                <span className="chip">Ubud, Bali</span>
              </div>
              <a className="btn btn-line" href="#contact" data-enquire="the 300h Advanced Training">
                Enquire <Arrow />
              </a>
            </div>
          </div>
        </article>

        <div className="cert">
          <div style={{ display: "grid", gap: 12 }}>
            <h3 className="h3">Become a certified teacher</h3>
            <p className="lead">Inspired and Certified tracks, each reviewed by a personal mentor.</p>
          </div>
          <ul className="steps">
            <li>
              <Coil />
              <p>
                Complete your training
                <span>200h or 300h modules with Tara and the faculty.</span>
              </p>
            </li>
            <li>
              <Coil />
              <p>
                Gain teaching experience
                <span>100 to 500 hours of public classes, by level.</span>
              </p>
            </li>
            <li>
              <Coil />
              <p>
                Film a class
                <span>Show the core concepts with the video report.</span>
              </p>
            </li>
            <li>
              <Coil />
              <p>
                Mentor review
                <span>Personal feedback, then your certification.</span>
              </p>
            </li>
          </ul>
          <a className="btn btn-mauve" href="#teachers" style={{ alignSelf: "flex-start" }}>
            Meet our teachers <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}

function Teachers() {
  return (
    <section className="frame teachers" id="teachers" aria-labelledby="teachers-title">
      <div className="cell" data-clip>
        <Pic
          name="tara"
          alt="Tara Judelle, founder of Embodied Flow, moving with one arm raised"
          sizes="(min-width: 1024px) max(39vw, 100vh), 100vw"
          position="32% 22%"
        />
      </div>

      <div className="te-side">
        <div className="te-text">
          <Title text="Tara Judelle" id="teachers-title" />
          <p className="te-role" data-fade>
            Founder and lead teacher
          </p>
          <p className="lead te-bio" data-fade="0.1">
            Facilitating yoga since 2001, Tara moved from Los Angeles to Bali in 2010 and now leads trainings,
            immersions and retreats worldwide. Three decades of dance, Tai Chi, theatre and movement improvisation shape
            her teaching.
          </p>
          <div data-fade="0.2">
            <a className="btn btn-ink" href="#trainings">
              Train with Tara <Arrow />
            </a>
          </div>
        </div>

        <div className="te-row">
          <figure className="cell person" data-clip>
            <Pic
              name="rebecca"
              alt="Rebecca Brady Kasdan"
              sizes="(min-width: 1024px) max(18vw, 72vh), 50vw"
              position="40% 30%"
            />
            <figcaption>
              Rebecca &ldquo;Brady&rdquo; Kasdan<span>Executive Director</span>
            </figcaption>
          </figure>
          <figure className="cell person" data-clip>
            <Pic name="anja" alt="Anja Bergh" sizes="(min-width: 1024px) max(18vw, 72vh), 50vw" position="50% 30%" />
            <figcaption>
              Anja Bergh<span>Communications Director</span>
            </figcaption>
          </figure>
          <div className="faculty">
            <h3 className="h3">Global faculty</h3>
            <ul>
              {FACULTY.map((f) => (
                <li key={f.name}>
                  {f.name}
                  <span>{f.place}</span>
                </li>
              ))}
            </ul>
            <p className="small">And certified facilitators in over 50 countries.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="foot-top">
        <a href="#top" aria-label="Embodied Flow, back to top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo.png" alt="Embodied Flow" translate="no" width={500} height={89} loading="lazy" />
        </a>
        <nav className="foot-nav" aria-label="Footer">
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="foot-contact">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </div>
      </div>
      <div className="foot-bottom">
        <p>© 2026 Embodied Flow™. A registered trademark of Tara Judelle LLC, worldwide.</p>
        <p>Ubud, Bali</p>
      </div>
    </footer>
  );
}
