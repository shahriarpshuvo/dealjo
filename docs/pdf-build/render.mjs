import { createJiti } from "/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/node_modules/jiti/lib/jiti.mjs"
import { readFileSync, writeFileSync } from "node:fs"
const jiti = createJiti("/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/src/index.ts", { fsCache: false, moduleCache: false, jsx: { runtime: "automatic" }, alias: { "@": "/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/src", "../pdf/fonts.vite": "/Users/shahriarpshuvo/Codes/bion/dealjo/docs/pdf-build/fontstub.ts", "@react-pdf/renderer": "/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/node_modules/@react-pdf/renderer", "../pdf/rich": "/Users/shahriarpshuvo/Codes/bion/dealjo/docs/pdf-build/rich.tsx", "./chrome": "/Users/shahriarpshuvo/Codes/bion/dealjo/docs/pdf-build/chrome.tsx", "react": "/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/node_modules/react" } })
const { parseDocumentMarkdown } = await jiti.import("/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/src/agent/markdown.ts")
const { buildPdfPages } = await jiti.import("/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/src/components/documents-v2/pdfPages.tsx")
const { LetterheadPage } = await jiti.import("/Users/shahriarpshuvo/Codes/bion/dealjo/docs/pdf-build/LetterheadPage.tsx")
const { DarkCover } = await jiti.import("/Users/shahriarpshuvo/Codes/bion/dealjo/docs/pdf-build/DarkCover.tsx")
const rp = await jiti.import("@react-pdf/renderer")
rp.Font.registerHyphenationCallback((word) => [word])
const React = await jiti.import("react")
const h = React.createElement
const pages = parseDocumentMarkdown(readFileSync(process.argv[2], "utf8"), { appendSignature: false })
for (const page of pages) {
  const merged = []
  for (const block of page.blocks) {
    const last = merged[merged.length - 1]
    const headingsOnly = (b) => b && b.kind === "text" && (b.content.content ?? []).every((n) => n.type === "heading")
    if (block.kind === "text" && headingsOnly(last)) last.content = { ...last.content, content: [...(last.content.content ?? []), ...(block.content.content ?? [])] }
    else merged.push(block.kind === "text" ? { ...block, content: { ...block.content, content: [...(block.content.content ?? [])] } } : block)
  }
  page.blocks = merged
}
const built = buildPdfPages({ pages, title: "DealJo Business Audit", docType: "audit_report", clientName: "Meherul Mizu", docNumber: "AUD-2026-001" })
const children = built.map((p, i) => p.kind === "cover" ? h(DarkCover, { key: i, docType: p.data.docType, title: p.data.title, docNumber: p.data.docNumber }) : p.data.sections.map((section, j) => h(LetterheadPage, { key: `${i}-${j}`, ...p.data, sections: [section], companyDetails: "UpLayer, hello@uplayer.agency" })))
await rp.renderToBuffer(h(rp.Document, null, h(rp.Page, { size: "A4" }, h(rp.Text, null, "warm"))))
const buf = await rp.renderToBuffer(h(rp.Document, { title: "DealJo Business Audit", author: "UpLayer" }, ...children.flat()))
writeFileSync(process.argv[3], buf)
console.log("wrote", buf.length, "bytes")
