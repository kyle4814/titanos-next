// Tiny markdown parser for report text. Pure: returns a block tree, never HTML, so the view renders it as React elements (nothing is injected).
export type Inline = { t: "text"; v: string } | { t: "code"; v: string } | { t: "strong"; v: string } | { t: "em"; v: string } | { t: "link"; v: string; href: string };
export type Block =
  | { t: "h"; level: 1 | 2 | 3 | 4; inl: Inline[] }
  | { t: "p"; inl: Inline[] }
  | { t: "ul"; items: Inline[][] }
  | { t: "ol"; items: Inline[][] }
  | { t: "code"; v: string }
  | { t: "quote"; inl: Inline[] }
  | { t: "hr" };

const SAFE = /^(https?:\/\/|mailto:)/i;

export function parseInline(s: string): Inline[] {
  const out: Inline[] = [];
  const re = /`([^`]+)`|\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0, m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push({ t: "text", v: s.slice(last, m.index) });
    if (m[1] !== undefined) out.push({ t: "code", v: m[1] });
    else if (m[2] !== undefined) out.push({ t: "strong", v: m[2] });
    else if (m[3] !== undefined) out.push({ t: "em", v: m[3] });
    else if (SAFE.test(m[5])) out.push({ t: "link", v: m[4], href: m[5] });
    else out.push({ t: "text", v: m[4] });
    last = re.lastIndex;
  }
  if (last < s.length) out.push({ t: "text", v: s.slice(last) });
  return out;
}

export function parseMarkdown(src: string): Block[] {
  const lines = src.replace(/\r\n?/g, "\n").split("\n");
  const blocks: Block[] = [];
  let i = 0;
  const special = (l: string) => /^(#{1,4}\s|```|>\s?|[-*]\s|\d+[.)]\s|(-{3,}|\*{3,})\s*$)/.test(l);
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith("```")) {
      const buf: string[] = []; i++;
      while (i < lines.length && !lines[i].startsWith("```")) buf.push(lines[i++]);
      i++; blocks.push({ t: "code", v: buf.join("\n") }); continue;
    }
    const h = /^(#{1,4})\s+(.*)$/.exec(l);
    if (h) { blocks.push({ t: "h", level: h[1].length as 1 | 2 | 3 | 4, inl: parseInline(h[2].trim()) }); i++; continue; }
    if (/^(-{3,}|\*{3,})\s*$/.test(l)) { blocks.push({ t: "hr" }); i++; continue; }
    if (/^>\s?/.test(l)) { const buf: string[] = []; while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, "")); blocks.push({ t: "quote", inl: parseInline(buf.join(" ")) }); continue; }
    if (/^[-*]\s/.test(l)) { const items: Inline[][] = []; while (i < lines.length && /^[-*]\s/.test(lines[i])) items.push(parseInline(lines[i++].replace(/^[-*]\s+/, ""))); blocks.push({ t: "ul", items }); continue; }
    if (/^\d+[.)]\s/.test(l)) { const items: Inline[][] = []; while (i < lines.length && /^\d+[.)]\s/.test(lines[i])) items.push(parseInline(lines[i++].replace(/^\d+[.)]\s+/, ""))); blocks.push({ t: "ol", items }); continue; }
    const buf: string[] = [];
    while (i < lines.length && lines[i].trim() && (buf.length === 0 || !special(lines[i]))) buf.push(lines[i++].trim());
    blocks.push({ t: "p", inl: parseInline(buf.join(" ")) });
  }
  return blocks;
}

export const reportFileName = (domain: string, at: number | null, now: number): string => {
  const d = new Date(at ?? now).toISOString().slice(0, 10);
  return `titanos-report-${domain.toLowerCase().replace(/[^a-z0-9.-]+/g, "-")}-${d}.md`;
};
