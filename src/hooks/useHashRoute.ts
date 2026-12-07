import { useEffect, useState } from "react";

/** Tiny hash router: "#/projects/playback-film-festival" -> "/projects/playback-film-festival" */
export function useHashRoute(): string {
  const [path, setPath] = useState<string>(() => normalize(window.location.hash));

  useEffect(() => {
    const onHash = () => setPath(normalize(window.location.hash));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return path;
}

function normalize(hash: string): string {
  const p = hash.replace(/^#/, "");
  if (!p || p === "/") return "/";
  return p.startsWith("/") ? p.replace(/\/+$/, "") : `/${p}`;
}

export function navigate(to: string, { replace = false }: { replace?: boolean } = {}) {
  const target = `#${to.startsWith("/") ? to : `/${to}`}`;
  if (replace) {
    history.replaceState(null, "", target);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    window.location.hash = target;
  }
}
