export default function ProjectsPage() {
  const projects = [
    {
      title: 'Six Degrees App',
      description: 'Full Stack Personal Project - The Six Degrees application is a web-based tool that discovers the "degrees of separation" between two actors using the concept of "Six Degrees of Kevin Bacon.',
      languages: ['TypeScript', 'JavaScript', 'CSS', 'Cypher'],
      techStack: [
        { part: 'Frontend', technologies: 'React 19 (via Next.js 16.3.0), Next.js App Router with Turbopack, Tailwind CSS v4, GSAP 3.15.0 (animations), TypeScript, next/font/google (Michroma font), Heroicons, use-debounce (debounced search)' },
        { part: 'Backend', technologies: 'Next.js Server Components, Neo4j JavaScript Driver for graph database access, Cypher query language, TypeScript type safety, serialized data passing between server/client components' },
        { part: 'Database', technologies: 'Neo4j graph database (local development), stores Actor and Movie nodes with ACTED_IN relationships' },
        { part: 'API docs', technologies: 'Not Applicable (uses Next.js server components instead of REST API)' },
        { part: 'Build and deploy', technologies: 'pnpm (package manager), Next.js 16.3.0 with Turbopack, Git, runs locally with `pnpm dev`, can be built with `pnpm build` for production' },
      ],
      githubLink: 'https://github.com/jscampbell43/six-degrees-app',
      liveLink: 'https://six-degrees-app.vercel.app/',
    },
    {
      title: 'Wishlist App',
      description: 'Full Stack Personal Project - The Wishlist application is a web app for keeping personal wishlists. Users can create accounts, create individual wishlists, and add items with editable names, descriptions, images, and links',
      languages: ['Java', 'JavaScript', 'CSS', 'SQL'],
      techStack: [
        { part: 'Frontend', technologies: 'React 19, Vite (build tool), React Router, Axios (HTTP requests), Tailwind CSS, React Context for shared login state' },
        { part: 'Backend', technologies: 'Spring Boot 3.2 (Java REST API on embedded Tomcat), JPA/Hibernate for database access, checked request data and central error handling, Spring Security\'s BCrypt for password hashing' },
        { part: 'Database', technologies: 'SQLite locally; PostgreSQL in production, hosted on Neon' },
        { part: 'API docs', technologies: 'SpringDoc OpenAPI (Swagger UI)' },
        { part: 'Build and deploy', technologies: 'Maven, Docker, GitHub (pushes to `main` redeploy automatically), Vercel for the frontend, Render for the backend' },
      ],
      githubLink: 'https://github.com/jscampbell43/wishlist-app',
      liveLink: 'https://wishlist-app-xi-tan.vercel.app/',
    },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Featured Projects</h1>
      
      <div style={styles.projectsGrid}>
        {projects.map((project, index) => (
          <div key={index} style={styles.projectCard}>
            <div style={styles.projectImage}>
              <span style={styles.imagePlaceholder}>Project Image</span>
            </div>
            <div style={styles.projectContent}>
              <h2 style={styles.projectTitle}>{project.title}</h2>
              <p style={styles.projectDescription}>{project.description}</p>
              <h3 style={styles.stackTitle}>Technical Stack</h3>
              <table style={styles.techTable}>
                <thead>
                  <tr>
                    <th style={styles.techTableHeader}>Part</th>
                    <th style={styles.techTableHeader}>Technologies</th>
                  </tr>
                </thead>
                <tbody>
                  {project.techStack.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      <td style={styles.techTablePart}>{row.part}</td>
                      <td style={styles.techTableTech}>{row.technologies}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <h3 style={styles.stackTitle}>Languages</h3>
              <div style={styles.languages}>
                {project.languages.map((tech, techIndex) => (
                  <span key={techIndex} style={styles.techTag}>
                    {tech}
                  </span>
                ))}
              </div>
              <div style={styles.projectLinks}>
                <a href={project.githubLink} style={styles.linkButton} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <a href={project.liveLink} style={styles.linkButton} target="_blank" rel="noopener noreferrer">
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 20px',
  },
  title: {
    fontSize: '48px',
    marginBottom: '40px',
    color: '#333',
    borderBottom: '3px solid #0070f3',
    paddingBottom: '15px',
  },
  projectsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
    maxWidth: '900px',
    margin: '0 auto',
  },
  projectCard: {
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  projectImage: {
    width: '100%',
    height: '200px',
    backgroundColor: '#e0e0e0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholder: {
    color: '#666',
    fontSize: '16px',
  },
  projectContent: {
    padding: '25px',
  },
  projectTitle: {
    fontSize: '24px',
    marginBottom: '15px',
    color: '#333',
  },
  projectDescription: {
    fontSize: '16px',
    color: '#555',
    lineHeight: '1.6',
    marginBottom: '20px',
  },
  stackTitle: {
    fontSize: '18px',
    marginBottom: '10px',
    color: '#333',
  },
  techTable: {
    width: '100%',
    borderCollapse: 'collapse',
    marginBottom: '20px',
    fontSize: '14px',
  },
  techTableHeader: {
    textAlign: 'left',
    padding: '8px 12px',
    backgroundColor: '#0070f3',
    color: 'white',
    fontWeight: '600',
  },
  techTablePart: {
    padding: '8px 12px',
    fontWeight: '600',
    color: '#333',
    verticalAlign: 'top',
    width: '140px',
    borderBottom: '1px solid #e0e0e0',
  },
  techTableTech: {
    padding: '8px 12px',
    color: '#555',
    lineHeight: '1.5',
    verticalAlign: 'top',
    borderBottom: '1px solid #e0e0e0',
  },
  languages: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    marginBottom: '20px',
  },
  techTag: {
    backgroundColor: '#0070f3',
    color: 'white',
    padding: '6px 12px',
    borderRadius: '4px',
    fontSize: '14px',
  },
  projectLinks: {
    display: 'flex',
    gap: '15px',
  },
  linkButton: {
    backgroundColor: '#0070f3',
    color: 'white',
    padding: '10px 20px',
    borderRadius: '4px',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '600',
  },
};
