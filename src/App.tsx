import { useEffect, useRef } from "react";
import { useHashRoute } from "./hooks/useHashRoute";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects, { ProjectDetail, readFilter } from "./pages/Projects";
import { BlogIndex, BlogPost } from "./pages/Blog";
import Contact from "./pages/Contact";
import { POSTS, PROJECTS } from "./data/content";
import { gsap, prefersReducedMotion, ScrollTrigger } from "./utils/gsap";

export default function App() {
  const [path, search = ""] = useHashRoute().split("?");
  const filter = readFilter(search);
  const main = useRef<HTMLElement>(null);
  const previous = useRef(path);
  const [, section, slug] = path.split("/");
  const project = PROJECTS.find((p) => p.slug === slug);
  const post = POSTS.find((p) => p.slug === slug);
  const sectionTitle = {
    projects: "Work",
    about: "About",
    blog: "Journal",
    contact: "Contact",
  }[section];
  useEffect(() => {
    document.title =
      (section === "projects" && project
        ? project.title
        : section === "blog" && post
          ? post.title
          : sectionTitle || "The Learning Journey") + " — Ruby Nguyen";
    if (previous.current !== path) {
      window.scrollTo({ top: 0, behavior: "instant" });
      main.current?.focus({ preventScroll: true });
      previous.current = path;
    }
  }, [path, section, sectionTitle, project, post]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    if (!main.current || prefersReducedMotion()) {
      return () => cancelAnimationFrame(raf);
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        main.current,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.35,
          ease: "power2.out",
          clearProps: "transform",
        },
      );
    }, main);

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [path]);
  let page;
  if (!section) page = <Home />;
  else if (section === "projects" && !slug) page = <Projects filter={filter} />;
  else if (section === "projects" && project)
    page = <ProjectDetail project={project} filter={filter} />;
  else if (section === "about") page = <About />;
  else if (section === "blog" && !slug) page = <BlogIndex />;
  else if (section === "blog" && post) page = <BlogPost post={post} />;
  else if (section === "contact") page = <Contact />;
  else
    page = (
      <section className="frame inner-page">
        <h1>Page not found</h1>
        <a className="text-link" href="#/">
          Back to home
        </a>
      </section>
    );
  return (
    <>
      <a
        href="#main"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          main.current?.focus();
        }}
      >
        Skip to content
      </a>
      <Nav key={path} path={path} />
      <main id="main" ref={main} tabIndex={-1}>
        {page}
      </main>
      <Footer />
    </>
  );
}
