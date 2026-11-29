import { Image, Page, StyleSheet, Text, View } from "@react-pdf/renderer"
import { PDF_FONT } from "/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/src/components/pdf/fonts"
import { PDF_PAGE } from "/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/src/components/pdf/theme"

const line = "rgba(255,255,255,0.16)"

export function DarkCover({ docType, title, docNumber }: { docType: string; title: string; docNumber: string }) {
  return (
    <Page size="A4" style={styles.page}>
      <Image src="/Users/shahriarpshuvo/Codes/bion/dealjo/docs/assets/cover-bg.jpg" style={styles.bg} fixed />
      <View style={styles.topRow}>
        <Image src="/Users/shahriarpshuvo/Codes/bion/dealjo/docs/assets/uplayer-logo-white.png" style={styles.uplayerLogo} />
        <Text style={[styles.docNumber, { color: "#ffffff", fontWeight: 600 }]}>uplayer.agency</Text>
      </View>
      <View style={styles.hero}>
        <Text style={styles.docType}>{docType}</Text>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.clientBlock}>
          <Image src="/Users/shahriarpshuvo/Codes/bion/dealjo/docs/assets/dealjo-logo-white.png" style={styles.logo} />
          <Text style={styles.clientName}>Meherul Mizu</Text>
          <Text style={styles.clientRole}>Founder, DealJo</Text>
          <Text style={styles.date}>Nov 17, 2026</Text>
        </View>
      </View>
      <View fixed style={styles.footer}>
        <Text style={styles.footerText}>UpLayer, hello@uplayer.agency</Text>
        <Text style={styles.footerText} render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`} />
      </View>
    </Page>
  )
}

const styles = StyleSheet.create({
  page: { backgroundColor: "#071330", paddingTop: 64, paddingBottom: 64, paddingHorizontal: PDF_PAGE.side, fontFamily: PDF_FONT.text, color: "#ffffff" },
  bg: { position: "absolute", top: 0, left: 0, width: 595.28, height: 841.89 },
  topRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderBottomWidth: 1, borderBottomColor: line, paddingBottom: 16 },
  docNumber: { fontWeight: 500, fontSize: 10, letterSpacing: 1, color: "rgba(255,255,255,0.7)" },
  hero: { marginTop: 150 },
  docType: { fontWeight: 600, fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,0.65)" },
  title: { fontFamily: PDF_FONT.notch, fontWeight: 600, fontSize: 40, marginTop: 14, maxWidth: 430, color: "#ffffff" },
  clientBlock: { marginTop: 40, borderTopWidth: 1, borderTopColor: line, paddingTop: 28 },
  logo: { width: 150, height: 34, marginBottom: 22 },
  clientName: { fontWeight: 600, fontSize: 14, color: "#ffffff" },
  clientRole: { fontSize: 12.5, color: "rgba(255,255,255,0.78)", marginTop: 4 },
  date: { fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 12 },
  footer: { position: "absolute", bottom: PDF_PAGE.footerY, left: PDF_PAGE.side, right: PDF_PAGE.side, flexDirection: "row", justifyContent: "space-between", alignItems: "center", borderTopWidth: 1, borderTopColor: line, paddingTop: 12 },
  footerText: { fontSize: 10, color: "rgba(255,255,255,0.6)" },
  uplayerLogo: { width: 90.8, height: 24 },
})
