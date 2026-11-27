import Link from "next/link";
import { Fragment } from "react";
import type { Block } from "@/data/blog";
import { Icon } from "./Icon";

/** Renders **bold** and [links](/path) inside a string. Internal links use <Link>, external open in a new tab. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((p, i) => {
        const bold = p.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i}>{bold[1]}</strong>;
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          return href.startsWith("/") ? (
            <Link key={i} href={href}>
              {label}
            </Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          );
        }
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-blog">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "p":
            return (
              <p key={i}>
                <Inline text={b.text} />
              </p>
            );
          case "h2":
            return <h2 key={i}>{b.text}</h2>;
          case "h3":
            return <h3 key={i}>{b.text}</h3>;
          case "ul":
          case "ol": {
            const Tag = b.type;
            return (
              <Tag key={i}>
                {b.items.map((it) => (
                  <li key={it}>
                    <Inline text={it} />
                  </li>
                ))}
              </Tag>
            );
          }
          case "table":
            return (
              <div key={i} className="my-8 overflow-x-auto rounded-[16px] border border-line">
                <table className="w-full min-w-[520px] text-left text-[0.95rem]">
                  <thead className="bg-ivory">
                    <tr>
                      {b.head.map((h) => (
                        <th key={h} className="px-4 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, ri) => (
                      <tr key={ri} className="border-t border-line">
                        {r.map((c, ci) => (
                          <td key={ci} className={`px-4 py-3 ${ci === 0 ? "font-medium text-ink" : "text-muted"}`}>
                            {c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "tip":
            return (
              <aside key={i} className="my-8 flex gap-4 rounded-[16px] border-l-2 border-gold bg-ivory p-6">
                <Icon name="sparkle" className="mt-0.5 h-6 w-6 shrink-0 text-gold" />
                <p className="!my-0">
                  <strong>Pro tip: </strong>
                  <Inline text={b.text} />
                </p>
              </aside>
            );
        }
      })}
    </div>
  );
}
