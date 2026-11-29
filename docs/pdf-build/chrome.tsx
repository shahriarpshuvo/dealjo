import { StyleSheet, Text, View } from "@react-pdf/renderer"
import { COMPANY, PDF_PAGE, pdfColors } from "/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/src/components/pdf/theme"

export function PdfFooter({ details = COMPANY.details }: { details?: string }) {
  return (
    <View fixed style={styles.footer}>
      <Text style={styles.text}>{details}</Text>
      <Text style={styles.text} render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`} />
    </View>
  )
}

const styles = StyleSheet.create({
  footer: {
    position: "absolute",
    bottom: PDF_PAGE.footerY,
    left: PDF_PAGE.side,
    right: PDF_PAGE.side,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: pdfColors.border,
    paddingTop: 12,
  },
  text: { fontSize: 10, color: pdfColors.muted },
})
