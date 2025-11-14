function App() {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.name}>Latifah Ogunbodede</h1>
        <p style={styles.title}>Software Engineer | Web Developer </p>
      </header>
      <section style={styles.section}>
        <h2 style={styles.heading}>About Me</h2>
        <p style={styles.text}>
          I'm a passionate developer who enjoys building clean, responsive,
          and user-friendly web applications.
          I love learning and turning ideas into functional products.
        </p>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>Projects</h2>
        <div style={styles.project}>
          <h3>Simple React App</h3>
          <p>A beginner-friendly project built with React and Vite.</p>
          <a href="#" style={styles.link}>View on GitHub</a>
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.heading}>Contact</h2>
        <p style={styles.text}>ennyweluv@gmail.com</p>
        <p style={styles.text}>08132905383</p>
        <p style={styles.text}><a href="https://github.com/latifah-eniayo" 
        style={styles.link}>GitHub</a> |
        <a href="https://linkedin.com/in/yourlinkedin" 
        style= {styles.link}>LinkedIn</a>
        </p>
      </section>

      <footer style={styles.footer}>
        <p>&copy; {new
          Date().getFullYear()}Latifah Ogunbodede. All rights reserved.</p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    color: "#333",
    backgroundColor: "#fafafa",
    padding: "20px",
    maxWidth: "700px",
    margin: "0 auto"
  },
  header: {
    marginBottom: "30px"
  },
  name: {
    fontSize: "2em",
    margin: "0"
  },
  title:{
    color: "#555"
  },
  section:{
    marginBottom: "40px"
  },
  heading:{
    fontSize: "1.5em",
    color: "#007acc"
  },
  text: {
    fontSize: "1em",
    lineHeight: "1.6"
  },
  project:{
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
    margin: "10px"
  },
  link: {
    color: "#007acc",
    textDecoration: "none",
    marginLeft: "5px",
    marginRight: "5px",
  },
  footer: {
    borderTop: "1px solid #080202ff",
    paddingTop: "10px",
    color: "#777",
    fontSize: "0.9em"
  }
};

export default App
