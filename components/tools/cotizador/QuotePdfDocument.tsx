import { Document, Image, Page, StyleSheet, Text, View } from '@react-pdf/renderer'
import { calculateQuoteTotals, formatCurrency, formatDateSpanish } from '@/lib/quote'
import { QuoteData } from '@/types/tools'

interface QuotePdfDocumentProps {
  data: QuoteData
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#FFFFFF',
    color: '#0F172A',
    fontFamily: 'Helvetica',
    fontSize: 9.5,
    paddingTop: 34,
    paddingBottom: 56,
    paddingHorizontal: 38
  },
  topAccentBar: {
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
    marginBottom: 22,
    gap: 16
  },
  brandBlock: {
    maxWidth: '58%'
  },
  logo: {
    maxWidth: 140,
    maxHeight: 54,
    objectFit: 'contain',
    marginBottom: 8
  },
  issuerName: {
    fontSize: 15,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A',
    marginBottom: 3
  },
  mutedLine: {
    fontSize: 8.5,
    color: '#475569',
    lineHeight: 1.4
  },
  quoteMetaBox: {
    alignItems: 'flex-end',
    maxWidth: '40%'
  },
  quoteBadge: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 3
  },
  quoteNumber: {
    fontSize: 17,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A',
    marginBottom: 6
  },
  metaGrid: {
    alignItems: 'flex-end'
  },
  metaText: {
    fontSize: 8.5,
    color: '#475569',
    marginBottom: 2
  },
  metaStrong: {
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A'
  },
  titleStrip: {
    backgroundColor: '#F8FAFC',
    borderLeftWidth: 3,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
    borderRadius: 3
  },
  titleStripLabel: {
    fontSize: 7.5,
    fontFamily: 'Helvetica-Bold',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: '#64748B',
    marginBottom: 2
  },
  titleStripText: {
    fontSize: 11,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A'
  },
  clientCard: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 6,
    padding: 12,
    marginBottom: 18
  },
  sectionLabel: {
    fontSize: 7.5,
    fontFamily: 'Helvetica-Bold',
    textTransform: 'uppercase',
    letterSpacing: 0.9,
    color: '#64748B',
    marginBottom: 5
  },
  clientName: {
    fontSize: 11.5,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A',
    marginBottom: 3
  },
  clientMetaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12
  },
  table: {
    width: '100%',
    marginBottom: 16
  },
  tableHeader: {
    flexDirection: 'row',
    borderRadius: 4,
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginBottom: 4
  },
  thText: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#FFFFFF',
    textTransform: 'uppercase',
    letterSpacing: 0.5
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingVertical: 8,
    paddingHorizontal: 10,
    alignItems: 'flex-start'
  },
  tableRowAlt: {
    backgroundColor: '#F8FAFC'
  },
  colDesc: { width: '50%', paddingRight: 8 },
  colQty: { width: '12%', textAlign: 'right', paddingRight: 8 },
  colUnit: { width: '19%', textAlign: 'right', paddingRight: 8 },
  colTotal: { width: '19%', textAlign: 'right' },
  itemTitle: {
    fontSize: 9.5,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A'
  },
  itemDetails: {
    fontSize: 8.2,
    color: '#64748B',
    marginTop: 2,
    lineHeight: 1.35
  },
  cellNumber: {
    fontSize: 9,
    color: '#334155'
  },
  cellTotal: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A'
  },
  summaryWrapper: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 4,
    marginBottom: 18
  },
  summaryBox: {
    width: '46%',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 6,
    padding: 12,
    backgroundColor: '#F8FAFC'
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5
  },
  summaryLabel: {
    fontSize: 9,
    color: '#475569'
  },
  summaryValue: {
    fontSize: 9,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A'
  },
  summaryDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#CBD5E1',
    marginVertical: 6
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2
  },
  totalLabel: {
    fontSize: 10.5,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A'
  },
  totalValue: {
    fontSize: 13,
    fontFamily: 'Helvetica-Bold'
  },
  notesGrid: {
    gap: 10
  },
  noteCard: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 6,
    padding: 10
  },
  noteBody: {
    fontSize: 8.5,
    color: '#334155',
    lineHeight: 1.45
  },
  footer: {
    position: 'absolute',
    bottom: 20,
    left: 38,
    right: 38,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  footerText: {
    fontSize: 7.5,
    color: '#94A3B8'
  }
})

export default function QuotePdfDocument({ data }: QuotePdfDocumentProps) {
  const totals = calculateQuoteTotals(data)
  const accent = /^#[0-9a-fA-F]{6}$/.test(data.accentColor) ? data.accentColor : '#2563EB'

  return (
    <Document
      title={`Cotización ${data.number || ''}`.trim()}
      author={data.issuer.name || 'JuanDRSoft Cotizador'}
      subject={data.title || 'Cotización Comercial'}
    >
      <Page size="A4" style={styles.page}>
        <View style={[styles.topAccentBar, { backgroundColor: accent }]} fixed />

        {/* Encabezado Emisor + Metadatos */}
        <View style={styles.headerRow}>
          <View style={styles.brandBlock}>
            {data.logoDataUrl ? (
              // eslint-disable-next-line jsx-a11y/alt-text
              <Image src={data.logoDataUrl} style={styles.logo} />
            ) : null}
            <Text style={styles.issuerName}>
              {data.issuer.name || 'Nombre de tu empresa'}
            </Text>
            {data.issuer.taxId ? <Text style={styles.mutedLine}>{data.issuer.taxId}</Text> : null}
            {data.issuer.address ? (
              <Text style={styles.mutedLine}>{data.issuer.address}</Text>
            ) : null}
            {data.issuer.email || data.issuer.phone ? (
              <Text style={styles.mutedLine}>
                {[data.issuer.email, data.issuer.phone].filter(Boolean).join('  ·  ')}
              </Text>
            ) : null}
            {data.issuer.website ? (
              <Text style={styles.mutedLine}>{data.issuer.website}</Text>
            ) : null}
          </View>

          <View style={styles.quoteMetaBox}>
            <Text style={[styles.quoteBadge, { color: accent }]}>Cotización</Text>
            <Text style={styles.quoteNumber}>{data.number || 'COT-001'}</Text>
            <View style={styles.metaGrid}>
              <Text style={styles.metaText}>
                Emisión:{' '}
                <Text style={styles.metaStrong}>{formatDateSpanish(data.issueDate)}</Text>
              </Text>
              {data.validUntil ? (
                <Text style={styles.metaText}>
                  Válida hasta:{' '}
                  <Text style={styles.metaStrong}>{formatDateSpanish(data.validUntil)}</Text>
                </Text>
              ) : null}
              <Text style={styles.metaText}>
                Moneda: <Text style={styles.metaStrong}>{data.currency}</Text>
              </Text>
            </View>
          </View>
        </View>

        {/* Título / Asunto */}
        {data.title ? (
          <View style={[styles.titleStrip, { borderLeftColor: accent }]}>
            <Text style={styles.titleStripLabel}>Asunto / Referencia</Text>
            <Text style={styles.titleStripText}>{data.title}</Text>
          </View>
        ) : null}

        {/* Cliente */}
        <View style={styles.clientCard}>
          <Text style={styles.sectionLabel}>Cotización preparada para</Text>
          <Text style={styles.clientName}>{data.client.name || 'Cliente'}</Text>
          <View style={styles.clientMetaRow}>
            {data.client.taxId ? <Text style={styles.mutedLine}>{data.client.taxId}</Text> : null}
            {data.client.email ? <Text style={styles.mutedLine}>{data.client.email}</Text> : null}
            {data.client.phone ? <Text style={styles.mutedLine}>{data.client.phone}</Text> : null}
          </View>
          {data.client.address ? (
            <Text style={[styles.mutedLine, { marginTop: 2 }]}>{data.client.address}</Text>
          ) : null}
        </View>

        {/* Tabla de ítems */}
        <View style={styles.table}>
          <View style={[styles.tableHeader, { backgroundColor: accent }]} fixed>
            <Text style={[styles.thText, styles.colDesc]}>Descripción</Text>
            <Text style={[styles.thText, styles.colQty]}>Cant.</Text>
            <Text style={[styles.thText, styles.colUnit]}>Valor Unit.</Text>
            <Text style={[styles.thText, styles.colTotal]}>Total</Text>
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
                  <Text style={styles.itemTitle}>{item.description || 'Ítem sin descripción'}</Text>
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
        <View style={styles.summaryWrapper} wrap={false}>
          <View style={styles.summaryBox}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>
                {formatCurrency(totals.subtotal, data.currency)}
              </Text>
            </View>

            {totals.discountAmount > 0 ? (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>
                  Descuento
                  {data.discountType === 'percent' ? ` (${data.discountValue}%)` : ''}
                </Text>
                <Text style={[styles.summaryValue, { color: '#DC2626' }]}>
                  -{formatCurrency(totals.discountAmount, data.currency)}
                </Text>
              </View>
            ) : null}

            {data.taxRate > 0 ? (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>
                  {data.taxLabel || 'IVA'} ({data.taxRate}%)
                </Text>
                <Text style={styles.summaryValue}>
                  {formatCurrency(totals.taxAmount, data.currency)}
                </Text>
              </View>
            ) : null}

            <View style={styles.summaryDivider} />

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total ({data.currency})</Text>
              <Text style={[styles.totalValue, { color: accent }]}>
                {formatCurrency(totals.total, data.currency)}
              </Text>
            </View>
          </View>
        </View>

        {/* Condiciones de pago y notas */}
        {(data.paymentTerms || data.notes) && (
          <View style={styles.notesGrid} wrap={false}>
            {data.paymentTerms ? (
              <View style={styles.noteCard}>
                <Text style={styles.sectionLabel}>Condiciones de pago</Text>
                <Text style={styles.noteBody}>{data.paymentTerms}</Text>
              </View>
            ) : null}

            {data.notes ? (
              <View style={styles.noteCard}>
                <Text style={styles.sectionLabel}>Notas y términos</Text>
                <Text style={styles.noteBody}>{data.notes}</Text>
              </View>
            ) : null}
          </View>
        )}

        {/* Pie de página */}
        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>
            {data.showBranding
              ? 'Cotización generada con JuanDRSoft · juandrsoft.com/herramientas/cotizador'
              : data.issuer.name || ''}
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
