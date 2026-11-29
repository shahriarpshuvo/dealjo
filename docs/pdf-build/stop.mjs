import { createJiti } from "/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/node_modules/jiti/lib/jiti.mjs"
import { readFileSync, writeFileSync } from "node:fs"
const B = "/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os"
const D = "/Users/shahriarpshuvo/Codes/bion/dealjo/docs/pdf-build"
const jiti = createJiti(B + "/src/index.ts", { fsCache: false, moduleCache: false, jsx: { runtime: "automatic" }, alias: { "@": B + "/src", "@react-pdf/renderer": B + "/node_modules/@react-pdf/renderer", react: B + "/node_modules/react" } })
const rp = await jiti.import("@react-pdf/renderer")
rp.Font.registerHyphenationCallback((w) => [w])
const { registerPdfFontsForVite } = await jiti.import(D + "/fontstub.ts")
registerPdfFontsForVite()
const { PDF_FONT } = await jiti.import(B + "/src/components/pdf/fonts")
const { parseDocumentMarkdown } = await jiti.import(B + "/src/agent/markdown.ts")
const { renderPdfBlocks, forceScale } = await jiti.import(D + "/rich.tsx")
forceScale(Number(process.argv[4] ?? 0.9))
const React = await jiti.import("react")
const h = React.createElement
const md = readFileSync(process.argv[2], "utf8").replace(/^---$/m, "")
const blocks = parseDocumentMarkdown("---page: letterhead\n" + md, { appendSignature: false }).flatMap((p) => p.blocks).filter((b) => b.kind === "text").map((b) => b.content)
const page = h(rp.Page, { size: "A4", style: { paddingTop: 36, paddingBottom: 28, paddingHorizontal: 52, fontFamily: PDF_FONT.text } },
  h(rp.Image, { src: "/Users/shahriarpshuvo/Codes/bion/dealjo/docs/assets/dealjo-logo-dark.png", style: { width: 96, height: 22, marginBottom: 6 } }),
  ...renderPdfBlocks(blocks))
const buf = await rp.renderToBuffer(h(rp.Document, { title: "Recommendation to Stop Development", author: "DealJo" }, page))
writeFileSync(process.argv[3], buf)
