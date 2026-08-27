"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Download,
  Mail,
  MapPin,
  Menu,
  Microscope,
  X,
} from "lucide-react";

const researchAreas = [
  {
    index: "01",
    title: "Pangenomics",
    text: "Testing how sampling, thresholds, and genome quality reshape the core and accessory genome.",
    detail: "Population-scale variation",
  },
  {
    index: "02",
    title: "Phylogenomics",
    text: "Reconstructing microbial relationships with reproducible marker selection and model-aware inference.",
    detail: "Genome to tree",
  },
  {
    index: "03",
    title: "Molecular clocks",
    text: "Studying how calibration and data choices influence evolutionary timelines across microbial lineages.",
    detail: "Tree to time",
  },
  {
    index: "04",
    title: "Astrobiology",
    text: "Connecting ancient microbial evolution and extremophile biology to questions about life beyond Earth.",
    detail: "Earth to elsewhere",
  },
];

const researchExtensions = [
  {
    title: "Comparative genomics",
    text: "Tracing horizontal gene transfer, functional adaptation, and metabolic pathway evolution across microbial lineages.",
    tools: "OrthoFinder · KEGG · eggNOG",
  },
  {
    title: "Data science & bioinformatics",
    text: "Designing scalable, reproducible HPC pipelines and exploring machine learning for trait prediction in multi-omics research.",
    tools: "Python · Snakemake · scikit-learn",
  },
];

const timeTreeQueries = [
  {
    label: "Human vs chimp",
    first: "Homo sapiens",
    second: "Pan troglodytes",
  },
  {
    label: "E. coli vs Salmonella",
    first: "Escherichia coli",
    second: "Salmonella enterica",
  },
  {
    label: "Two Bacteroides species",
    first: "Bacteroides thetaiotaomicron",
    second: "Bacteroides fragilis",
  },
  {
    label: "Bacteria vs Archaea",
    first: "Bacteria",
    second: "Archaea",
  },
];

const resourceGroups = [
  {
    title: "Foundational papers",
    items: [
      { name: "The bacterial pan-genome", detail: "Tettelin et al. · PNAS · 2005", tag: "Paper", href: "https://doi.org/10.1073/pnas.0506758102" },
      { name: "Ten years of pan-genome analyses", detail: "Vernikos et al. · Nature Reviews Microbiology", tag: "Review", href: "https://doi.org/10.1038/nrmicro3400" },
      { name: "A gentle introduction to pangenomics", detail: "Matthews et al. · Briefings in Bioinformatics", tag: "Paper", href: "https://doi.org/10.1093/bib/bbae588" },
      { name: "TimeTree 5", detail: "Kumar et al. · Molecular Biology and Evolution", tag: "Paper", href: "https://doi.org/10.1093/molbev/msac174" },
    ],
  },
  {
    title: "Tools & databases",
    items: [
      { name: "TimeTree of Life", detail: "Published species divergence times", tag: "Database", href: "https://timetree.org/" },
      { name: "Roary", detail: "Bacterial pangenome analysis", tag: "Tool", href: "https://sanger-pathogens.github.io/Roary/" },
      { name: "IQ-TREE", detail: "Maximum-likelihood phylogenetic inference", tag: "Tool", href: "https://iqtree.github.io/" },
      { name: "iTOL", detail: "Interactive phylogenetic tree visualization", tag: "Tool", href: "https://itol.embl.de/" },
    ],
  },
  {
    title: "Tutorials & learning",
    items: [
      { name: "The Pangenome", detail: "Open-access NCBI Bookshelf reference", tag: "Book", href: "https://www.ncbi.nlm.nih.gov/books/NBK558823/" },
      { name: "BEAST 2 tutorials", detail: "Bayesian molecular-clock walkthroughs", tag: "Tutorial", href: "https://beast2.org/tutorials/" },
      { name: "Canadian Bioinformatics Workshops", detail: "Open computational biology training materials", tag: "Course", href: "https://bioinformaticsdotca.github.io/" },
      { name: "NCBI GenBank", detail: "Primary nucleotide sequence archive", tag: "Database", href: "https://www.ncbi.nlm.nih.gov/genbank/" },
    ],
  },
];

const latestUpdates = [
  {
    date: "2025",
    label: "Oakland University feature",
    title: "From Ancient Genes to Modern Machines",
    text: "An Oakland Engineer research feature on the Battistuzzi Lab highlights microbial evolution, pangenome analysis, and Muhammad Bilal among the students advancing this work.",
    href: "https://www.oakland.edu/oaklandengineer/research/2026/from-ancient-genes-to-modern-machines/",
  },
  {
    date: "2026",
    label: "Speaking",
    title: "Selected for an AbGradCon oral presentation",
    text: "Presenting population-scale pangenome phylogenomics to the astrobiology community in Tucson, Arizona.",
  },
  {
    date: "2026",
    label: "Publishing",
    title: "Pangenomes chapter in the Encyclopedia of Evolutionary Biology",
    text: "A broad synthesis of how pangenomes reveal variation across populations, species, and evolutionary scales.",
  },
  {
    date: "Current",
    label: "Building",
    title: "An open ecosystem for microbial genome analysis",
    text: "Developing linked tools for genome curation, species resolution, pangenomics, phylogenomics, ordination, and deep-time inference.",
  },
];

const projects = [
  {
    number: "01",
    name: "PanPhyloFlow",
    statement: "Genome → pangenome → phylogeny, without hiding the choices.",
    description:
      "A teaching-oriented Nextflow workflow that connects annotation, Roary or Panaroo, threshold-aware summaries, IQ-TREE 3, and an inspectable report.",
    tags: ["Nextflow", "Roary", "Panaroo", "IQ-TREE 3"],
    href: "https://github.com/mbilal-OU/PanPhyloFlow",
    tone: "lime",
  },
  {
    number: "02",
    name: "PanGenFlow",
    statement: "Turn an NCBI taxon query into a traceable genome cohort.",
    description:
      "Genome retrieval, GCA/GCF reconciliation, metadata capture, explicit quality filters, and optional close-genome relatedness checks.",
    tags: ["NCBI Datasets", "CheckM2", "FastANI", "HPC"],
    href: "https://github.com/mbilal-OU/PanGenFlow",
    tone: "coral",
  },
  {
    number: "03",
    name: "SpeciesResolve",
    statement: "Treat species delineation as evidence, not one cutoff.",
    description:
      "Combines genome quality, ANI, alignment fraction, GTDB context, dereplication, and phylogenomics while preserving concordant, discordant, and unresolved cases.",
    tags: ["ANI", "GTDB-Tk", "dRep", "Phylogenomics"],
    href: "https://github.com/mbilal-OU/SpeciesResolve",
    tone: "paper",
  },
  {
    number: "04",
    name: "PanOrd",
    statement: "Read genome-level structure inside a gene-content matrix.",
    description:
      "An interpretable ordination workbench using PCA, Jaccard PCoA, metadata-aware visualization, and candidate gene-cluster loadings.",
    tags: ["R", "PCA", "Jaccard PCoA", "Roary"],
    href: "https://github.com/mbilal-OU/PanOrd",
    tone: "paper",
  },
  {
    number: "05",
    name: "Openness Estimator",
    statement: "Measure how a pangenome grows as genomes are added.",
    description:
      "Permutation-based accumulation curves and Heaps' law fitting with explicit gamma interpretation and publication-ready figures.",
    tags: ["Python", "Heaps' law", "Permutation", "Visualization"],
    href: "https://github.com/mbilal-OU/PanGenome-Openness-Estimator",
    tone: "coral",
  },
  {
    number: "06",
    name: "PhyloClockLab",
    statement: "Learn → apply → ship molecular-clock analysis.",
    description:
      "A learning-first laboratory for reproducible deep-time phylogenomics, beginning with manual understanding and sensitivity analysis before automation.",
    tags: ["MCMCTree", "PAML", "Calibration", "Slurm"],
    href: "https://github.com/mbilal-OU/PhyloClockLab",
    tone: "lime",
  },
];

const timeline = [
  {
    period: "2024 to present",
    role: "Doctoral Researcher",
    place: "Battistuzzi Lab · Oakland University",
    text: "Population-scale pangenomics, phylogenomics, molecular clocks, and microbial Tree of Life reconstruction.",
  },
  {
    period: "2024 to present",
    role: "Graduate Teaching Assistant",
    place: "Oakland University",
    text: "BIO 1201 Biology Laboratory and BIO 3401 Genetics Laboratory, with emphasis on experimental reasoning and data interpretation.",
  },
  {
    period: "2026 to 2027",
    role: "President",
    place: "Association of Graduate and Professional Students",
    text: "Representing and supporting the graduate and professional student community at Oakland University.",
  },
  {
    period: "2025",
    role: "Program Coordinator",
    place: "NSF NRT DAMOS · Oakland University",
    text: "Graduate training at the intersection of data analytics, multi-omics science, and interdisciplinary collaboration.",
  },
  {
    period: "Earlier role",
    role: "Lecturer in Biotechnology",
    place: "University of Sargodha · Pakistan",
    text: "Teaching and academic support across biotechnology, molecular biology, and bioinformatics.",
  },
];

const publications = [
  {
    year: "2026",
    type: "Encyclopedia chapter",
    title: "Pangenomes: Unveiling Genetic Diversity Across Populations and Beyond",
    authors: "Bilal, M. & Battistuzzi, F. U.",
    venue: "Encyclopedia of Evolutionary Biology, 2nd edition · Elsevier",
    href: "https://doi.org/10.1016/B978-0-443-15750-9.00139-7",
  },
  {
    year: "2024",
    type: "Research article",
    title: "In silico vaccine design for Yersinia enterocolitica",
    authors: "Kanwal, M., Basheer, A., Bilal, M., et al.",
    venue: "International Immunopharmacology · 143, 113241",
    href: "https://doi.org/10.1016/j.intimp.2024.113241",
  },
];

export default function Home() {
  const [firstTaxon, setFirstTaxon] = useState("Homo sapiens");
  const [secondTaxon, setSecondTaxon] = useState("Escherichia coli");
  const [repoCount, setRepoCount] = useState<number | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    let active = true;

    fetch("https://api.github.com/users/mbilal-OU")
      .then((response) => (response.ok ? response.json() : null))
      .then((profile) => {
        if (active && typeof profile?.public_repos === "number") {
          setRepoCount(profile.public_repos);
        }
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

  function closeMobileNav() {
    setMobileNavOpen(false);
  }

  function openTimeTree(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const first = firstTaxon.trim();
    const second = secondTaxon.trim();
    if (!first || !second) return;
    window.open(
      `https://timetree.org/search/pairwise/${encodeURIComponent(first)}/${encodeURIComponent(second)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <main>
      <nav className="nav-shell" aria-label="Primary navigation">
        <a className="wordmark" href="#top" aria-label="Muhammad Bilal, home">
          <img src="/bilal-mark.png" alt="" aria-hidden="true" />
          <span className="wordmark-copy">Muhammad Bilal</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#research">Research</a>
          <a href="#publications">Publications</a>
          <a href="#journey">Education</a>
          <a href="#projects">Projects</a>
          <a href="#resources">Resources</a>
        </div>
        <a className="nav-contact" href="mailto:mbilal@oakland.edu">
          Let&apos;s talk <ArrowUpRight size={15} />
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileNavOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileNavOpen((open) => !open)}
        >
          {mobileNavOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {mobileNavOpen ? (
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
          <a href="#about" onClick={closeMobileNav}>About</a>
          <a href="#research" onClick={closeMobileNav}>Research</a>
          <a href="#publications" onClick={closeMobileNav}>Publications</a>
          <a href="#journey" onClick={closeMobileNav}>Education</a>
          <a href="#projects" onClick={closeMobileNav}>Projects</a>
          <a href="#resources" onClick={closeMobileNav}>Resources</a>
          <a className="mobile-nav-contact" href="mailto:mbilal@oakland.edu" onClick={closeMobileNav}>
            Let&apos;s talk <ArrowUpRight size={16} />
          </a>
        </nav>
      ) : null}

      <section className="hero" id="top">
        <div className="hero-grain" />
        <div className="hero-copy">
          <div className="status-line">
            <span className="status-dot" />
            Doctoral researcher · Oakland University
          </div>
          <h1 className="hero-name">Muhammad Bilal</h1>
          <p className="hero-title">
            Reading the
            <span>microbial record.</span>
          </p>
          <p className="hero-deck">
            I connect population-scale genome variation to the deep history of
            life, and build open tools that make evolutionary analyses easier
            to inspect, test, and reuse.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#research">
              Explore the research <ArrowDownRight size={18} />
            </a>
            <a
              className="button-text"
              href="/Muhammad_Bilal_Academic_CV.pdf"
              download="Muhammad_Bilal_Academic_CV.pdf"
            >
              Download CV <Download size={16} />
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Research journey from genomes to evolutionary time">
          <div className="portrait-wrap">
            <img
              src="/muhammad-bilal.jpg"
              alt="Muhammad Bilal"
            />
            <div className="portrait-label">
              <span>Oakland University</span>
              <span>Rochester, Michigan</span>
            </div>
          </div>
        </div>

        <div className="hero-footer">
          <div>
            <span className="eyebrow">Research focus</span>
            <strong>Pangenomics · Phylogenomics · Molecular clocks · Astrobiology</strong>
          </div>
          <a href="#research" aria-label="Scroll to research">
            Scroll to enter <ArrowDownRight size={18} />
          </a>
        </div>
      </section>

      <section className="manifesto" id="about">
        <div className="about-heading">
          <div>
            <p className="section-kicker">Research perspective</p>
            <h2>Microbial evolution,<br />examined through genomes.</h2>
          </div>
          <p className="about-lede">
            I am Muhammad Bilal, a PhD researcher in the{" "}
            <a href="https://www.oakland.edu/biology/directory/battistuzzi/" target="_blank" rel="noreferrer">
              Battistuzzi Lab
            </a>{" "}
            at Oakland University. I investigate how microbial genomes change,
            how those changes alter phylogenetic inference, and what they can
            reveal about evolutionary history across deep time.
          </p>
        </div>
        <div className="manifesto-grid">
          <div className="about-story">
            <p>
              My route into evolutionary genomics began in biotechnology and
              microbial genome analysis. Today, I work across population-scale
              pangenomics, phylogenomics, molecular clocks, high-performance
              computing, and astrobiology.
            </p>
            <p>
              The connecting idea is simple: analytical choices should remain
              visible. I therefore pair biological questions with reproducible
              workflows, sensitivity analysis, and software that other
              researchers can inspect and reuse.
            </p>
          </div>
          <div className="metrics" aria-label="Professional highlights">
            <div><strong>{repoCount ?? "Open"}</strong><span>public repositories</span></div>
            <div><strong>Open</strong><span>evolving software ecosystem</span></div>
            <div><strong>2026</strong><span>AbGradCon oral speaker</span></div>
          </div>
        </div>
        <div className="about-links">
          <a href="https://www.oakland.edu/biology/directory/battistuzzi/" target="_blank" rel="noreferrer">
            Battistuzzi Lab <ArrowUpRight size={16} />
          </a>
          <a href="https://scholar.google.com/citations?user=nQycrykAAAAJ&hl=en" target="_blank" rel="noreferrer">
            Google Scholar <ArrowUpRight size={16} />
          </a>
          <a href="https://www.linkedin.com/in/itsmbilal88/" target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={16} />
          </a>
          <a href="mailto:mbilal@oakland.edu?subject=Research%20collaboration">
            Research collaboration <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <section className="updates-section" id="updates">
        <div className="updates-heading">
          <div>
            <p className="section-kicker light">What&apos;s new</p>
            <h2>Research,<br />in motion.</h2>
          </div>
          <p>
            A concise record of the work currently moving from analysis to
            software, publication, and scientific conversation.
          </p>
        </div>
        <div className="updates-list">
          {latestUpdates.map((item, index) => (
            <article key={item.title}>
              <span className="update-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="update-date"><CalendarDays size={15} /> {item.date}</span>
              <div>
                <small>{item.label}</small>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                {"href" in item && item.href ? (
                  <a className="update-link" href={item.href} target="_blank" rel="noreferrer">
                    Read the OU feature <ArrowUpRight size={15} />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="research-section" id="research">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Research architecture</p>
            <h2>From variation<br />to deep time.</h2>
          </div>
          <p>
            Four connected lenses, one continuous investigation of how
            microbial genomes diversify, persist, and record evolutionary
            history.
          </p>
        </div>

        <div className="research-grid">
          {researchAreas.map((area) => (
            <article className="research-card" key={area.index}>
              <div className="research-card-top">
                <span>{area.index}</span>
                <Microscope size={20} strokeWidth={1.4} />
              </div>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
              <div className="research-detail">
                <span>{area.detail}</span>
                <ArrowUpRight size={16} />
              </div>
            </article>
          ))}
        </div>

        <div className="research-extensions" aria-label="Methods that extend the research program">
          <div className="extension-intro">
            <span>Methods bridge</span>
            <p>Two supporting layers turn evolutionary questions into testable, reproducible analyses.</p>
          </div>
          {researchExtensions.map((area) => (
            <article key={area.title}>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
              <span>{area.tools}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="evidence-section" id="publications">
        <div className="evidence-side">
          <p className="section-kicker light">Research record</p>
          <h2>Ideas that<br />leave a trace.</h2>
          <p>
            Peer-reviewed work, public scientific communication, and
            conference presentations connect the software to the biological
            questions it was built to examine.
          </p>
          <a
            href="https://scholar.google.com/citations?user=nQycrykAAAAJ&hl=en"
            target="_blank"
            rel="noreferrer"
          >
            Complete record on Google Scholar <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="evidence-main">
          <div className="publication-list">
            {publications.map((publication) => (
              <a href={publication.href} target="_blank" rel="noreferrer" key={publication.title}>
                <div className="publication-meta">
                  <span>{publication.year}</span>
                  <span>{publication.type}</span>
                </div>
                <h3>{publication.title}</h3>
                <p>{publication.authors}</p>
                <strong>{publication.venue}</strong>
                <ArrowUpRight className="publication-arrow" size={21} />
              </a>
            ))}
          </div>
          <div className="recognition-grid">
            <article>
              <span>Research award</span>
              <h3>Provost Graduate Student Research Award</h3>
              <p>$1,500 · Oakland University · Winter 2026</p>
            </article>
            <article>
              <span>Conference</span>
              <h3>AbGradCon 2026 oral presentation</h3>
              <p>Population-scale pangenome phylogenomics · Tucson, Arizona</p>
            </article>
            <article>
              <span>Travel recognition</span>
              <h3>Sigma Xi Travel Award</h3>
              <p>Support for presenting at AbSciCon 2026</p>
            </article>
            <article>
              <span>Astrobiology</span>
              <h3>AbSciCon 2026 poster presentation</h3>
              <p>Reconstructing the microbial Tree of Life</p>
            </article>
            <article>
              <span>Collaborative oral</span>
              <h3>Prokaryotes Take Longer to Speciate than Eukaryotes</h3>
              <p>AbSciCon 2026 · Abramowitz, Bilal, Battistuzzi & Hedges</p>
              <a
                className="recognition-link"
                href="https://scholar.google.com/citations?view_op=view_citation&hl=en&user=nQycrykAAAAJ&citation_for_view=nQycrykAAAAJ:UeHWp8X0CEIC"
                target="_blank"
                rel="noreferrer"
              >
                View citation <ArrowUpRight size={14} />
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="journey-section" id="journey">
        <div className="journey-heading">
          <div>
            <p className="section-kicker">Experience, education & leadership</p>
            <h2>The path that<br />built the work.</h2>
          </div>
          <p>
            Education, research, teaching, and service are not separate lists.
            Together they show how my scientific questions, technical skills,
            and responsibilities have developed over time.
          </p>
        </div>
        <div className="timeline-list">
          {timeline.map((item, index) => (
            <article key={item.role + item.place}>
              <span className="timeline-index">{String(index + 1).padStart(2, "0")}</span>
              <span className="timeline-period">{item.period}</span>
              <div>
                <h3>{item.role}</h3>
                <strong>{item.place}</strong>
              </div>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="education-bridge">
          <span>Education</span>
          <p>The academic foundation continues the same trajectory, from biotechnology training to doctoral research and data science.</p>
        </div>
        <div className="education-row">
          <article>
            <span>In progress</span>
            <h3>PhD · Biological & Biomedical Sciences</h3>
            <p>Oakland University · Michigan, USA</p>
          </article>
          <article>
            <span>In progress</span>
            <h3>Graduate Certificate · Data Science</h3>
            <p>Oakland University · Michigan, USA</p>
          </article>
          <article>
            <span>2021 to 2023</span>
            <h3>MPhil · Biotechnology</h3>
            <p>University of Sargodha · Pakistan</p>
          </article>
          <article>
            <span>2017 to 2021</span>
            <h3>BS · Biotechnology</h3>
            <p>University of Sargodha · Pakistan</p>
          </article>
        </div>
      </section>

      <section className="work-preview" id="work">
        <div className="work-preview-copy">
          <p className="section-kicker light">Selected software</p>
          <h2>Research ideas,<br />made inspectable.</h2>
          <p>
            An open ecosystem for genome curation, species-boundary evidence,
            pangenome analysis, phylogenomics, and gene-content ordination.
          </p>
          <a href="https://github.com/mbilal-OU" target="_blank" rel="noreferrer">
            View all work on GitHub <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="featured-projects">
          <a href="https://github.com/mbilal-OU/PanPhyloFlow" target="_blank" rel="noreferrer">
            <span className="project-number">01</span>
            <div>
              <h3>PanPhyloFlow</h3>
              <p>Reproducible pangenome-to-phylogeny workflow with Roary as the default engine.</p>
            </div>
            <ArrowUpRight />
          </a>
          <a href="https://github.com/mbilal-OU/SpeciesResolve" target="_blank" rel="noreferrer">
            <span className="project-number">02</span>
            <div>
              <h3>SpeciesResolve</h3>
              <p>Evidence-aware microbial species delineation across ANI, quality, taxonomy, and phylogeny.</p>
            </div>
            <ArrowUpRight />
          </a>
        </div>
      </section>

      <section className="project-ecosystem" id="projects">
        <div className="ecosystem-intro">
          <div>
            <p className="section-kicker">Open research ecosystem</p>
            <h2>One chain of evidence.<br />An evolving toolkit.</h2>
          </div>
          <p>
            This collection grows with the research. Each project addresses a
            specific analytical need, while remaining compatible with a larger,
            transparent path from genome curation to evolutionary interpretation.
          </p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <a
              className={`project-tile ${project.tone}`}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              key={project.name}
            >
              <div className="project-tile-head">
                <span>{project.number}</span>
                <ArrowUpRight size={19} />
              </div>
              <div>
                <h3>{project.name}</h3>
                <strong>{project.statement}</strong>
                <p>{project.description}</p>
              </div>
              <div className="project-tags">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </a>
          ))}
        </div>
      </section>


      <section className="toolkit-section">
        <div className="toolkit-copy">
          <p className="section-kicker">Working toolkit</p>
          <h2>Built for scale.<br />Grounded in biology.</h2>
          <p>
            I work across Linux and high-performance computing environments,
            translating biological questions into reproducible analyses that
            remain inspectable from raw genomes to final figures.
          </p>
        </div>
        <div className="toolkit-groups">
          <div><span>Pangenomics</span><p>Roary · Panaroo · PIRATE · PPanGGOLiN</p></div>
          <div><span>Phylogenomics</span><p>IQ-TREE · MAFFT · MUSCLE · iTOL · ggtree</p></div>
          <div><span>Molecular clocks</span><p>MCMCTree · PAML · RelTime · calibration design</p></div>
          <div><span>Genome comparison</span><p>FastANI · GTDB-Tk · dRep · CheckM2</p></div>
          <div><span>Programming</span><p>Python · R · Bash · Linux · Git</p></div>
          <div><span>Workflows & HPC</span><p>Nextflow · Snakemake · Conda · Slurm · GitHub Actions</p></div>
        </div>
      </section>

      <section className="deep-time-section" id="deep-time" aria-labelledby="deep-time-title">
        <div className="deep-time-copy">
          <p className="section-kicker light">Evolutionary time</p>
          <h2 id="deep-time-title">When did two<br />lineages diverge?</h2>
          <p>
            TimeTree provides published divergence-time estimates for pairs of
            species or higher taxa. It is a useful starting point for exploring
            evolutionary timescales and tracing estimates back to their sources.
          </p>
          <a href="https://timetree.org/" target="_blank" rel="noreferrer">
            Explore TimeTree <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="time-tree-workspace">
          <div className="time-tree-head">
            <div>
              <span>Divergence time lookup</span>
              <strong>TimeTree Explorer</strong>
            </div>
            <span>Kumar et al. · TimeTree</span>
          </div>
          <form className="time-tree-search" onSubmit={openTimeTree}>
            <label>
              <span>First lineage</span>
              <input value={firstTaxon} onChange={(event) => setFirstTaxon(event.target.value)} placeholder="Homo sapiens" />
            </label>
            <span className="time-tree-versus">vs</span>
            <label>
              <span>Second lineage</span>
              <input value={secondTaxon} onChange={(event) => setSecondTaxon(event.target.value)} placeholder="Escherichia coli" />
            </label>
            <button type="submit">Search TimeTree <ArrowUpRight size={16} /></button>
          </form>
          <div className="time-tree-examples">
            <span>Try a comparison</span>
            <div>
              {timeTreeQueries.map((query) => (
                <button
                  type="button"
                  key={query.label}
                  onClick={() => {
                    setFirstTaxon(query.first);
                    setSecondTaxon(query.second);
                  }}
                >
                  {query.label}
                </button>
              ))}
            </div>
          </div>
          <div className="time-tree-guide" aria-label="How the TimeTree search works">
            <div><span>01</span><strong>Enter two lineages</strong><p>Use scientific names or select an example comparison.</p></div>
            <div><span>02</span><strong>Open the official result</strong><p>The search launches directly on the TimeTree website.</p></div>
            <div><span>03</span><strong>Trace the evidence</strong><p>Review published divergence estimates and their sources.</p></div>
          </div>
        </div>
      </section>

      <section className="resources-section" id="resources">
        <div className="resources-heading">
          <div>
            <p className="section-kicker">Curated resources</p>
            <h2>A working shelf<br />for evolutionary genomics.</h2>
          </div>
          <p>
            Papers, databases, and learning materials I return to when moving
            from biological questions to reproducible analysis.
          </p>
        </div>
        <div className="resource-grid">
          {resourceGroups.map((group) => (
            <article className="resource-group" key={group.title}>
              <h3>{group.title}</h3>
              <div>
                {group.items.map((item) => (
                  <a href={item.href} target="_blank" rel="noreferrer" key={item.name}>
                    <span className="resource-tag">{item.tag}</span>
                    <div><strong>{item.name}</strong><p>{item.detail}</p></div>
                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="github-section">
        <div className="github-heading">
          <div>
            <p className="section-kicker light">Open work</p>
            <h2>Research in public.</h2>
          </div>
          <div className="github-stat">
            <strong>{repoCount ?? "Live"}</strong>
            <span>public repositories</span>
          </div>
        </div>
        <a
          className="contribution-card"
          href="https://github.com/mbilal-OU"
          target="_blank"
          rel="noreferrer"
        >
          <div>
            <span>Live contribution record</span>
            <ArrowUpRight size={18} />
          </div>
          <img
            src="https://ghchart.rshah.org/75ba4f/mbilal-OU"
            alt="Muhammad Bilal GitHub contribution calendar"
            loading="lazy"
          />
        </a>
      </section>

      <section className="contact-section" id="contact">
        <p className="section-kicker light">Open to collaboration</p>
        <h2>
          Let&apos;s ask better questions
          <span>about genomes, evolution, and time.</span>
        </h2>
        <p>
          I welcome conversations with researchers, collaborators, scientific
          software teams, and recruiters working across computational biology,
          microbial genomics, astrobiology, and reproducible research.
        </p>
        <div className="contact-actions">
          <a href="mailto:mbilal@oakland.edu">
            mbilal@oakland.edu <ArrowUpRight size={19} />
          </a>
          <a href="https://www.linkedin.com/in/itsmbilal88/" target="_blank" rel="noreferrer">
            Connect on LinkedIn <ArrowUpRight size={19} />
          </a>
        </div>
        <blockquote className="closing-quote">
          <p>&ldquo;Nothing in biology makes sense except in the light of evolution.&rdquo;</p>
          <cite>Theodosius Dobzhansky, 1973</cite>
        </blockquote>
      </section>

      <section className="first-footer">
        <div className="footer-statement">
          <p>Muhammad Bilal | Evolutionary Genomics</p>
        </div>
        <div>
          <a className="social-mark" href="https://github.com/mbilal-OU" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
          <a className="social-mark" href="https://www.linkedin.com/in/itsmbilal88/" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
          <a href="mailto:mbilal@oakland.edu" aria-label="Email"><Mail size={18} /></a>
          <span><MapPin size={15} /> Rochester, Michigan</span>
        </div>
      </section>
    </main>
  );
}
