import { Document, Page, StyleSheet, Text, View, renderToBuffer } from "@react-pdf/renderer";
import type { ReactNode } from "react";
import type { Project } from "@/types/project";

const styles = StyleSheet.create({
  page: { padding: 42, fontSize: 10, color: "#201B14", lineHeight: 1.45 },
  cover: { backgroundColor: "#F7F2EA" },
  brand: { color: "#0D6E6F", fontSize: 14, marginBottom: 22 },
  title: { color: "#095557", fontSize: 27, marginBottom: 12 },
  subtitle: { fontSize: 12, marginBottom: 8 },
  section: { marginTop: 16 },
  h2: { color: "#0D6E6F", fontSize: 15, marginBottom: 8 },
  h3: { color: "#095557", fontSize: 12, marginBottom: 5 },
  table: { borderWidth: 1, borderColor: "#D8CCBD", marginTop: 8 },
  row: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: "#D8CCBD" },
  cell: { flex: 1, padding: 6 },
  headerCell: { flex: 1, padding: 6, backgroundColor: "#EFE6D9", color: "#095557" }
});

function Paragraph({ children }: { children: ReactNode }) {
  return <Text style={{ marginBottom: 4 }}>{children}</Text>;
}

export function ProjectPdfDocument({ project }: { project: Partial<Project> }) {
  return (
    <Document>
      <Page size="A4" style={[styles.page, styles.cover]}>
        <Text style={styles.brand}>Progresa Caribe IA</Text>
        <Text style={styles.title}>{project.title || "Proyecto social comunitario"}</Text>
        <Text style={styles.subtitle}>Documento de formulación de proyecto social</Text>
        <Text>Territorio: {project.territory || project.problem?.territory || "Por definir"}</Text>
        <Text>Categorías: {project.category?.join(", ") || "Por definir"}</Text>
      </Page>
      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.h2}>Resumen ejecutivo</Text>
          <Paragraph>{project.idea}</Paragraph>
        </View>
        <View style={styles.section}>
          <Text style={styles.h2}>Problema identificado</Text>
          <Paragraph>{project.problem?.description}</Paragraph>
          <Paragraph>Afecta a: {project.problem?.affectedPopulation}</Paragraph>
          <Paragraph>Causas: {project.problem?.causes}</Paragraph>
          <Paragraph>Consecuencias: {project.problem?.consequences}</Paragraph>
        </View>
        <View style={styles.section}>
          <Text style={styles.h2}>Población beneficiaria</Text>
          <Paragraph>Directa: {project.beneficiaries?.direct}</Paragraph>
          <Paragraph>Indirecta: {project.beneficiaries?.indirect}</Paragraph>
          <Paragraph>Caracterización: {project.beneficiaries?.characterization}</Paragraph>
        </View>
        <View style={styles.section}>
          <Text style={styles.h2}>Objetivos</Text>
          <Text style={styles.h3}>Objetivo general</Text>
          <Paragraph>{project.objectives?.general}</Paragraph>
          <Text style={styles.h3}>Objetivos específicos</Text>
          {project.objectives?.specific?.map((item) => <Paragraph key={item}>- {item}</Paragraph>)}
        </View>
      </Page>
      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.h2}>Actividades</Text>
          {project.activities?.map((group) => (
            <View key={group.objective} style={{ marginBottom: 8 }}>
              <Text style={styles.h3}>{group.objective}</Text>
              {group.activities.map((item) => (
                <Paragraph key={item}>- {item}</Paragraph>
              ))}
            </View>
          ))}
        </View>
        <View style={styles.section}>
          <Text style={styles.h2}>Cronograma</Text>
          <View style={styles.table}>
            <View style={styles.row}>
              <Text style={styles.headerCell}>Mes</Text>
              <Text style={styles.headerCell}>Actividades</Text>
            </View>
            {project.timeline?.map((item) => (
              <View style={styles.row} key={item.month}>
                <Text style={styles.cell}>{item.month}</Text>
                <Text style={styles.cell}>{item.activities}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.h2}>Presupuesto</Text>
          <View style={styles.table}>
            <View style={styles.row}>
              <Text style={styles.headerCell}>Rubro</Text>
              <Text style={styles.headerCell}>Descripción</Text>
              <Text style={styles.headerCell}>Total</Text>
            </View>
            {project.budget?.map((item) => (
              <View style={styles.row} key={`${item.category}-${item.description}`}>
                <Text style={styles.cell}>{item.category}</Text>
                <Text style={styles.cell}>{item.description}</Text>
                <Text style={styles.cell}>COP {Number(item.totalValue || 0).toLocaleString("es-CO")}</Text>
              </View>
            ))}
          </View>
        </View>
      </Page>
      <Page size="A4" style={styles.page}>
        <View style={styles.section}>
          <Text style={styles.h2}>Indicadores y metas</Text>
          {project.indicators?.map((item) => (
            <Paragraph key={item.indicator}>
              {item.indicator}: {item.goal} ({item.measurement})
            </Paragraph>
          ))}
        </View>
        <View style={styles.section}>
          <Text style={styles.h2}>Riesgos y mitigación</Text>
          {project.risks?.map((item) => (
            <Paragraph key={item.risk}>
              {item.risk}: {item.mitigation}
            </Paragraph>
          ))}
        </View>
        <View style={styles.section}>
          <Text style={styles.h2}>Aliados y financiación</Text>
          <Paragraph>Aliados: {project.allies?.join(", ")}</Paragraph>
          <Paragraph>Fuentes de financiación: {project.fundingSources?.join(", ")}</Paragraph>
        </View>
        <View style={styles.section}>
          <Text style={styles.h2}>Conclusión</Text>
          <Paragraph>Proyecto listo para gestión, mejora y presentación ante aliados o convocatorias.</Paragraph>
        </View>
      </Page>
    </Document>
  );
}

export async function generateProjectPdf(project: Partial<Project>) {
  return renderToBuffer(<ProjectPdfDocument project={project} />);
}
