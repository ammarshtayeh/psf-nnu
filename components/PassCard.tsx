"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { Qr } from "@/components/Qr";

export function PassCard({
  kicker,
  title,
  lines,
  status,
  path,
  children,
}: {
  kicker: string;
  title: string;
  lines: string[];
  status: string;
  path: string;
  children?: ReactNode;
}) {
  const [value, setValue] = useState(path);
  useEffect(() => {
    setValue(`${window.location.origin}${path}`);
  }, [path]);

  return (
    <article className="pass">
      <Logo />
      <div>
        <span className="chip">{status}</span>
        <p className="kicker">{kicker}</p>
        <h2>{title}</h2>
        {lines.map((line) => <p className="muted" key={line}>{line}</p>)}
        {children}
      </div>
      <Qr value={value} />
    </article>
  );
}
