import { Link } from 'react-router-dom';
import { useContent } from '../content.jsx';
import { useTitle } from '../utils.js';
import Html from '../components/Html.jsx';
import Reveal from '../components/Reveal.jsx';
import '../styles/bio.css';

export default function Bio() {
  const { bio, site, shows, home } = useContent();
  const { founder, collective, endorsement, cv } = bio;
  useTitle(bio.title);

  const showTitles = new Map(shows.items.map(({ slug, title }) => [slug, title]));
  const download = (
    <a className="bio-link" href={cv.url} download>
      {cv.label} <span aria-hidden="true">↓</span>
    </a>
  );

  return (
    <article className="bio container">
      <header className="bio-hero">
        <div className="bio-identity">
          <p className="bio-label">{founder.role}</p>
          <h1>{founder.name}</h1>
          <p className="bio-affiliation">{founder.affiliation}</p>
        </div>
        <img className="bio-portrait" src={founder.portrait} alt={founder.name}
          width="760" height="1000" fetchPriority="high" />
        <div className="bio-lead">
          <p className="bio-question">{founder.question}</p>
          <p>{founder.intro}</p>
          <div className="bio-actions">
            <a className="bio-link" href="#works">{bio.worksLabel} <span aria-hidden="true">↓</span></a>
            {download}
          </div>
        </div>
      </header>

      <section className="bio-section bio-practice">
        <div>
          <h2>{founder.heading}</h2>
          <div className="bio-copy">
            {founder.paragraphs.map((text) => <Html as="p" key={text} html={text} />)}
          </div>
        </div>
        <figure className="bio-statement">
          <blockquote>“{founder.quote}”</blockquote>
          <figcaption>{founder.name}</figcaption>
        </figure>
      </section>

      <section className="bio-section" id="works">
        <h2>{bio.worksHeading}</h2>
        <div className="bio-works">
          {shows.items.map((show) => (
            <Link key={show.slug} to={`/${show.slug}`}>
              <img src={show.image} alt="" loading="lazy" />
              <h3>{show.title} <span aria-hidden="true">→</span></h3>
              <p>{show.format}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bio-section bio-collective">
        <div>
          <h2>{collective.heading}</h2>
          <p className="bio-label">{collective.subtitle}</p>
          <p className="bio-breath">
            <bdi lang="ar" dir="rtl">{collective.arabic}</bdi> {collective.meaning}
          </p>
          <p className="bio-breath-intro">{collective.intro}</p>
        </div>
        <div className="bio-copy">
          {collective.paragraphs.map((text) => <Html as="p" key={text} html={text} />)}
        </div>
      </section>

      <section className="bio-section">
        <h2>{bio.appearancesHeading}</h2>
        <Html as="p" className="bio-residency" html={bio.residency} />
        <ul className="bio-venues">
          {bio.appearances.map(({ venue, city, slug, year }) => (
            <li key={`${year}-${venue}-${slug}`}>
              <time dateTime={year}>{year}</time>
              <strong>{venue}</strong>
              <span>{city}</span>
              <Link to={`/${slug}`}>{showTitles.get(slug)}</Link>
            </li>
          ))}
        </ul>
      </section>

      <Reveal as="figure" className="bio-endorsement">
        <blockquote cite={endorsement.source}>“{endorsement.text}”</blockquote>
        <figcaption>
          <a href={endorsement.source} target="_blank" rel="noopener noreferrer">
            {endorsement.credit} <span aria-hidden="true">↗</span>
          </a>
        </figcaption>
      </Reveal>

      <section className="bio-section bio-bookings">
        <img src={bio.bottomImage} alt="Dancer suspended mid-leap" width="1800" height="1200" loading="lazy" />
        <div>
          <h2>{home.contact.heading}</h2>
          <p>{bio.booking}</p>
          <a className="bio-email" href={`mailto:${site.email}`}>{site.email} <span aria-hidden="true">↗</span></a>
          {download}
        </div>
      </section>
    </article>
  );
}
