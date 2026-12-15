import { Component, lazy, Suspense, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/site.css";
const Page =
  location.pathname.replace(/\/$/, "") === "/portfolio"
    ? lazy(() => import("./pages/Portfolio"))
    : lazy(() => import("./pages/Explorer"));
class Boundary extends Component<{ children: ReactNode }, { error: boolean }> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? (
      <main className="resume">
        <h1>Explorer unavailable</h1>
        <a href="/portfolio">Open quick portfolio ↗</a>
      </main>
    ) : (
      this.props.children
    );
  }
}
createRoot(document.getElementById("root")!).render(
  <Boundary>
    <Suspense
      fallback={<div className="loadingOrb" aria-label="Loading portfolio" />}
    >
      <Page />
    </Suspense>
  </Boundary>,
);
