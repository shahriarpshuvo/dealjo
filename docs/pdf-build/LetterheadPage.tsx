import type { ReactNode } from "react"
import { Page, StyleSheet, Text, View } from "@react-pdf/renderer"
import { BrandEyebrow } from "/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/src/components/pdf/BrandMark"
import { PdfFooter } from "/Users/shahriarpshuvo/Codes/bion/dealjo/docs/pdf-build/chrome.tsx"
import { PDF_FONT } from "/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/src/components/pdf/fonts"
import { COMPANY, PDF_PAGE, pdfColors } from "/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/src/components/pdf/theme"

export type LetterheadSection = {
  heading?: string
  paragraphs?: string[]
  bullets?: string[]
  children?: ReactNode
}

export type LetterheadData = {
  title: string
  sections: LetterheadSection[]
  companyDetails?: string
}

export function LetterheadPage({ title, sections, companyDetails }: LetterheadData) {
  return (
    <Page size="A4" style={styles.page} wrap>
      <View fixed style={styles.header}>
        <View style={styles.headerRow}>
          <BrandEyebrow tag={COMPANY.name} />
          <Text style={styles.headerTitle}>{title}</Text>
        </View>
      </View>
      <View style={styles.body}>
        {sections.map((section, index) => (
          <View key={index} style={styles.section}>
            <SectionBlock {...section} />
          </View>
        ))}
      </View>
      <PdfFooter details={companyDetails} />
    </Page>
  )
}

function SectionBlock({ heading, paragraphs = [], bullets = [], children }: LetterheadSection) {
  return (
    <View>
      {heading ? <Text style={styles.sectionHeading}>{heading}</Text> : null}
      {paragraphs.map((paragraph, index) => (
        <Text key={index} style={styles.paragraph}>
          {paragraph}
        </Text>
      ))}
      {bullets.length > 0 ? (
        <View>
          {bullets.map((bullet, index) => (
            <View key={index} style={styles.bulletRow}>
              <View style={styles.bulletMark} />
              <Text style={styles.bulletText}>{bullet}</Text>
            </View>
          ))}
        </View>
      ) : null}
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: pdfColors.surface,
    paddingTop: PDF_PAGE.top,
    paddingBottom: PDF_PAGE.bottom,
    paddingHorizontal: PDF_PAGE.side,
    fontFamily: PDF_FONT.text,
    color: pdfColors.text,
  },
  header: {
    position: "absolute",
    top: PDF_PAGE.headerY,
    left: PDF_PAGE.side,
    right: PDF_PAGE.side,
    borderBottomWidth: 1,
    borderBottomColor: pdfColors.border,
    paddingBottom: 12,
  },
  headerRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  headerTitle: {
    fontWeight: 600,
    fontSize: 10,
    letterSpacing: 1,
    textTransform: "uppercase",
    color: pdfColors.muted,
    maxWidth: 280,
    textAlign: "right",
  },
  body: {},
  section: {},
  sectionHeading: { fontFamily: PDF_FONT.headline, fontWeight: 600, fontSize: 15, marginBottom: 8 },
  paragraph: { fontSize: 12, color: pdfColors.secondary, marginBottom: 8 },
  bulletRow: { flexDirection: "row", gap: 10, marginBottom: 6 },
  bulletMark: { width: 4, height: 4, marginTop: 7, backgroundColor: pdfColors.brand },
  bulletText: { fontSize: 12, color: pdfColors.secondary },
})
