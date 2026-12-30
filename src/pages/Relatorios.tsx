import { useEffect, useMemo, useState } from 'react';
import type React from 'react';
import { ModulePage } from '@/components/ModulePage';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PreviewModal } from '@/components/ui/PreviewModal';
import type { FiltrosRelatorioState } from '@/pages/relatorios/components/Filtros/FiltrosRelatorio';
import { DreTable } from '@/pages/relatorios/components/Tabelas/DreTable';
import { ReportHeader } from '@/pages/relatorios/components/ReportHeader';
import { ExportMenu } from '@/pages/relatorios/components/ExportMenu';
import { PreviewDocument } from '@/pages/relatorios/components/PreviewDocument';
import { RelatorioCatalogo } from '@/pages/relatorios/components/RelatorioCatalogo';
import { RelatorioKpiGrid } from '@/pages/relatorios/components/RelatorioKpiGrid';
import { RelatorioFiltrosBar } from '@/pages/relatorios/components/RelatorioFiltrosBar';
import { RelatorioMobileToolbar } from '@/pages/relatorios/components/RelatorioMobileToolbar';
import { RelatorioBody } from '@/pages/relatorios/components/RelatorioBody';
import { RelatorioHeaderActions } from '@/pages/relatorios/components/RelatorioHeaderActions';
import { useRelatorio } from '@/pages/relatorios/hooks/useRelatorio';
import {
  useRelatoriosFiltrosData,
  useSelectedRefLabels,
} from '@/pages/relatorios/hooks/useRelatoriosFiltrosData';
import { useRelatoriosFavoritos } from '@/hooks/useRelatoriosFavoritos';
import { useRelatorioUrlState } from '@/pages/relatorios/hooks/useRelatorioUrlState';
import { useDataTablePrefs } from '@/hooks/useDataTablePrefs';
import { useRelatorioDensity } from '@/pages/relatorios/hooks/useRelatorioDensity';
import { useRelatorioExport } from '@/pages/relatorios/hooks/useRelatorioExport';
import { useActiveFilterChips } from '@/pages/relatorios/hooks/useActiveFilterChips';
import { useRelatorioDrillDown } from '@/pages/relatorios/hooks/useRelatorioDrillDown';
import { useRelatorioLayout } from '@/pages/relatorios/hooks/useRelatorioLayout';
import { useRelatorioRecentes } from '@/pages/relatorios/hooks/useRelatorioRecentes';
import { RowActionsMenu } from '@/pages/relatorios/components/RowActionsMenu';
import { useIsMobile } from '@/hooks/use-mobile';
import { Hash } from 'lucide-react';
import { filtrarPorStatus, sortarRows } from '@/utils/relatorios';
import { reportConfigs, reportCategoryMeta, reportRuntimeSemantics, resolveReportView } from '@/config/relatoriosConfig';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatCurrency, formatNumber, formatDate } from '@/lib/format';
import { buildKpiCards, deriveMobileTableProps } from '@/services/relatorios/lib/derivations';
import { carregarRelatorio, type TipoRelatorio } from '@/services/relatorios.service';
import { formatReportCell } from '@/services/relatorios/lib/formatCell';
import type { DreRow } from '@/types/relatorios';
import { badgeVariantFromKind } from '@/lib/relatoriosBadges';
import { toast } from 'sonner';
import { logger } from "@/lib/logger";
import { toLocalISODate } from "@/lib/dateUtils";

function buildDreDateRange(state: FiltrosRelatorioState, dataInicio: string, dataFim: string) {
  if (state.dreCompetencia === 'personalizado') return { dataInicio, dataFim };
  const now = new Date();
  if (state.dreCompetencia === 'mes') {
    const [y, m] = state.dreMes.split('-').map(Number);
    return { dataInicio: `${y}-${String(m).padStart(2, '0')}-01`, dataFim: toLocalISODate(new Date(y, m, 0)) };
  }
  if (state.dreCompetencia === 'trimestre') {
    const q = Math.floor(now.getMonth() / 3);
    return { dataInicio: toLocalISODate(new Date(now.getFullYear(), q * 3, 1)), dataFim: toLocalISODate(new Date(now.getFullYear(), q * 3 + 3, 0)) };
  }
  return { dataInicio: `${now.getFullYear()}-01-01`, dataFim: `${now.getFullYear()}-12-31` };
}

export default function Relatorios() {
  const {
    tipo,
    dataInicio,
    dataFim,
    filtrosState,
    searchParams,
    setSearchParams,
    setDataInicio,
    setDataFim,
    setPeriodo,
    setFiltrosState,
    updateParams,
  } = useRelatorioUrlState();

  // 8.6.3 — `hiddenColumns` persistido por `tipo` via useDataTablePrefs (cross-device).
  const moduleKey = tipo ? `relatorios-${tipo}` : undefined;
  const { hiddenKeys, setHiddenKeys } = useDataTablePrefs(moduleKey, []);
  const hiddenColumns = hiddenKeys;
  const setHiddenColumns = (next: string[] | ((prev: string[]) => string[])) => {
    const value = typeof next === 'function' ? (next as (p: string[]) => string[])(hiddenKeys) : next;
    void setHiddenKeys(value);
  };
  const [previewOpen, setPreviewOpen] = useState(false);
  const [filtersSheetOpen, setFiltersSheetOpen] = useState(false);
  const [tableExpanded, setTableExpanded] = useState(false);

  const isMobile = useIsMobile();

  const { compactDensity, setCompactDensity } = useRelatorioDensity();

  const { favoritos, salvar: salvarFavorito, remover: removerFavorito, isNearLimit, maxFavoritos } = useRelatoriosFavoritos();

  const { layout, toggleLayout } = useRelatorioLayout();
  const { recentes, registrar: registrarRecente } = useRelatorioRecentes();

  const { grupos, empresaConfig, limits } = useRelatoriosFiltrosData();
  // Resolve labels apenas para os ids selecionados (sem pré-carregar listas inteiras).
  const { clientes, fornecedores } = useSelectedRefLabels(
    filtrosState.clienteIds,
    filtrosState.fornecedorIds,
  );

  const { getRowActions, navigateAction, hasActions } = useRelatorioDrillDown(tipo as TipoRelatorio | undefined);

  const filtros = useMemo(() => {
    if (tipo === 'dre') {
      return { ...buildDreDateRange(filtrosState, dataInicio, dataFim), dreModo: filtrosState.dreModo };
    }
    return {
      dataInicio: dataInicio || undefined,
      dataFim: dataFim || undefined,
      clienteIds: filtrosState.clienteIds.length ? filtrosState.clienteIds : undefined,
      fornecedorIds: filtrosState.fornecedorIds.length ? filtrosState.fornecedorIds : undefined,
      grupoProdutoIds: filtrosState.grupoIds.length ? filtrosState.grupoIds : undefined,
      tiposFinanceiros: filtrosState.tipos.length ? filtrosState.tipos : undefined,
      tipos: filtrosState.tipos.length ? filtrosState.tipos : undefined,
    };
  }, [tipo, dataInicio, dataFim, filtrosState]);

  const { data: resultado, isLoading, isError, isFetching, refetch, dataUpdatedAt } = useRelatorio(tipo, filtros);

  const reportMeta = resultado?.meta;
  const isQtyReport = reportMeta?.valueNature === 'quantidade';
  const isDreReport = reportMeta?.kind === 'dre';
  const selectedMeta = tipo ? reportConfigs[tipo as TipoRelatorio] : undefined;
  // Visão ativa (?vs=). A primeira visão do config usa `rows`; as demais, `views[key]`.
  const activeView = resolveReportView(selectedMeta, searchParams.get('vs'));
  const isDefaultView = !activeView || activeView.key === selectedMeta?.views?.[0]?.key;
  const rows = useMemo(
    () => ((isDefaultView ? resultado?.rows : resultado?.views?.[activeView.key]) ?? []) as Record<string, unknown>[],
    [isDefaultView, activeView?.key, resultado?.rows, resultado?.views],
  );
  const viewColumns = activeView?.columns ?? selectedMeta?.columns;

  const semantics = tipo ? reportRuntimeSemantics[tipo as TipoRelatorio] : undefined;
  const filteredRows = useMemo(
    () => filtrarPorStatus(rows, filtrosState.statusFiltro, { statusField: semantics?.statusField }),
    [rows, filtrosState.statusFiltro, semantics?.statusField],
  );
  const sortedRows = useMemo(
    () => sortarRows(filteredRows, filtrosState.agrupamento, { statusField: semantics?.statusField, valueSortField: semantics?.valueSortField, dateSortField: semantics?.dateSortField }),
    [filteredRows, filtrosState.agrupamento, semantics?.statusField, semantics?.valueSortField, semantics?.dateSortField],
  );

  // 8.5.5 — Em mobile, abre a tabela automaticamente para resultados pequenos (≤15 linhas).
  // Mantém o estado controlado pelo usuário a partir do primeiro toggle manual.
  useEffect(() => {
    if (!isMobile) return;
    if (isLoading || isError) return;
    if (sortedRows.length > 0 && sortedRows.length <= 15) {
      setTableExpanded(true);
    }
  }, [isMobile, isLoading, isError, sortedRows.length, tipo]);

  // 9.5 — A-03: derivações puras movidas para `services/relatorios/lib/derivations`.
  const kpiData = useMemo(() => buildKpiCards(resultado, tipo as TipoRelatorio | ''), [resultado, tipo]);
  const kpiCards = useMemo(
    () => kpiData.map((k) => ({ title: k.title, value: k.value, icon: Hash, variation: k.variation, variant: k.variant })),
    [kpiData],
  );

  const columns = useMemo(() => {
    if (!sortedRows.length || !tipo) return [];
    const rowKeys = Object.keys(sortedRows[0]);
    const colDefs = (viewColumns ?? rowKeys.map((k) => ({ key: k, label: k }))).filter((c) => rowKeys.includes(c.key));
    return colDefs.map((colDef) => ({
      key: colDef.key,
      label: colDef.label,
      render: (item: Record<string, unknown>): React.ReactNode => {
        const raw = item[colDef.key];
        const fmt = (colDef as { format?: string }).format;
        const isBadgeKey = fmt === 'badge' || ['criticidade', 'faixa', 'classe'].includes(colDef.key)
          || colDef.key.toLowerCase().includes('status') || colDef.key.toLowerCase().includes('situacao');
        if (isBadgeKey && typeof raw === 'string' && raw !== '-') {
          // Prefer structured *Kind field exposed by the service layer.
          const kindKey =
            colDef.key === 'criticidade' ? 'criticidadeKind' :
            colDef.key === 'faixa' ? 'faixaKind' :
            colDef.key === 'classe' ? 'classeKind' :
            colDef.key === 'tipo' ? 'tipoKind' :
            'statusKind';
          const kind = item[kindKey] as string | undefined;
          // Canonical path: every loader populates `*Kind` (statusMap.ts).
          // If a future loader forgets it, the badge falls back to neutral
          // `secondary` and we warn loudly in dev so the gap is fixed at the
          // source instead of being papered over by a text heuristic.
          if (!kind && import.meta.env.DEV) {
            // eslint-disable-next-line no-console
            logger.warn(`[Relatorios] Row missing "${kindKey}" for column "${colDef.key}" in report "${tipo}". Loader must populate the *Kind field via statusMap.`);
          }
          const variant = kind
            ? badgeVariantFromKind(kind as Parameters<typeof badgeVariantFromKind>[0])
            : 'secondary';
          return <Badge variant={variant}>{raw}</Badge>;
        }
        return formatReportCell(raw, colDef.key, {
          format: fmt,
          isQuantityReport: isQtyReport,
          mode: 'display',
        }) as React.ReactNode;
      },
    }));
  }, [sortedRows, isQtyReport, tipo, viewColumns]);

  const visibleColumns = useMemo(() => columns.filter((c) => !hiddenColumns.includes(c.key)), [columns, hiddenColumns]);

  // 9.5 — A-03: deriva mobile props a partir de helper compartilhado.
  const mobileTableProps = useMemo(
    () => deriveMobileTableProps(visibleColumns, semantics?.statusField) as Record<string, unknown>,
    [visibleColumns, semantics?.statusField],
  );

  // Coluna virtual de ações (drill-down). Só é anexada quando há pelo menos
  // uma ação navegável declarada para o relatório atual.
  const visibleColumnsWithActions = useMemo(() => {
    if (!hasActions) return visibleColumns;
    return [
      ...visibleColumns,
      {
        key: '__actions__',
        label: 'Ações',
        render: (item: Record<string, unknown>): React.ReactNode => (
          <RowActionsMenu actions={getRowActions(item)} onSelect={navigateAction} />
        ),
      },
    ];
  }, [visibleColumns, hasActions, getRowActions, navigateAction]);

  // onRowClick: dispara ação primária quando há exatamente uma disponível,
  // caso contrário não faz nada (usuário usa o menu para escolher).
  const handleRowClick = useMemo(() => {
    if (!hasActions) return undefined;
    return (row: Record<string, unknown>) => {
      const actions = getRowActions(row);
      if (actions.length === 1) navigateAction(actions[0]);
    };
  }, [hasActions, getRowActions, navigateAction]);

  const handleSelectTipo = (next: TipoRelatorio) => {
    // 8.6.3 — Não limpar `hiddenColumns`: cada `tipo` tem suas próprias preferências persistidas.
    registrarRecente(next);
    setSearchParams({ tipo: next });
  };

  const {
    isExporting,
    exportColumnDefs,
    handleExportCsv,
    handleExportPdf,
    handleExportXlsx,
    handleExportXmlZip,
    xmlZipCount,
    PDF_ROW_LIMIT,
    isLikelyTruncated,
    confirmDialogs,
  } = useRelatorioExport({
    tipo,
    resultado,
    sortedRows,
    visibleColumns,
    columnDefs: viewColumns,
    empresaConfig,
    dataInicio,
    dataFim,
    obterLinhasPdfFinanceiro: tipo === 'financeiro' ? async () => {
      const atual = await carregarRelatorio('financeiro', filtros);
      const filtradas = filtrarPorStatus(atual.rows, filtrosState.statusFiltro, { statusField: semantics?.statusField });
      return sortarRows(filtradas, filtrosState.agrupamento, { statusField: semantics?.statusField, valueSortField: semantics?.valueSortField, dateSortField: semantics?.dateSortField });
    } : undefined,
  });

  const handleChartDrillDown = (point: { name: string; value: number }) => {
    if (!tipo) return;
    const drillMap: Partial<Record<TipoRelatorio, TipoRelatorio>> = {
      vendas: 'vendas_cliente',
      faturamento: 'vendas_cliente',
      compras: 'compras_fornecedor',
      curva_abc: 'margem_produtos',
    };
    const target = drillMap[tipo as TipoRelatorio];
    if (target) {
      const next = new URLSearchParams({ tipo: target });
      if (dataInicio) next.set('di', dataInicio);
      if (dataFim) next.set('df', dataFim);
      setSearchParams(next);
    } else {
      const formattedValue = isQtyReport ? formatNumber(point.value) : formatCurrency(point.value);
      toast.info(`Detalhes: ${point.name} — ${formattedValue}`, { duration: 3000 });
    }
  };

  const periodoLabel = dataInicio || dataFim
    ? `${dataInicio ? formatDate(dataInicio) : '—'} a ${dataFim ? formatDate(dataFim) : '—'}`
    : new Date().toLocaleDateString('pt-BR');

  const categoryMeta = selectedMeta ? reportCategoryMeta[selectedMeta.category] : undefined;
  const showEmpty = !isLoading && !isError && sortedRows.length === 0;
  const hasExportableData = sortedRows.length > 0;
  const hasLocalFiltersApplied = rows.length !== sortedRows.length;

  const activeFilterChips = useActiveFilterChips({
    filtrosState,
    dataInicio,
    dataFim,
    clientes,
    fornecedores,
    grupos,
    selectedMeta,
    semantics,
    setFiltrosState,
    updateParams,
  });

  const handleClearAllFilters = () => {
    // Mantém o tipo de relatório, limpa o restante.
    setSearchParams({ tipo });
  };

  const footerCols = (viewColumns ?? []).filter((c) => c.footerTotal);

  const activeFiltersCount = activeFilterChips.length;

  // ── Header secondary actions (Atualizar + Salvar/Carregar favoritos) ─────
  // 9.5 — D-01: extraído para `RelatorioHeaderActions`.
  const headerActions = (
    <RelatorioHeaderActions
      isLoading={isLoading}
      onRefetch={() => refetch()}
      favoritos={favoritos}
      onSalvar={async (name) => {
        const r = await salvarFavorito(name, searchParams);
        return !!r;
      }}
      onAplicar={(params) => setSearchParams(new URLSearchParams(params))}
      onRemover={removerFavorito}
      isNearLimit={isNearLimit}
      maxFavoritos={maxFavoritos}
    />
  );

  return (
    <>
      <ModulePage title="Relatórios" subtitle="Análises gerenciais, exportações e visão consolidada por módulo.">
        <div className="space-y-6">

          {/* ── Report selector ── */}
          {!tipo && <RelatorioCatalogo onSelect={handleSelectTipo} recentes={recentes} />}

          {/* ── Active report ── */}
          {!!tipo && selectedMeta && (
            <>
              <ReportHeader
                categoryLabel={categoryMeta?.title}
                categoryIcon={categoryMeta?.icon}
                title={selectedMeta.title}
                description={selectedMeta.objective}
                periodLabel={periodoLabel}
                periodAxisLabel={semantics?.periodAxisLabel}
                recordCount={sortedRows.length}
                updatedAt={dataUpdatedAt}
                isRefreshing={isFetching && !isLoading}
                dreRegime={isDreReport ? filtrosState.dreModo : undefined}
                onBack={() => setSearchParams({})}
                actions={headerActions}
              />

              {/* KPIs + banners de truncamento/divergência */}
              <RelatorioKpiGrid
                cards={kpiCards}
                compactDensity={compactDensity}
                hasLocalFiltersApplied={hasLocalFiltersApplied}
                rowsCount={rows.length}
                visibleCount={sortedRows.length}
                isLikelyTruncated={isLikelyTruncated}
              />

              {/* ── Filtros + ações (desktop expandido) ── */}
              <RelatorioFiltrosBar
                selectedMeta={selectedMeta}
                reportMeta={reportMeta}
                semantics={semantics}
                isDreReport={isDreReport}
                dataInicio={dataInicio}
                dataFim={dataFim}
                setDataInicio={setDataInicio}
                setDataFim={setDataFim}
                setPeriodo={setPeriodo}
                filtrosState={filtrosState}
                setFiltrosState={setFiltrosState}
                clientes={clientes}
                fornecedores={fornecedores}
                grupos={grupos}
                limits={limits}
                columns={columns}
                visibleColumnsCount={columns.length - hiddenColumns.length}
                hiddenColumns={hiddenColumns}
                setHiddenColumns={setHiddenColumns}
                compactDensity={compactDensity}
                setCompactDensity={setCompactDensity}
                onPreview={() => setPreviewOpen(true)}
                hasExportableData={hasExportableData}
                layout={layout}
                onToggleLayout={toggleLayout}
                activeFiltersCount={activeFilterChips.length}
                exportMenu={
                  <ExportMenu
                    recordCount={sortedRows.length}
                    columnCount={visibleColumns.length}
                    disabled={!hasExportableData}
                    loading={isExporting}
                    pdfRowLimitHint={PDF_ROW_LIMIT}
                    onExportPdf={handleExportPdf}
                    onExportExcel={handleExportXlsx}
                    onExportCsv={handleExportCsv}
                    onExportXmlZip={tipo === 'xmls_arquivados' ? handleExportXmlZip : undefined}
                    xmlZipCount={tipo === 'xmls_arquivados' ? xmlZipCount : undefined}
                  />
                }
              />

              <RelatorioMobileToolbar
                filtersSheetOpen={filtersSheetOpen}
                setFiltersSheetOpen={setFiltersSheetOpen}
                activeFiltersCount={activeFiltersCount}
                selectedMeta={selectedMeta}
                reportMeta={reportMeta}
                semantics={semantics}
                isDreReport={isDreReport}
                dataInicio={dataInicio}
                dataFim={dataFim}
                setDataInicio={setDataInicio}
                setDataFim={setDataFim}
                setPeriodo={setPeriodo}
                filtrosState={filtrosState}
                setFiltrosState={setFiltrosState}
                clientes={clientes}
                fornecedores={fornecedores}
                grupos={grupos}
                limits={limits}
                onClearAllFilters={handleClearAllFilters}
                onRefetch={() => refetch()}
                isLoading={isLoading}
                exportMenu={
                  <ExportMenu
                    recordCount={hasExportableData ? sortedRows.length : undefined}
                    columnCount={visibleColumns.length}
                    disabled={!hasExportableData}
                    loading={isExporting}
                    pdfRowLimitHint={PDF_ROW_LIMIT}
                    onExportPdf={handleExportPdf}
                    onExportExcel={handleExportXlsx}
                    onExportCsv={handleExportCsv}
                    onExportXmlZip={tipo === 'xmls_arquivados' ? handleExportXmlZip : undefined}
                    xmlZipCount={tipo === 'xmls_arquivados' ? xmlZipCount : undefined}
                  />
                }
              />

              {selectedMeta.views && activeView && (
                <Tabs
                  value={activeView.key}
                  onValueChange={(v) => updateParams({ vs: v === selectedMeta.views?.[0]?.key ? undefined : v })}
                >
                  <TabsList>
                    {selectedMeta.views.map((v) => (
                      <TabsTrigger key={v.key} value={v.key}>{v.label}</TabsTrigger>
                    ))}
                  </TabsList>
                </Tabs>
              )}

              <RelatorioBody
                isMobile={isMobile}
                isLoading={isLoading}
                isError={isError}
                isDreReport={!!isDreReport}
                isQtyReport={!!isQtyReport}
                resultado={resultado}
                selectedMeta={selectedMeta}
                semantics={semantics}
                sortedRows={sortedRows}
                rows={rows}
                hasLocalFiltersApplied={hasLocalFiltersApplied}
                hasExportableData={hasExportableData}
                showEmpty={showEmpty}
                visibleColumns={visibleColumns}
                visibleColumnsWithActions={visibleColumnsWithActions}
                mobileTableProps={mobileTableProps}
                handleRowClick={handleRowClick}
                tipo={tipo as string}
                footerCols={footerCols}
                activeFilterChips={activeFilterChips}
                handleClearAllFilters={handleClearAllFilters}
                handleChartDrillDown={handleChartDrillDown}
                tableExpanded={tableExpanded}
                setTableExpanded={setTableExpanded}
                isExporting={isExporting}
                PDF_ROW_LIMIT={PDF_ROW_LIMIT}
                handleExportPdf={handleExportPdf}
                handleExportXlsx={handleExportXlsx}
                handleExportCsv={handleExportCsv}
                handleExportXmlZip={tipo === 'xmls_arquivados' ? handleExportXmlZip : undefined}
                xmlZipCount={tipo === 'xmls_arquivados' ? xmlZipCount : undefined}
                layout={layout}
              />
            </>
          )}
        </div>
      </ModulePage>
      {confirmDialogs}

      <PreviewModal
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title={`${resultado?.title || 'Relatório'} — Pré-visualização`}
        primaryAction={
          <ExportMenu
            recordCount={sortedRows.length}
            columnCount={visibleColumns.length}
            disabled={!hasExportableData}
            loading={isExporting}
            pdfRowLimitHint={PDF_ROW_LIMIT}
            onExportPdf={handleExportPdf}
            onExportExcel={handleExportXlsx}
            onExportCsv={handleExportCsv}
            onExportXmlZip={tipo === 'xmls_arquivados' ? handleExportXmlZip : undefined}
            xmlZipCount={tipo === 'xmls_arquivados' ? xmlZipCount : undefined}
          />
        }
      >
        <PreviewDocument
          empresa={empresaConfig}
          reportTitle={resultado?.title || 'Relatório'}
          reportSubtitle={resultado?.subtitle}
          periodLabel={periodoLabel}
          kpis={kpiCards.map((k) => ({ title: k.title, value: k.value }))}
          columns={visibleColumns.map((c) => ({ key: c.key, label: c.label }))}
          rows={sortedRows}
          isQuantityReport={isQtyReport}
          footerCols={footerCols}
          customBody={isDreReport ? <DreTable rows={sortedRows as unknown as DreRow[]} /> : undefined}
          isTruncated={!isDreReport && sortedRows.length > PDF_ROW_LIMIT}
          totalRowsOriginal={sortedRows.length}
          pdfRowLimit={PDF_ROW_LIMIT}
        />
      </PreviewModal>
    </>
  );
}
