import { Document, Page, StyleSheet, Text, View } from '@react-pdf/renderer'
import { formatDateSpanish, formatCurrency, getTodayIso } from '@/lib/quote'
import { calculateRoi, formatPaybackText } from '@/lib/roi'
import { RoiInputData } from '@/types/tools'

interface RoiReportPdfDocumentProps {
  input: RoiInputData
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: '#FFFFFF',
    color: '#0F172A',
    fontFamily: 'Helvetica',
    fontSize: 9.5,
    paddingTop: 34,
    paddingBottom: 52,
    paddingHorizontal: 38
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 6,
    backgroundColor: '#059669'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingBottom: 12,
    marginBottom: 16
  },
  badge: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#059669',
    letterSpacing: 1.3,
    textTransform: 'uppercase',
    marginBottom: 3
  },
  title: {
    fontSize: 16,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A'
  },
  subtitle: {
    fontSize: 9,
    color: '#475569',
    marginTop: 3
  },
  metaRight: {
    alignItems: 'flex-end'
  },
  metaLine: {
    fontSize: 8.5,
    color: '#475569',
    marginBottom: 2
  },
  bold: {
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A'
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16
  },
  kpiCard: {
    width: '48.8%',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 6,
    backgroundColor: '#F8FAFC',
    padding: 11
  },
  kpiCardAccent: {
    borderColor: '#A7F3D0',
    backgroundColor: '#ECFDF5'
  },
  kpiLabel: {
    fontSize: 7.5,
    fontFamily: 'Helvetica-Bold',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 0.7
  },
  kpiValue: {
    fontSize: 15,
    fontFamily: 'Helvetica-Bold',
    color: '#0F172A',
    marginTop: 4
  },
  kpiSub: {
    fontSize: 8,
    color: '#475569',
    marginTop: 2
  },
  sectionTitle: {
    fontSize: 8.5,
    fontFamily: 'Helvetica-Bold',
    textTransform: 'uppercase',
    letterSpacing: 0.9,
    color: '#059669',
    marginBottom: 6,
    marginTop: 6
  },
  table: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: 14
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#0F172A',
    paddingVertical: 7,
    paddingHorizontal: 10
  },
  th: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#FFFFFF',
    textTransform: 'uppercase'
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingVertical: 6.5,
    paddingHorizontal: 10
  },
  rowAlt: {
    backgroundColor: '#F8FAFC'
  },
  cellText: {
    fontSize: 8.5,
    color: '#334155'
  },
  ctaBox: {
    borderWidth: 1,
    borderColor: '#BFDBFE',
    backgroundColor: '#EFF6FF',
    borderRadius: 6,
    padding: 12,
    marginTop: 4
  },
  ctaTitle: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
    color: '#1E3A8A',
    marginBottom: 3
  },
  ctaText: {
    fontSize: 8.3,
    color: '#1E40AF',
    lineHeight: 1.4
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
    justifyContent: 'space-between'
  },
  footerText: {
    fontSize: 7.5,
    color: '#94A3B8'
  }
})

export default function RoiReportPdfDocument({ input }: RoiReportPdfDocumentProps) {
  const result = calculateRoi(input)
  const keyMonths = [0, 1, 3, 6, 9, 12]

  return (
    <Document
      title={`Reporte ROI - ${input.companyName || input.processName}`}
      author="JuanDRSoft"
      subject="Estimación Financiera de Automatización e IA"
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.topBar} fixed />

        {/* Encabezado */}
        <View style={styles.header}>
          <View style={{ maxWidth: '66%' }}>
            <Text style={styles.badge}>Caso de Negocio · Automatización e IA</Text>
            <Text style={styles.title}>
              {input.companyName
                ? `Estimación de ROI — ${input.companyName}`
                : 'Estimación de ROI para Automatización e IA'}
            </Text>
            <Text style={styles.subtitle}>
              Proceso evaluado: {input.processName || 'Automatización operativa'}
            </Text>
          </View>
          <View style={styles.metaRight}>
            <Text style={styles.metaLine}>
              Fecha: <Text style={styles.bold}>{formatDateSpanish(getTodayIso())}</Text>
            </Text>
            <Text style={styles.metaLine}>
              Moneda: <Text style={styles.bold}>{input.currency}</Text>
            </Text>
          </View>
        </View>

        {/* KPIs Ejecutivos */}
        <View style={styles.kpiGrid}>
          <View style={[styles.kpiCard, result.yearOneNetBenefit >= 0 ? styles.kpiCardAccent : {}]}>
            <Text style={styles.kpiLabel}>Beneficio Neto Año 1</Text>
            <Text
              style={[
                styles.kpiValue,
                { color: result.yearOneNetBenefit >= 0 ? '#047857' : '#BE123C' }
              ]}
            >
              {formatCurrency(result.yearOneNetBenefit, input.currency)}
            </Text>
            <Text style={styles.kpiSub}>
              Ahorro neto mensual: {formatCurrency(result.monthlyNetSavings, input.currency)}
            </Text>
          </View>

          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>ROI Estimado Año 1</Text>
            <Text style={styles.kpiValue}>{Math.round(result.yearOneRoiPercent)}%</Text>
            <Text style={styles.kpiSub}>
              Proyección neta a 3 años: {formatCurrency(result.threeYearNetBenefit, input.currency)}
            </Text>
          </View>

          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Tiempo de Recuperación (Payback)</Text>
            <Text style={styles.kpiValue}>{formatPaybackText(result.paybackMonths)}</Text>
            <Text style={styles.kpiSub}>
              Inversión inicial: {formatCurrency(input.initialInvestment, input.currency)}
            </Text>
          </View>

          <View style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>Capacidad Operativa Liberada</Text>
            <Text style={styles.kpiValue}>
              {Math.round(result.annualHoursSaved).toLocaleString('es-CO')} horas / año
            </Text>
            <Text style={styles.kpiSub}>
              Equivalente a {Math.round(result.workDaysSavedPerYear)} jornadas laborales de 8h
            </Text>
          </View>
        </View>

        {/* Supuestos del escenario */}
        <Text style={styles.sectionTitle}>1. Parámetros y supuestos del cálculo</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.th, { width: '62%' }]}>Variable operativa / financiera</Text>
            <Text style={[styles.th, { width: '38%', textAlign: 'right' }]}>Valor configurado</Text>
          </View>
          {[
            ['Personas involucradas en el proceso', `${input.peopleCount} personas`],
            ['Horas manuales por persona / semana', `${input.hoursPerPersonPerWeek} h/sem`],
            ['Costo por hora laboral', formatCurrency(input.hourlyCost, input.currency)],
            ['Porcentaje automatizable estimado', `${input.automationPercentage}%`],
            [
              'Costo mensual actual por errores / reprocesos',
              formatCurrency(input.monthlyErrorCost, input.currency)
            ],
            [
              'Costo anual actual del proceso manual',
              formatCurrency(result.annualCurrentCost, input.currency)
            ],
            [
              'Inversión inicial de implementación',
              formatCurrency(input.initialInvestment, input.currency)
            ],
            [
              'Costo mensual de operación (APIs, hosting, soporte)',
              formatCurrency(input.monthlyOperatingCost, input.currency)
            ]
          ].map(([label, val], idx) => (
            <View key={label} style={[styles.row, idx % 2 === 1 ? styles.rowAlt : {}]}>
              <Text style={[styles.cellText, { width: '62%' }]}>{label}</Text>
              <Text style={[styles.cellText, styles.bold, { width: '38%', textAlign: 'right' }]}>
                {val}
              </Text>
            </View>
          ))}
        </View>

        {/* Proyección de flujo acumulado */}
        <Text style={styles.sectionTitle}>2. Proyección de flujo financiero acumulado</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={[styles.th, { width: '19%' }]}>Horizonte</Text>
            <Text style={[styles.th, { width: '27%', textAlign: 'right' }]}>Ahorro Bruto Acum.</Text>
            <Text style={[styles.th, { width: '27%', textAlign: 'right' }]}>Inversión + OpEx</Text>
            <Text style={[styles.th, { width: '27%', textAlign: 'right' }]}>Flujo Neto Acum.</Text>
          </View>
          {keyMonths.map((m, idx) => {
            const point = result.monthlyTimeline[m]
            return (
              <View key={m} style={[styles.row, idx % 2 === 1 ? styles.rowAlt : {}]}>
                <Text style={[styles.cellText, styles.bold, { width: '19%' }]}>
                  {m === 0 ? 'Inicio (Mes 0)' : `Mes ${m}`}
                </Text>
                <Text style={[styles.cellText, { width: '27%', textAlign: 'right' }]}>
                  {formatCurrency(point.cumulativeSavings, input.currency)}
                </Text>
                <Text style={[styles.cellText, { width: '27%', textAlign: 'right' }]}>
                  {formatCurrency(point.cumulativeCost, input.currency)}
                </Text>
                <Text
                  style={[
                    styles.cellText,
                    styles.bold,
                    {
                      width: '27%',
                      textAlign: 'right',
                      color: point.cumulativeNet >= 0 ? '#047857' : '#BE123C'
                    }
                  ]}
                >
                  {formatCurrency(point.cumulativeNet, input.currency)}
                </Text>
              </View>
            )
          })}
        </View>

        {/* Nota de implementación */}
        <View style={styles.ctaBox}>
          <Text style={styles.ctaTitle}>Siguiente paso sugerido · Diagnóstico Técnico</Text>
          <Text style={styles.ctaText}>
            Esta simulación ofrece una estimación financiera base para toma de decisiones. En
            JuanDRSoft diseñamos y construimos automatizaciones con WhatsApp, n8n, agentes de IA y
            software a medida enfocados en retorno medible. Contacto: juandrsoft@gmail.com ·
            WhatsApp +57 314 587 3108 · juandrsoft.com
          </Text>
        </View>

        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>
            Reporte generado con JuanDRSoft · juandrsoft.com/herramientas/calculadora-roi-automatizacion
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
