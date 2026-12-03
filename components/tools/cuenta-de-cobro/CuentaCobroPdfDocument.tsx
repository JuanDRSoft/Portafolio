import { Document, Image, Page, StyleSheet, Text, View } from '@react-pdf/renderer'
import {
  amountToSpanishWords,
  calculateCuentaCobroTotals,
  formatLongDateSpanish
} from '@/lib/cuenta-cobro'
import { formatCurrency } from '@/lib/quote'
import { CuentaCobroData } from '@/types/tools'

interface CuentaCobroPdfDocumentProps {
  data: CuentaCobroData
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#FFFFFF',
    color: '#0F172A',
    fontFamily: 'Helvetica',
    fontSize: 9.5,
    paddingTop: 32,
    paddingBottom: 52,
    paddingHorizontal: 38
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 6
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingBottom: 12,
    marginBottom: 16
  },
  logo: {
    maxWidth: 130,
    maxHeight: 44,
    objectFit: 'contain',
    marginBottom: 6
  },
  mutedLine: {
    fontSize: 8.5,
    color: '#475569',
    lineHeight: 1.4
  },
  docBadge: {
    fontSize: 8.5,
    fontFamily: 'Helvetica-Bold',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    marginBottom: 2
  },
  docNumber: {
    fontSize: 16,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A'
  },
  formalBox: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 6,
    backgroundColor: '#F8FAFC',
    padding: 14,
    alignItems: 'center',
    marginBottom: 16
  },
  formalPartyName: {
    fontSize: 12,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A',
    textTransform: 'uppercase',
    textAlign: 'center'
  },
  formalSub: {
    fontSize: 8.5,
    color: '#475569',
    marginTop: 2,
    textAlign: 'center'
  },
  debeALabel: {
    fontSize: 8.5,
    fontFamily: 'Helvetica-Bold',
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    marginVertical: 8
  },
  amountSection: {
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    marginTop: 10,
    paddingTop: 10,
    alignItems: 'center'
  },
  amountTag: {
    fontSize: 7.5,
    fontFamily: 'Helvetica-Bold',
    letterSpacing: 1.4,
    color: '#64748B',
    textTransform: 'uppercase'
  },
  amountValue: {
    fontSize: 18,
    fontFamily: 'Helvetica-Bold',
    marginTop: 3
  },
  amountWords: {
    fontSize: 8.2,
    fontFamily: 'Helvetica-Bold',
    color: '#334155',
    marginTop: 3,
    textAlign: 'center'
  },
  sectionLabel: {
    fontSize: 7.5,
    fontFamily: 'Helvetica-Bold',
    textTransform: 'uppercase',
    letterSpacing: 0.9,
    color: '#64748B',
    marginBottom: 5
  },
  table: {
    width: '100%',
    marginBottom: 10
  },
  tableHeader: {
    flexDirection: 'row',
    borderRadius: 4,
    paddingVertical: 7,
    paddingHorizontal: 10,
    marginBottom: 3
  },
  thText: {
    fontSize: 7.8,
    fontFamily: 'Helvetica-Bold',
    color: '#FFFFFF',
    textTransform: 'uppercase'
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingVertical: 7,
    paddingHorizontal: 10
  },
  tableRowAlt: {
    backgroundColor: '#F8FAFC'
  },
  colDesc: { width: '52%', paddingRight: 8 },
  colQty: { width: '10%', textAlign: 'right', paddingRight: 8 },
  colUnit: { width: '19%', textAlign: 'right', paddingRight: 8 },
  colTotal: { width: '19%', textAlign: 'right' },
  itemTitle: {
    fontSize: 9.2,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A'
  },
  itemDetails: {
    fontSize: 8,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 1.35
  },
  cellNumber: {
    fontSize: 8.8,
    color: '#334155'
  },
  cellTotal: {
    fontSize: 8.8,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A'
  },
  summaryWrap: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 14
  },
  summaryBox: {
    width: '45%',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 6,
    backgroundColor: '#F8FAFC',
    padding: 10
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4
  },
  summaryDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#CBD5E1',
    marginVertical: 5
  },
  bankBox: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderLeftWidth: 3,
    borderRadius: 5,
    backgroundColor: '#F8FAFC',
    padding: 10,
    marginBottom: 12
  },
  bankGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6
  },
  bankCell: {
    width: '48%',
    fontSize: 8.5,
    color: '#334155'
  },
  bold: {
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A'
  },
  declarationBox: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 5,
    padding: 9,
    marginBottom: 10
  },
  declarationText: {
    fontSize: 8,
    color: '#475569',
    lineHeight: 1.4
  },
  notesText: {
    fontSize: 8.4,
    color: '#334155',
    lineHeight: 1.4,
    marginBottom: 12
  },
  signatureBlock: {
    marginTop: 10,
    width: 240
  },
  signatureImgWrap: {
    height: 46,
    justifyContent: 'flex-end',
    marginBottom: 4
  },
  signatureImg: {
    maxHeight: 44,
    maxWidth: 170,
    objectFit: 'contain'
  },
  signatureLine: {
    borderTopWidth: 1,
    borderTopColor: '#64748B',
    paddingTop: 5
  },
  signerName: {
    fontSize: 9.5,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A'
  },
  footer: {
    position: 'absolute',
    bottom: 18,
    left: 38,
    right: 38,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 7,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  footerText: {
    fontSize: 7.5,
    color: '#94A3B8'
  }
})

export default function CuentaCobroPdfDocument({ data }: CuentaCobroPdfDocumentProps) {
  const totals = calculateCuentaCobroTotals(data)
  const accent = /^#[0-9a-fA-F]{6}$/.test(data.accentColor) ? data.accentColor : '#0F172A'
  const amountInWords = amountToSpanishWords(totals.netTotal, data.currency)

  return (
    <Document
      title={`Cuenta de Cobro ${data.number || ''}`.trim()}
      author={data.issuer.fullName || 'JuanDRSoft'}
      subject="Cuenta de Cobro"
    >
      <Page size="A4" style={styles.page}>
        <View style={[styles.topBar, { backgroundColor: accent }]} fixed />

        {/* Encabezado */}
        <View style={styles.headerRow}>
          <View style={{ maxWidth: '58%' }}>
            {data.logoDataUrl ? (
              // eslint-disable-next-line jsx-a11y/alt-text
              <Image src={data.logoDataUrl} style={styles.logo} />
            ) : null}
            <Text style={styles.mutedLine}>
              {[data.city, formatLongDateSpanish(data.issueDate)].filter(Boolean).join(', ')}
            </Text>
            {data.dueDate ? (
              <Text style={styles.mutedLine}>
                Fecha sugerida de pago: {formatLongDateSpanish(data.dueDate)}
              </Text>
            ) : null}
          </View>

          <View style={{ alignItems: 'flex-end' }}>
            <Text style={[styles.docBadge, { color: accent }]}>Cuenta de Cobro</Text>
            <Text style={styles.docNumber}>N.º {data.number || 'CC-001'}</Text>
          </View>
        </View>

        {/* Bloque legal DEBE A */}
        <View style={styles.formalBox}>
          <Text style={styles.formalPartyName}>
            {data.client.name || 'NOMBRE O RAZÓN SOCIAL DEL CLIENTE'}
          </Text>
          {data.client.taxId || data.client.city ? (
            <Text style={styles.formalSub}>
              {[data.client.taxId, data.client.city].filter(Boolean).join('  ·  ')}
            </Text>
          ) : null}

          <Text style={[styles.debeALabel, { color: accent }]}>DEBE A</Text>

          <Text style={styles.formalPartyName}>
            {data.issuer.fullName || 'NOMBRE DEL PRESTADOR'}
          </Text>
          <Text style={styles.formalSub}>
            {[
              data.issuer.documentNumber
                ? `${data.issuer.documentType} ${data.issuer.documentNumber}`
                : '',
              data.issuer.rut
            ]
              .filter(Boolean)
              .join('  ·  ')}
          </Text>

          <View style={styles.amountSection}>
            <Text style={styles.amountTag}>LA SUMA DE</Text>
            <Text style={[styles.amountValue, { color: accent }]}>
              {formatCurrency(totals.netTotal, data.currency)} {data.currency}
            </Text>
            <Text style={styles.amountWords}>({amountInWords})</Text>
          </View>
        </View>

        {/* Tabla de conceptos */}
        <Text style={styles.sectionLabel}>Por concepto de</Text>
        <View style={styles.table}>
          <View style={[styles.tableHeader, { backgroundColor: accent }]} fixed>
            <Text style={[styles.thText, styles.colDesc]}>Descripción del servicio</Text>
            <Text style={[styles.thText, styles.colQty]}>Cant.</Text>
            <Text style={[styles.thText, styles.colUnit]}>Valor Unit.</Text>
            <Text style={[styles.thText, styles.colTotal]}>Subtotal</Text>
          </View>

          {data.items.map((item, idx) => {
            const qty = Math.max(0, Number(item.quantity) || 0)
            const unit = Math.max(0, Number(item.unitPrice) || 0)
            const lineTotal = qty * unit
            return (
              <View
                key={item.id || idx}
                style={[styles.tableRow, idx % 2 === 1 ? styles.tableRowAlt : {}]}
                wrap={false}
              >
                <View style={styles.colDesc}>
                  <Text style={styles.itemTitle}>
                    {item.description || 'Concepto de servicio'}
                  </Text>
                  {item.details ? <Text style={styles.itemDetails}>{item.details}</Text> : null}
                </View>
                <Text style={[styles.cellNumber, styles.colQty]}>{qty}</Text>
                <Text style={[styles.cellNumber, styles.colUnit]}>
                  {formatCurrency(unit, data.currency)}
                </Text>
                <Text style={[styles.cellTotal, styles.colTotal]}>
                  {formatCurrency(lineTotal, data.currency)}
                </Text>
              </View>
            )
          })}
        </View>

        {/* Totales */}
        <View style={styles.summaryWrap} wrap={false}>
          <View style={styles.summaryBox}>
            <View style={styles.summaryRow}>
              <Text style={styles.mutedLine}>Subtotal</Text>
              <Text style={[styles.mutedLine, styles.bold]}>
                {formatCurrency(totals.subtotal, data.currency)}
              </Text>
            </View>
            {data.retentionRate > 0 ? (
              <View style={styles.summaryRow}>
                <Text style={styles.mutedLine}>
                  {data.retentionLabel || 'Retención'} ({data.retentionRate}%)
                </Text>
                <Text style={[styles.mutedLine, { color: '#DC2626', fontFamily: 'Helvetica-Bold' }]}>
                  -{formatCurrency(totals.retentionAmount, data.currency)}
                </Text>
              </View>
            ) : null}
            <View style={styles.summaryDivider} />
            <View style={[styles.summaryRow, { marginBottom: 0 }]}>
              <Text style={[styles.bold, { fontSize: 10 }]}>Total a pagar</Text>
              <Text style={{ fontSize: 11.5, fontFamily: 'Helvetica-Bold', color: accent }}>
                {formatCurrency(totals.netTotal, data.currency)}
              </Text>
            </View>
          </View>
        </View>

        {/* Datos bancarios */}
        {data.bank.bankName || data.bank.accountNumber ? (
          <View style={[styles.bankBox, { borderLeftColor: accent }]} wrap={false}>
            <Text style={styles.sectionLabel}>Datos para realizar el pago / transferencia</Text>
            <View style={styles.bankGrid}>
              {data.bank.bankName ? (
                <Text style={styles.bankCell}>
                  Entidad: <Text style={styles.bold}>{data.bank.bankName}</Text>
                </Text>
              ) : null}
              {data.bank.accountType ? (
                <Text style={styles.bankCell}>
                  Tipo: <Text style={styles.bold}>{data.bank.accountType}</Text>
                </Text>
              ) : null}
              {data.bank.accountNumber ? (
                <Text style={styles.bankCell}>
                  Número / Llave: <Text style={styles.bold}>{data.bank.accountNumber}</Text>
                </Text>
              ) : null}
              {data.bank.accountHolder ? (
                <Text style={styles.bankCell}>
                  Titular: <Text style={styles.bold}>{data.bank.accountHolder}</Text>
                </Text>
              ) : null}
            </View>
          </View>
        ) : null}

        {/* Declaración tributaria */}
        {data.includeTaxDeclaration && data.taxDeclarationText.trim() ? (
          <View style={styles.declarationBox} wrap={false}>
            <Text style={styles.sectionLabel}>Declaración tributaria</Text>
            <Text style={styles.declarationText}>{data.taxDeclarationText}</Text>
          </View>
        ) : null}

        {/* Observaciones */}
        {data.notes.trim() ? (
          <Text style={styles.notesText}>
            <Text style={styles.bold}>Observaciones: </Text>
            {data.notes}
          </Text>
        ) : null}

        {/* Firma */}
        <View style={styles.signatureBlock} wrap={false}>
          <Text style={[styles.mutedLine, { marginBottom: 4 }]}>Atentamente,</Text>
          <View style={styles.signatureImgWrap}>
            {data.signatureDataUrl ? (
              // eslint-disable-next-line jsx-a11y/alt-text
              <Image src={data.signatureDataUrl} style={styles.signatureImg} />
            ) : null}
          </View>
          <View style={styles.signatureLine}>
            <Text style={styles.signerName}>
              {data.issuer.fullName || 'Nombre del prestador'}
            </Text>
            {data.issuer.documentNumber ? (
              <Text style={styles.mutedLine}>
                {data.issuer.documentType} {data.issuer.documentNumber}
                {data.issuer.rut ? `  ·  ${data.issuer.rut}` : ''}
              </Text>
            ) : null}
            {data.issuer.phone || data.issuer.email ? (
              <Text style={styles.mutedLine}>
                {[data.issuer.phone, data.issuer.email].filter(Boolean).join('  ·  ')}
              </Text>
            ) : null}
            {data.issuer.address ? (
              <Text style={styles.mutedLine}>
                {[data.issuer.address, data.issuer.city].filter(Boolean).join(' — ')}
              </Text>
            ) : null}
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>
            {data.showBranding
              ? 'Cuenta de cobro generada con JuanDRSoft · juandrsoft.com/herramientas/cuenta-de-cobro'
              : data.issuer.fullName || ''}
          </Text>
          <Text
            style={styles.footerText}
            render={({ pageNumber, totalPages }) => `Página ${pageNumber} de ${totalPages}`}
          />
        </View>
      </Page>
    </Document>
  )
}
