import Link from 'next/link';

export default function HomePage() {
  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.heroText}>
            <h1 style={styles.name}>James Campbell</h1>
            <h2 style={styles.title}>Full Stack Software Engineer | React & Node.js</h2>
            <p style={styles.tagline}>
              Solving puzzles and building solid, beautiful end-to-end software
            </p>
            <div style={styles.ctaButtons}>
              <Link href="/projects" style={styles.primaryButton}>
                View Projects
              </Link>
              <Link href="/contact" style={styles.secondaryButton}>
                Contact Me
              </Link>
            </div>
          </div>
          <div>
            <img style={styles.photoPlaceholder} src="/ProfilePic_small.png" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>About Me</h2>
        <p style={styles.aboutText}>
          I am a full stack Software Engineer with expertise in building modern web applications. 
          I like finding the most effective solution to a problem, writing and modifying my own code, and making aesthetically pleasing user experiences.
          I specialize in React, Next.js, and Node.js ecosystems, with a strong foundation in both frontend and backend development.
          I am a life long learner always willing to pick up a new technology or language.
        </p>
      </section>

      {/* Technical Skills */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Technical Stack</h2>
        <div style={styles.skillsGrid}>
          <div style={styles.skillCategory}>
            <h3 style={styles.skillTitle}>Languages</h3>
            <ul style={styles.skillList}>
              <li>C++</li>
              <li>Java</li>
              <li>Python</li>
              <li>JavaScript</li>
              <li>TypeScript</li>
              <li>SQL</li>
              <li>Cypher</li>
              <li>Bash (Linux)</li>
            </ul>
          </div>
          <div style={styles.skillCategory}>
            <h3 style={styles.skillTitle}>Frontend</h3>
            <ul style={styles.skillList}>
              <li>React</li>
              <li>Next.js</li>
              <li>Vite</li>
              <li>React Router</li>
              <li>Axios</li>
              <li>HTML</li>
              <li>CSS</li>
              <li>Tailwind CSS</li>
              <li>GSAP</li>
              <li>Bootstrap</li>
              <li>jQuery</li>
              <li>Android (XML)</li>
            </ul>
          </div>
          <div style={styles.skillCategory}>
            <h3 style={styles.skillTitle}>Backend</h3>
            <ul style={styles.skillList}>
              <li>Node.js</li>
              <li>Django</li>
              <li>Express</li>
              <li>Supabase</li>
              <li>Spring Boot</li>
              <li>Spring Security</li>
            </ul>
          </div>
          <div style={styles.skillCategory}>
            <h3 style={styles.skillTitle}>Databases & Tools</h3>
            <ul style={styles.skillList}>
              <li>MySQL</li>
              <li>PostgreSQL</li>
              <li>SQLite</li>
              <li>Neo4j</li>
              <li>Quick (Automation)</li>
              <li>Git</li>
              <li>GitHub</li>
              <li>Docker</li>
              <li>Maven</li>
              <li>Vercel</li>
              <li>Render</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
    backgroundColor: '#161822',
  },
  hero: {
    textAlign: 'left',
    marginBottom: '60px',
    padding: '60px 20px',
    backgroundColor: '#272B3B',
    borderRadius: '8px',
  },
  heroContent: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '30px',
  },
  photoPlaceholder: {
    width: '250px',
    height: '250px',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '3px solid #1FFF93',
  },
  photoText: {
    color: '#E0E2EB',
    fontSize: '14px',
  },
  heroText: {
    maxWidth: '600px',
  },
  name: {
    fontSize: '48px',
    margin: '0 0 10px 0',
    color: '#1FFF93',
  },
  title: {
    fontSize: '24px',
    margin: '0 0 15px 0',
    color: '#DCE9EF',
    fontWeight: '400',
  },
  tagline: {
    fontSize: '18px',
    color: '#E0E2EB',
    marginBottom: '30px',
    lineHeight: '1.6',
  },
  ctaButtons: {
    display: 'flex',
    gap: '15px',
    justifyContent: 'center',
  },
  primaryButton: {
    backgroundColor: '#457A00',
    color: 'white',
    padding: '12px 24px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    color: '#1FFF93',
    padding: '12px 24px',
    borderRadius: '6px',
    textDecoration: 'none',
    fontWeight: '600',
    border: '2px solid #457A00',
  },
  section: {
    marginBottom: '60px',
    padding: '40px 20px',
  },
  sectionTitle: {
    fontSize: '32px',
    marginBottom: '20px',
    color: '#DCE9EF',
    borderBottom: '2px solid #1FFF93',
    paddingBottom: '10px',
  },
  aboutText: {
    fontSize: '18px',
    lineHeight: '1.8',
    color: '#E0E2EB',
    maxWidth: '800px',
  },
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
    marginTop: '30px',
  },
  skillCategory: {
    backgroundColor: '#272B3B',
    padding: '25px',
    borderRadius: '8px',
  },
  skillTitle: {
    fontSize: '20px',
    marginBottom: '15px',
    color: '#DCE9EF',
  },
  skillList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    color: '#E0E2EB',
  },
};