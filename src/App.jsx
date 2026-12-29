
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css";

function FoodLink({ className, image, alt, label, path, curve }) {
  const curveId = `${className}-curve`;

  return (
    <Link to={path} className={`food-item ${className}`}>
      <img src={image} alt={alt} className="food-image" />

      <svg
        className="curve-label"
        viewBox="0 0 400 400"
        aria-hidden="true"
      >
        <defs>
          <path id={curveId} d={curve} />
        </defs>

        <text>
          <textPath
            href={`#${curveId}`}
            startOffset="50%"
            textAnchor="middle"
          >
            {label}
          </textPath>
        </text>
      </svg>
    </Link>
  );
}

function Home() {
  return (
    <main className="home">
      <header className="site-header">
        <Link to="/" className="logo">
          harshada
        </Link>
      </header>

      <section className="landing">

        <div className="intro">
  <p>
            raita hoon, phail rahi hoon.
            <br />
            a creative mess, served fresh!
          </p>
</div>

        <FoodLink
          className="onion"
          image="/images/o.png"
          alt="Projects"
          label="projects"
          path="/projects"
          curve="M 100 350 C 15 290, 15 150, 115 55"
        />

        <FoodLink
          className="tomato"
          image="/images/tamatar.png"
          alt="About"
          label="about"
          path="/about"
          curve="M 55 145 C 90 25, 300 25, 345 145"
        />

        <FoodLink
          className="pomegranate"
          image="/images/p.png"
          alt="Socials"
          label="socials"
          path="/socials"
          curve="M 285 45 C 390 115, 390 285, 285 355"
        />

      </section>
    </main>
  );
}

function Page({ title }) {
  return (
    <main className="inner-page">
      <Link to="/" className="logo">
        harshada
      </Link>

      <Link to="/" className="back-link">
        ← back home
      </Link>

      <h1>{title}</h1>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Page title="Projects" />} />
        <Route path="/about" element={<Page title="About" />} />
        <Route path="/socials" element={<Page title="Socials" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
