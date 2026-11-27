import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema, type Crumb } from "@/lib/seo";

/** Clickable breadcrumb trail + BreadcrumbList schema. Pass crumbs WITHOUT Home (added automatically). */
export function Breadcrumbs({ crumbs, light = true }: { crumbs: Crumb[]; light?: boolean }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <>
      <JsonLd data={breadcrumbSchema(all)} />
      <nav aria-label="Breadcrumb">
        <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8rem] tracking-wide ${light ? "text-white/75" : "text-muted"}`}>
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.href} className="flex items-center gap-2">
                <Link
                  href={c.href}
                  aria-current={last ? "page" : undefined}
                  className={last ? "text-gold" : "link-underline transition-colors hover:text-gold"}
                >
                  {c.label}
                </Link>
                {!last && <span aria-hidden="true">›</span>}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
