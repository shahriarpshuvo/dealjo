import { PDF_FONT, registerPdfFonts } from "/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/src/components/pdf/fonts"
const dir = "/Users/shahriarpshuvo/Codes/business/uplayer/uplayer-agency-os/src/components/pdf/fonts"
export function registerPdfFontsForVite() {
  registerPdfFonts([
    ...[300, 400, 500, 600, 700].map((weight) => ({ family: PDF_FONT.text, weight, file: `${dir}/stack-sans-text-${weight}.ttf` })),
    ...[500, 600].map((weight) => ({ family: PDF_FONT.headline, weight, file: `${dir}/stack-sans-headline-${weight}.ttf` })),
    { family: PDF_FONT.notch, weight: 600, file: `${dir}/stack-sans-notch-600.ttf` },
  ])
}
