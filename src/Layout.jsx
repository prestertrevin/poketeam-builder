import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const GENS = [1,2,3,4,5,6,7,8,9];

export default function Layout({ children }) {
  const navRef = useRef(null);

  useEffect(() => {
    const sentinel = document.createElement("div");
    navRef.current.before(sentinel);

    const observer = new IntersectionObserver(
      ([entry]) => {
        navRef.current.classList.toggle("stuck", !entry.isIntersecting);
      },
      { threshold: 1 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-wrapper">
      <div className="title-box">
        <h1>Pokemon Team Builder</h1>
      </div>

      <nav className="navbar" ref={navRef}>
        <Link to="/" className="nav-link">Home</Link>
        {GENS.map(n => (
          <Link key={n} to={`/gen/${n}`} className="nav-link">
            Gen {n}
          </Link>
        ))}
      </nav>

      {children}
    </div>
  );
}