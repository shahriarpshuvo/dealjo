import { Image, StyleSheet, Text, View } from "@react-pdf/renderer"
import type { TextProps } from "@react-pdf/renderer"
import type { ReactNode } from "react"
import { PDF_FONT } from "/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/src/components/pdf/fonts"
import { pdfColors } from "/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/src/components/pdf/theme"
import type { PackageSnapshot } from "@/components/documents-v2/types"

type JsonNode = {
  type?: string
  text?: string
  content?: JsonNode[]
  attrs?: { level?: number; href?: string; src?: string; textAlign?: string; [key: string]: unknown }
  marks?: Array<{ type: string; attrs?: { href?: string } }>
}

export type PdfVars = Record<string, string>

const TOKEN_PATTERN = /\{\{\s*([a-zA-Z0-9_.]+)\s*\}\}/g

export function resolveVars(text: string, vars: PdfVars | undefined): string {
  if (!vars) return text
  return text.replace(TOKEN_PATTERN, (token, name: string) => vars[name] ?? token)
}

export function formatUsd(cents: number): string {
  const dollars = cents / 100
  return `$${dollars.toLocaleString("en-US", { minimumFractionDigits: cents % 100 === 0 ? 0 : 2, maximumFractionDigits: 2 })}`
}

const styles = StyleSheet.create({
  h1: { fontFamily: PDF_FONT.text, fontWeight: 700, fontSize: 16, lineHeight: 1.4, color: pdfColors.text, marginTop: 18, marginBottom: 8 },
  h2: { fontFamily: PDF_FONT.text, fontWeight: 700, fontSize: 14, lineHeight: 1.4, color: pdfColors.text, marginTop: 14, marginBottom: 6 },
  h3: { fontFamily: PDF_FONT.text, fontWeight: 700, fontSize: 12, lineHeight: 1.4, color: pdfColors.text, marginTop: 10, marginBottom: 4 },
  paragraph: { fontSize: 11, lineHeight: 1.4, textAlign: "justify", color: pdfColors.secondary, marginBottom: 8 },
  cellText: { fontSize: 10, lineHeight: 1.35, color: pdfColors.text },
  listRow: { flexDirection: "row", gap: 10, marginBottom: 2 },
  listMark: { width: 4, height: 4, marginTop: 5.7, backgroundColor: pdfColors.brand },
  orderedMark: { fontSize: 11, lineHeight: 1.4, color: pdfColors.secondary, marginTop: 0, minWidth: 16 },
  table: { marginBottom: 10 },
  row: { flexDirection: "row", flexShrink: 0 },
  cell: { flexGrow: 1, flexBasis: 0, borderWidth: 1, borderColor: pdfColors.border, padding: 5 },
  cellHead: { backgroundColor: pdfColors.brandTint },
  quote: { borderLeftWidth: 2, borderLeftColor: pdfColors.brand, paddingLeft: 10, marginBottom: 8 },
  image: { maxWidth: 320, maxHeight: 220, marginBottom: 10 },
  breaker: { height: 0 },
  optionRow: { flexDirection: "row", gap: 12, marginBottom: 10 },
  optionPanel: { flexGrow: 1, flexBasis: 0, borderWidth: 1, borderColor: pdfColors.border, padding: 12 },
  optionLabel: { fontSize: 9, fontWeight: 600, letterSpacing: 1.2, textTransform: "uppercase", color: pdfColors.muted },
  optionName: { fontFamily: PDF_FONT.headline, fontWeight: 600, fontSize: 13, marginTop: 6 },
  optionPrice: { fontSize: 12, fontWeight: 600, color: pdfColors.brand, marginTop: 4 },
  optionBilling: { fontSize: 10, color: pdfColors.muted, marginTop: 2 },
  singlePanel: { borderWidth: 1, borderColor: pdfColors.border, padding: 12, marginBottom: 10 },
})

function marksOf(node: JsonNode): { bold: boolean; underline: boolean; href?: string } {
  let bold = false
  let underline = false
  let href: string | undefined
  for (const mark of node.marks ?? []) {
    if (mark.type === "bold") bold = true
    if (mark.type === "underline") underline = true
    if (mark.type === "link") href = mark.attrs?.href
  }
  return { bold, underline, href }
}

function runStyle(node: JsonNode): NonNullable<TextProps["style"]> {
  const { bold, underline, href } = marksOf(node)
  return {
    color: href ? pdfColors.brand : undefined,
    fontWeight: bold ? 700 : undefined,
    textDecoration: underline || href ? "underline" : undefined,
  }
}

const URL_PATTERN = /(https?:\/\/[^\s,)]+|\b(?:[a-z0-9-]+\.)+(?:com|agency|ai)(?:\/[a-z0-9\-/.]*[a-z0-9/])?)/gi
const NOT_URLS = new Set(["Owner.com"])

function plainText(node: JsonNode): string {
  if (typeof node.text === "string") return node.text
  return (node.content ?? []).map(plainText).join("")
}

function runsOf(node: JsonNode, keyBase: string, vars: PdfVars | undefined): ReactNode[] {
  const out: ReactNode[] = []
  for (const [index, child] of (node.content ?? []).entries()) {
    const key = `${keyBase}-${index}`
    if (typeof child.text === "string") {
      const text = resolveVars(child.text, vars)
      const parts = text.split(URL_PATTERN).reduce<string[]>((acc, part, i) => {
        if (i % 2 === 1 && NOT_URLS.has(part)) acc[acc.length - 1] += part
        else if (i % 2 === 0 && i > 0 && NOT_URLS.has(text.split(URL_PATTERN)[i - 1])) acc[acc.length - 1] += part
        else acc.push(part)
        return acc
      }, [])
      for (let i = 1; i < parts.length - 1; i += 2) {
        const punct = parts[i + 1].match(/^[,.;:)]+/)?.[0] ?? ""
        parts[i] += punct
        parts[i + 1] = parts[i + 1].slice(punct.length)
      }
      if (parts.length === 1) {
        out.push(<Text key={key} style={runStyle(child)}>{parts[0]}</Text>)
        continue
      }
      out.push(
        <Text key={key} style={runStyle(child)}>
          {parts.map((part, partIndex) =>
            partIndex % 2 === 1 ? (
              <Text key={partIndex} style={{ color: pdfColors.brand, fontWeight: 700, textDecoration: "underline" }}>
                {part}
              </Text>
            ) : (
              part
            ),
          )}
        </Text>,
      )
    } else if (child.type === "hardBreak") {
      out.push(<Text key={key}>{"\n"}</Text>)
    } else {
      out.push(...runsOf(child, key, vars))
    }
  }
  return out
}

function listItemText(node: JsonNode, vars: PdfVars | undefined, keyBase: string): ReactNode[] {
  const out: ReactNode[] = []
  for (const [index, paragraph] of (node.content ?? []).entries()) {
    out.push(...runsOf(paragraph, `${keyBase}-${index}`, vars))
  }
  return out
}

function billingLabel(billing: "one_time" | "monthly"): string {
  return billing === "monthly" ? "per month" : "one time"
}

export function PackagePdfBlock({ snapshot, vars }: { snapshot: PackageSnapshot; vars: PdfVars | undefined }) {
  const offers = snapshot.offers
  if (offers.length === 0) return null
  if (offers.length === 1) {
    const offer = offers[0]
    if (!offer) return null
    return (
      <View style={styles.singlePanel} wrap={false}>
        <Text style={styles.optionName}>{offer.name}</Text>
        <Text style={styles.optionPrice}>{formatUsd(offer.priceCents)}</Text>
        <Text style={styles.optionBilling}>{billingLabel(offer.billingType)}</Text>
        {offer.description ? (
          <Text style={styles.paragraph}>{resolveVars(offer.description, vars)}</Text>
        ) : null}
        {offer.deliverables.map((deliverable, index) => (
          <View key={index} style={styles.listRow} wrap={false}>
            <View style={styles.listMark} />
            <Text style={styles.paragraph}>{deliverable}</Text>
          </View>
        ))}
      </View>
    )
  }
  const labels = ["A", "B", "C"]
  return (
    <View style={styles.optionRow} wrap={false}>
      {offers.slice(0, 3).map((offer, index) => (
        <View key={offer.id} style={styles.optionPanel} wrap={false}>
          <Text style={styles.optionLabel}>{`Option ${labels[index] ?? ""}`}</Text>
          <Text style={styles.optionName}>{offer.name}</Text>
          <Text style={styles.optionPrice}>{formatUsd(offer.priceCents)}</Text>
          <Text style={styles.optionBilling}>{billingLabel(offer.billingType)}</Text>
          {offer.description ? (
            <Text style={styles.paragraph}>{resolveVars(offer.description, vars)}</Text>
          ) : null}
          {offer.deliverables.map((deliverable, deliverableIndex) => (
            <View key={deliverableIndex} style={styles.listRow} wrap={false}>
              <View style={styles.listMark} />
              <Text style={styles.paragraph}>{deliverable}</Text>
            </View>
          ))}
        </View>
      ))}
    </View>
  )
}

let appendixMode = false
let scaleFactor = 0.75
export function forceScale(f: number) { scaleFactor = f; appendixMode = true; smallStyles = buildSmall() }

const scaleKeys = ["fontSize", "marginTop", "marginBottom", "padding", "gap", "minWidth", "width", "height"]
const buildSmall = () => Object.fromEntries(
  Object.entries(styles).map(([name, style]) => [
    name,
    Object.fromEntries(
      Object.entries(style as Record<string, unknown>).map(([k, v]) => [k, scaleKeys.includes(k) && typeof v === "number" ? v * scaleFactor : v]),
    ),
  ]),
) as typeof styles
let smallStyles = buildSmall()

export function renderPdfBlocks(blocks: unknown[], vars: PdfVars | undefined = undefined): ReactNode[] {
  const first = (blocks[0] as JsonNode | undefined)?.content?.find((n) => n.type === "heading")
  if (first && plainText(first).startsWith("Appendix")) appendixMode = true
  const S = appendixMode ? smallStyles : styles
  const out: ReactNode[] = []
  const headingAt = new Set<number>()
  const longAt = new Set<number>()
  let orderedIndex = 0
  for (const [blockIndex, block] of blocks.entries()) {
    const doc = block as JsonNode
    for (const [index, node] of (doc.content ?? []).entries()) {
      const key = `${blockIndex}-${index}`
      if (node.type === "heading") {
        headingAt.add(out.length)
        const level = node.attrs?.level ?? 2
        out.push(
          <Text key={key} style={level <= 1 ? S.h1 : level === 2 ? S.h2 : S.h3}>
            {runsOf(node, key, vars)}
          </Text>,
        )
      } else if (node.type === "paragraph") {
        if (plainText(node).length > 700) longAt.add(out.length)
        const runs = runsOf(node, key, vars)
        if (runs.length > 0) out.push(<Text key={key} style={S.paragraph}>{runs}</Text>)
      } else if (node.type === "bulletList") {
        for (const [itemIndex, item] of (node.content ?? []).entries()) {
          out.push(
            <View key={`${key}-${itemIndex}`} style={S.listRow} wrap={false}>
              <View style={S.listMark} />
              <Text style={S.paragraph}>{listItemText(item, vars, key)}</Text>
            </View>,
          )
        }
      } else if (node.type === "orderedList") {
        for (const [itemIndex, item] of (node.content ?? []).entries()) {
          orderedIndex += 1
          out.push(
            <View key={`${key}-${itemIndex}`} style={S.listRow} wrap={false}>
              <Text key="n" style={S.orderedMark}>
                {`${orderedIndex}.`}
              </Text>
              <Text style={S.paragraph}>{listItemText(item, vars, key)}</Text>
            </View>,
          )
        }
      } else if (node.type === "table") {
        const rows = (node.content ?? []).filter((child) => child.type === "tableRow")
        if (rows.length > 10) longAt.add(out.length)
        out.push(
          <View key={key} style={S.table} wrap={rows.length > 10}>
            {rows.map((row, rowIndex) => (
              <View key={rowIndex} style={S.row} wrap={false}>
                {(row.content ?? [])
                  .filter((cell) => cell.type === "tableCell" || cell.type === "tableHeader")
                  .map((cell, cellIndex, cells) => (
                    <View
                      key={cellIndex}
                      style={[S.cell, { flexGrow: 0, flexBasis: "auto", width: cells.length > 3 ? (cellIndex === 0 ? "24%" : `${76 / (cells.length - 1)}%`) : `${100 / cells.length}%` }, cell.type === "tableHeader" ? S.cellHead : undefined]}
                    >
                      <Text style={cell.type === "tableHeader" ? [S.cellText, { fontWeight: 600 }] : S.cellText}>
                        {cell.content ? cell.content.flatMap((inner) => runsOf(inner, `${rowIndex}-${cellIndex}`, vars)) : ""}
                      </Text>
                    </View>
                  ))}
              </View>
            ))}
          </View>,
        )
      } else if (node.type === "blockquote") {
        out.push(
          <View key={key} style={S.quote}>
            {(node.content ?? []).map((inner, innerIndex) => (
              <Text key={innerIndex} style={S.paragraph}>
                {runsOf(inner, `${key}-${innerIndex}`, vars)}
              </Text>
            ))}
          </View>,
        )
      } else if (node.type === "image") {
        const src = node.attrs?.src
        if (typeof src === "string") out.push(<Image key={key} style={S.image} src={src} />)
      } else if (node.type === "codeBlock") {
        out.push(
          <View key={key} style={{ backgroundColor: pdfColors.canvas, padding: 8, marginBottom: 8 }}>
            {(node.content ?? []).map((inner, innerIndex) => (
              <Text key={innerIndex} style={{ fontSize: appendixMode ? 10 * scaleFactor : 10, color: pdfColors.secondary }}>
                {runsOf(inner, `${key}-${innerIndex}`, vars)}
              </Text>
            ))}
          </View>,
        )
      }
    }
  }
  const grouped: ReactNode[] = []
  for (let k = 0; k < out.length; k++) {
    if (!headingAt.has(k)) { grouped.push(out[k]); continue }
    const start = k
    while (k + 1 < out.length && headingAt.has(k + 1)) k++
    if (k + 1 < out.length && !longAt.has(k + 1)) k++
    if (k === start) { grouped.push(<View key={`head-${start}`} minPresenceAhead={70}>{out[k]}</View>); continue }
    grouped.push(<View key={`keep-${start}`} wrap={false}>{out.slice(start, k + 1)}</View>)
  }
  return grouped
}

export function textOfNodes(node: JsonNode): string {
  if (typeof node.text === "string") return node.text
  return (node.content ?? []).map(textOfNodes).join(" ")
}

export function docPlainText(blockContent: unknown): string {
  const doc = blockContent as JsonNode | undefined
  if (!doc?.content) return ""
  return doc.content.map(textOfNodes).join(" ").replace(/\s+/g, " ").trim()
}

export function firstHeadingOrParagraph(blocks: unknown[]): string {
  for (const block of blocks) {
    const doc = block as JsonNode
    for (const node of doc.content ?? []) {
      if (node.type === "heading" || node.type === "paragraph") {
        const text = textOfNodes(node).replace(/\s+/g, " ").trim()
        if (text) return text
      }
    }
  }
  return ""
}

export function BreakMarker() {
  return <View style={styles.breaker} break />
}
