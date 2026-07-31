import { Document, Page, View, Text, Image, Font, StyleSheet } from '@react-pdf/renderer'
import type { WalletAccountEntry } from '@/types/wallet'
import { accountHolderName } from './wallets.mappers'

Font.register({
  family: 'Nunito',
  fonts: [
    { src: '/fonts/nunito-400.woff', fontWeight: 400 },
    { src: '/fonts/nunito-700.woff', fontWeight: 700 },
    { src: '/fonts/nunito-800.woff', fontWeight: 800 },
  ],
})

const INK = '#031D38'
const GREEN = '#94F375'
const WHITE = '#FFFFFF'
const PAGE_WIDTH = 595.28
const PAGE_HEIGHT = 841.88

/**
 * The account name box has a fixed height (see `accountNameBox` below), so a
 * long name wrapping to 3 lines at full size would leave almost no padding
 * above/below the text. Step the font down once a name is long enough to
 * need a 3rd line, so there's always visible breathing room against the
 * dividers instead of the text crowding them.
 */
function accountNameFontSize(name: string): number {
  return name.length > 70 ? 15 : 20
}

/**
 * Every position below is measured directly off the designer's flyer
 * (public/assets/images/qr-flyer-template.jpg, 1749×2481px) and converted to
 * PDF points at the scale the template was built to (scaleX 0.340354,
 * scaleY 0.339335). Do not eyeball-adjust these without re-measuring the
 * source image — see docs/ARCHITECTURE.md for the measurement method.
 *
 * Text is always wrapped in a positioned View rather than positioning the
 * Text node itself — an absolutely-positioned Text ignores its own `width`
 * for wrapping purposes in this react-pdf version, so long values would
 * overflow instead of wrapping.
 */
const styles = StyleSheet.create({
  page: {
    fontFamily: 'Nunito',
  },
  backgroundWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: PAGE_WIDTH,
    height: PAGE_HEIGHT,
  },
  background: {
    width: '100%',
    height: '100%',
  },
  // Centered on the page, vertically centered against the logo mark's own
  // row (icon spans ~y94-246px/32-83.5pt in the source image) — the mark
  // stays left-aligned where it's baked into the background, and this reads
  // as a centered wordmark in the same header row rather than crowding it.
  wordmarkBox: {
    position: 'absolute',
    top: 32,
    left: 0,
    width: PAGE_WIDTH,
    height: 52,
    justifyContent: 'center',
  },
  wordmark: {
    fontFamily: 'Nunito',
    fontWeight: 800,
    fontSize: 30,
    letterSpacing: 3,
    color: GREEN,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  businessNameBox: {
    position: 'absolute',
    top: 106,
    left: 40,
    width: PAGE_WIDTH - 80,
  },
  businessName: {
    fontFamily: 'Nunito',
    fontWeight: 800,
    fontSize: 19,
    lineHeight: 1.2,
    color: GREEN,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  qrImage: {
    position: 'absolute',
    top: 205,
    left: 200,
    width: 194,
    height: 194,
  },
  // "SAFEHAVEN" is baked into the template art as a placeholder — mask it
  // (measured gap: label ends ~y1289px/437.7pt, value runs ~y1306-1372px),
  // then draw the real bank name in the same spot/style.
  bankNameMask: {
    position: 'absolute',
    top: 440,
    left: 84,
    width: 431,
    height: 32,
    backgroundColor: WHITE,
  },
  // Each value box spans from just under its label to the next divider (or
  // card bottom), and centers its text vertically in that band — rather than
  // sitting flush under the label — so short values (e.g. a bank name) get
  // even breathing room above/below, and long values that wrap to 2 lines
  // stay centered instead of overflowing toward the next divider.
  bankNameBox: {
    position: 'absolute',
    top: 438,
    left: 84,
    width: 431,
    height: 39,
    justifyContent: 'center',
  },
  bankNameValue: {
    fontFamily: 'Nunito',
    fontWeight: 800,
    fontSize: 26,
    color: INK,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  accountNameBox: {
    position: 'absolute',
    top: 502,
    left: 84,
    width: 431,
    height: 77,
    justifyContent: 'center',
  },
  accountNameValue: {
    fontFamily: 'Nunito',
    fontWeight: 800,
    fontSize: 20,
    lineHeight: 1.25,
    color: INK,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  accountNumberBox: {
    position: 'absolute',
    top: 610,
    left: 84,
    width: 431,
    height: 52,
    justifyContent: 'center',
  },
  accountNumberValue: {
    fontFamily: 'Nunito',
    fontWeight: 800,
    fontSize: 28,
    color: INK,
    textAlign: 'center',
  },
  appQrImage: {
    position: 'absolute',
    top: 711,
    left: 308,
    width: 83,
    height: 81,
  },
})

interface AccountQrPdfProps {
  account: WalletAccountEntry
  qrDataUrl: string
}

export function AccountQrPdf({ account, qrDataUrl }: AccountQrPdfProps) {
  return (
    <Document title={`${account.accountName} — Scan to Pay`} author='Dasamonie'>
      <Page size='A4' style={styles.page}>
        <View style={styles.backgroundWrap}>
          <Image
            src='/assets/images/qr-flyer-template.jpg'
            style={styles.background}
          />
        </View>

        <View style={styles.wordmarkBox}>
          <Text style={styles.wordmark}>Dasamonie</Text>
        </View>

        <View style={styles.businessNameBox}>
          <Text style={styles.businessName}>
            {accountHolderName(account)}
          </Text>
        </View>

        <Image src={qrDataUrl} style={styles.qrImage} />

        <View style={styles.bankNameMask} />
        <View style={styles.bankNameBox}>
          <Text style={styles.bankNameValue}>{account.bankName}</Text>
        </View>

        <View style={styles.accountNameBox}>
          <Text
            style={[
              styles.accountNameValue,
              { fontSize: accountNameFontSize(account.accountName) },
            ]}
          >
            {account.accountName}
          </Text>
        </View>
        <View style={styles.accountNumberBox}>
          <Text style={styles.accountNumberValue}>
            {account.accountNumber}
          </Text>
        </View>

        <Image
          src='/assets/images/app-download-qr.png'
          style={styles.appQrImage}
        />
      </Page>
    </Document>
  )
}
