import {
  Document,
  Page,
  View,
  Text,
  Image,
  Svg,
  Path,
  Font,
  StyleSheet,
} from '@react-pdf/renderer'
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

const PAPER = '#F8FAF4'
const INK = '#0B2545'
const INK_FAINT = '#7789A0'
const BRAND = '#A1CF70'
const BRAND_DEEP = '#5C8A3B'
const HAIRLINE = '#D9DFCE'

const LOGO_PATHS = [
  'M24.7175 21.0755L22.0763 34.901H11.4564C11.0848 34.901 10.7179 34.8189 10.3817 34.6607C10.0455 34.5024 9.74846 34.2719 9.51168 33.9856C9.27491 33.6992 9.10428 33.3642 9.01198 33.0043C8.91967 32.6444 8.90798 32.2685 8.97773 31.9036L10.6534 23.1266C10.7636 22.5493 11.0718 22.0286 11.5248 21.6542C11.9778 21.2798 12.5472 21.0751 13.1349 21.0755H24.7152L29.2905 0L20.6159 12.8669H9.55498C8.13297 12.8669 6.75543 13.3626 5.6596 14.2689C4.56377 15.1751 3.81823 16.4351 3.55138 17.8318L0.110062 35.8502C-0.609902 39.6156 2.27814 43.1089 6.11308 43.1089H28.625L32.836 21.076L24.7175 21.0755Z',
  'M19.1576 31.2034H13.9716C13.8295 31.2034 13.6892 31.1721 13.5607 31.1116C13.4322 31.0512 13.3186 30.9631 13.228 30.8536C13.1374 30.7442 13.0722 30.6161 13.0368 30.4785C13.0015 30.3409 12.9969 30.1972 13.0235 30.0577L13.8821 25.5613C13.9243 25.3407 14.042 25.1417 14.2151 24.9986C14.3881 24.8554 14.6056 24.7771 14.8302 24.777H20.3864L19.1576 31.2034Z',
  'M34.5326 18.093H28.1787L29.4063 11.6665H35.7597L34.5326 18.093Z',
]

const PAGE_WIDTH = 595.28

/** Zig-zag "torn seam" path spanning the page width, teeth pointing down. */
function zigzagPath(width: number, toothWidth = 16, toothHeight = 14): string {
  const teeth = Math.ceil(width / toothWidth)
  let d = `M0,0 L0,${toothHeight}`
  for (let i = 0; i < teeth; i++) {
    const xMid = i * toothWidth + toothWidth / 2
    const xEnd = (i + 1) * toothWidth
    d += ` L${xMid},0 L${xEnd},${toothHeight}`
  }
  d += ` L${width},0 Z`
  return d
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: PAPER,
    fontFamily: 'Nunito',
  },
  header: {
    backgroundColor: INK,
    paddingTop: 40,
    paddingHorizontal: 48,
    paddingBottom: 30,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandWord: {
    fontFamily: 'Nunito',
    fontWeight: 800,
    fontSize: 17,
    color: PAPER,
  },
  headline: {
    marginTop: 18,
    fontFamily: 'Nunito',
    fontWeight: 800,
    fontSize: 26,
    lineHeight: 1.35,
    color: PAPER,
    maxWidth: 380,
  },
  headlineAccent: {
    color: BRAND,
  },
  seam: {
    marginTop: -1,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 48,
    paddingVertical: 20,
  },
  qrFrame: {
    position: 'relative',
    padding: 20,
    marginTop: 76,
  },
  qrImage: {
    width: 210,
    height: 210,
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: BRAND_DEEP,
  },
  cornerTL: { top: 0, left: 0, borderTopWidth: 4, borderLeftWidth: 4 },
  cornerTR: { top: 0, right: 0, borderTopWidth: 4, borderRightWidth: 4 },
  cornerBL: { bottom: 0, left: 0, borderBottomWidth: 4, borderLeftWidth: 4 },
  cornerBR: { bottom: 0, right: 0, borderBottomWidth: 4, borderRightWidth: 4 },
  scanCaption: {
    marginTop: 18,
    fontFamily: 'Nunito',
    fontWeight: 700,
    fontSize: 10,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: INK_FAINT,
  },
  ledger: {
    width: '100%',
    maxWidth: 420,
    marginTop: 34,
    borderTopWidth: 1,
    borderTopColor: HAIRLINE,
  },
  ledgerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: HAIRLINE,
  },
  ledgerKey: {
    fontFamily: 'Nunito',
    fontWeight: 700,
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: INK_FAINT,
  },
  ledgerValue: {
    fontFamily: 'Nunito',
    fontWeight: 700,
    fontSize: 13,
    color: INK,
  },
  ledgerValueMono: {
    fontFamily: 'Courier-Bold',
    fontSize: 16,
    color: INK,
    letterSpacing: 0.5,
  },
  footer: {
    backgroundColor: BRAND,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 48,
    paddingVertical: 14,
  },
  footerText: {
    fontFamily: 'Nunito',
    fontWeight: 800,
    fontSize: 9,
    letterSpacing: 0.5,
    color: INK,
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
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <Svg width={16} height={20} viewBox='0 0 36 44'>
              {LOGO_PATHS.map((d) => (
                <Path key={d.slice(0, 12)} d={d} fill={BRAND} />
              ))}
            </Svg>
            <Text style={styles.brandWord}>Dasamonie</Text>
          </View>
          <Text style={styles.headline}>
            Scan to pay{' '}
            <Text style={styles.headlineAccent}>
            {accountHolderName(account)}
          </Text>{' '}
            instantly
          </Text>
        </View>

        <Svg
          style={styles.seam}
          width={PAGE_WIDTH}
          height={14}
          viewBox={`0 0 ${PAGE_WIDTH} 14`}
        >
          <Path d={zigzagPath(PAGE_WIDTH)} fill={INK} />
        </Svg>

        <View style={styles.body}>
          <View style={styles.qrFrame}>
            <View style={[styles.corner, styles.cornerTL]} />
            <View style={[styles.corner, styles.cornerTR]} />
            <View style={[styles.corner, styles.cornerBL]} />
            <View style={[styles.corner, styles.cornerBR]} />
            <Image src={qrDataUrl} style={styles.qrImage} />
          </View>

          <Text style={styles.scanCaption}>
            Open any bank app · point · pay
          </Text>

          <View style={styles.ledger}>
            <View style={styles.ledgerRow}>
              <Text style={styles.ledgerKey}>Bank</Text>
              <Text style={styles.ledgerValue}>{account.bankName}</Text>
            </View>
            <View style={styles.ledgerRow}>
              <Text style={styles.ledgerKey}>Account name</Text>
              <Text style={styles.ledgerValue}>{account.accountName}</Text>
            </View>
            <View style={styles.ledgerRow}>
              <Text style={styles.ledgerKey}>Account number</Text>
              <Text style={styles.ledgerValueMono}>
                {account.accountNumber}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>SECURED BY DASAMONIE</Text>
          <Text style={styles.footerText}>NO CASH NEEDED</Text>
        </View>
      </Page>
    </Document>
  )
}
