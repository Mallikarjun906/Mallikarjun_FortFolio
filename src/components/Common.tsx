import { useEffect, useRef, type ReactNode } from "react";
import { Orbit, X, ArrowUpRight, Menu } from "lucide-react";
export function Logo() {
  return (
    <a className="brand" href="/" aria-label="Mallikarjun's Universe home">
      <span className="brandMark">
        <Orbit size={28} />
      </span>
      <span>
        Mallikarjun’s <b>Universe</b>
      </span>
    </a>
  );
}
export function Header({
  atlas,
  settings,
  portfolio = false,
}: {
  atlas?: () => void;
  settings?: () => void;
  portfolio?: boolean;
}) {
  return (
    <header>
      <div className="navwrap">
        <Logo />
        <nav aria-label="Main navigation">
          <a className={!portfolio ? "current" : ""} href="/">
            Explorer
          </a>
          {atlas ? (
            <button onClick={atlas}>World atlas</button>
          ) : (
            <a href="/#worlds">World atlas</a>
          )}
          <a
            className={"quick " + (portfolio ? "current" : "")}
            href="/portfolio"
          >
            Quick portfolio <ArrowUpRight size={15} />
          </a>
        </nav>
        {settings && (
          <button
            className="icon mobileMenu"
            aria-label="Open explorer menu"
            onClick={settings}
          >
            <Menu />
          </button>
        )}
      </div>
    </header>
  );
}
export function Dialog({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null!);
  useEffect(() => {
    const d = ref.current,
      focus = document.activeElement as HTMLElement;
    d.showModal();
    return () => {
      d.close();
      focus?.focus();
    };
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      aria-label={title}
    >
      <div className="dialogInner">
        <div className="dialogTitle">
          <h2>{title}</h2>
          <button className="icon" onClick={close} aria-label="Close dialog">
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
export function downloadText(filename: string, text: string) {
  const url = URL.createObjectURL(
    new Blob([text], { type: "text/plain;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
}
