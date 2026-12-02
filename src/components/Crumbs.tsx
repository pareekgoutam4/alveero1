import Link from "next/link";

export default function Crumbs({ items }: { items: [string, string | null][] }) {
  return (
    <nav className="crumbs wrap" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {items.map(([name, href]) => (
        <span key={name} style={{ display: "contents" }}>
          {" "}<span aria-hidden="true">/</span>{" "}
          {href ? <Link href={href}>{name}</Link> : <span aria-current="page">{name}</span>}
        </span>
      ))}
    </nav>
  );
}
