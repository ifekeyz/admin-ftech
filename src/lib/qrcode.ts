import QRCode from 'qrcode'

export function generateQrDataUrl(text: string): Promise<string> {
  return QRCode.toDataURL(text, {
    errorCorrectionLevel: 'L',
    margin: 1,
    width: 512,
    color: {
      dark: '#031D38',
      light: '#FFFFFF',
    },
  })
}
