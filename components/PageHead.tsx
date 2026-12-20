import { BrandMark } from "@/components/BrandMark";

export function PageHead({ kicker, title, lede }: { kicker: string; title: string; lede?: string }) {
  return (
    <header className="index-hero">
      <div>
        <BrandMark />
        <p className="kicker">{kicker}</p>
        <h1 className="display">{title}</h1>
      </div>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}
