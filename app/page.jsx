const email = 'chendaqianapply@gmail.com';
const github = 'https://github.com/DaqianChen66';
const finalProject = 'https://github.com/DaqianChen66/econ5200-final';

const education = [
  {
    university: 'Northeastern University',
    program: 'MS in Economics (Data Science Concentration)',
    honor: 'Departmental Merit Scholarship',
    dates: '09/2025 - Present',
  },
  {
    university: 'University of California, Berkeley',
    program: 'Summer School Program',
    dates: '07/2024 - 08/2024',
  },
  {
    university: 'Sichuan University',
    program: 'BSc in Economics',
    honor: 'First Class Scholarship',
    dates: '09/2021 - 06/2025',
  },
];

const research = [
  {
    title: 'LLM Applications in Economics',
    context: 'Northeastern University · Research Assistant',
    date: 'Ongoing',
    description: 'Designing experiments to evaluate LLM behavior in strategic decision-making, including bargaining, public goods contribution and risk preferences. Developing API-based simulations to compare LLM responses with human-subject benchmarks.',
  },
  {
    title: 'The Impact of ESG Information Disclosure on Green Transformation of Listed Energy Firms',
    context: 'Undergraduate Thesis',
    date: '2025',
    description: 'Constructed a composite green transition index and applied staggered difference-in-differences to study the effect of ESG rating coverage on green transformation in Chinese listed energy firms.',
  },
  {
    title: 'Quantification and Research of ESG Risk under the Dual Carbon Target',
    context: 'National Undergraduate Innovation Program',
    date: '2023',
    description: 'Integrated ESG indicators across rating agencies, examined sources of rating disagreement and used a Value-at-Risk framework to quantify ESG-driven investment risk.',
  },
  {
    title: 'Cross-Market Contagion and Systemic Risk of Digital Finance',
    context: 'National Undergraduate Innovation Program',
    date: '2023',
    description: 'Studied risk spillovers across credit and securities markets with a macro-micro framework, time-series analysis and network topology analysis.',
  },
];

const experience = [
  {
    role: 'Data Analysis Assistant',
    organization: 'Capgemini Consulting (China) Co., Ltd.',
    location: 'Shanghai, China',
    dates: '09/2024 - 10/2024',
    description: 'Cleaned credit card transaction data with Python, addressed missing values and outliers, drafted a product requirement document, and contributed to knowledge management documentation.',
  },
  {
    role: 'Financial Assistant',
    organization: 'Rizhao Dongchen Corporation Group Co., Ltd.',
    location: 'Rizhao, China',
    dates: '07/2023 - 08/2023',
    description: 'Reconciled financial data, performed variance analysis to verify record accuracy and helped document the firm’s economic accounting framework.',
  },
];

function Arrow() {
  return <span aria-hidden="true" className="external-arrow">↗</span>;
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{title}</h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top">Daqian Chen<span>.</span></a>
          <nav aria-label="Main navigation">
            <a href="#projects">Projects</a>
            <a href="#research">Research</a>
            <a href="#experience">Experience</a>
            <a href="#cv">CV</a>
          </nav>
        </div>
      </header>

      <main id="main" className="container">
        <section className="intro" id="top" aria-labelledby="name">
          <div className="intro-content">
            <p className="affiliation">Northeastern University</p>
            <h1 id="name">Daqian Chen</h1>
            <p className="degree">MS in Economics (Data Science Concentration)</p>
            <p className="bio">I am a graduate student in economics and a research assistant at Northeastern University. My research interests include applied econometrics, experimental economics, and the use of large language models in economic research, with additional work on ESG and digital finance.</p>
            <div className="contact">
              <a href={`mailto:${email}`}>Email <Arrow /></a>
              <a href={github}>GitHub <Arrow /></a>
            </div>
          </div>
          <div className="monogram" aria-hidden="true"><span>DC</span></div>
        </section>

        <Section id="projects" title="Projects">
          <article className="featured-project">
            <p className="project-type">Course Project · Northeastern University</p>
            <h3>Do Higher Rideshare Bills Change Whether Passengers Tip?</h3>
            <p>The instrumental-variable estimate was <strong>3.4672 percentage points per dollar</strong> in the probability of a positive recorded tip (95% date-cluster confidence interval: [-0.6544, 7.5887]). The interval includes zero, so the evidence for a causal effect remains inconclusive.</p>
            <p className="project-method">I used Chicago’s congestion-zone expansion as an instrument for pre-tip rideshare bills and analyzed a primary sample of 16,395 completed nonshared trips.</p>
            <div className="project-links">
              <a className="project-link" href={finalProject}>GitHub repository <Arrow /></a>
              <a className="project-link" href={`${finalProject}/blob/main/Final_Analysis.ipynb`}>Analysis notebook <Arrow /></a>
            </div>
          </article>
          <div className="entries">
            <article className="research-item">
              <h3>Empirical Measurement &amp; A/B Experiment Validation</h3>
              <p className="entry-meta">Course Project · Northeastern University</p>
              <p>Corrected a dashboard’s basket-value measurement by restoring missing consumer transactions and excluding business-to-business orders. Investigated the winner’s curse, experiment shipping rules and the relationship between statistical significance and realized returns.</p>
            </article>
            <article className="research-item">
              <h3>Bike-Rental Demand Empirical Analysis</h3>
              <p className="entry-meta">Course Project · Northeastern University</p>
              <p>Compared regression and random forest approaches to hourly bike-rental demand, identifying hour-of-day and temperature as primary demand drivers.</p>
            </article>
          </div>
        </Section>

        <Section id="research" title="Research">
          <div className="entries">
            {research.map((item) => (
              <article className="research-item" key={item.title}>
                <div className="entry-heading">
                  <h3>{item.title}</h3>
                  <span className="entry-date">{item.date}</span>
                </div>
                <p className="entry-meta">{item.context}</p>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="entries">
            {experience.map((item) => (
              <article className="research-item" key={item.organization}>
                <div className="entry-heading">
                  <h3>{item.role}</h3>
                  <span className="entry-date">{item.dates}</span>
                </div>
                <p className="entry-meta">{item.organization} · {item.location}</p>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="cv" title="CV">
          <h3 className="subheading">Education</h3>
          <div className="education-list">
            {education.map((item) => (
              <article className="education-item" key={item.university}>
                <div className="entry-heading">
                  <h4>{item.university}</h4>
                  <span className="entry-date">{item.dates}</span>
                </div>
                <p>{item.program}</p>
                {item.honor && <p className="honor">{item.honor}</p>}
              </article>
            ))}
          </div>
          <div className="cv-details">
            <div>
              <h3 className="subheading">Selected coursework</h3>
              <p>Calculus, Advanced Applied Econometrics, Advanced Mathematics and Statistics for Economists.</p>
            </div>
            <div>
              <h3 className="subheading">Technical skills</h3>
              <ul className="skills" aria-label="Technical skills">
                {['Stata', 'Python', 'R', 'SQL'].map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          </div>
        </Section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span>Daqian Chen</span>
          <div><a href={`mailto:${email}`}>Email</a><a href={github}>GitHub</a><a href="#top">Back to top ↑</a></div>
        </div>
      </footer>
    </>
  );
}
