import QRCode from 'qrcode'

export function generateQrDataUrl(text: string): Promise<string> {
  return QRCode.toDataURL(text, {
    errorCorrectionLevel: 'H',
    margin: 1,
    width: 512,
    color: {
      dark: '#0B2545',
      light: '#FFFFFF',
    },
  })
}
