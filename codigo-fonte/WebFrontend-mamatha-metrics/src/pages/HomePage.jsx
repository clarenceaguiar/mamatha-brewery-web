import React, { useEffect, useState, useMemo } from 'react';
import styles from './HomePage.module.css';
import { FiDollarSign, FiShoppingBag, FiTrendingUp } from 'react-icons/fi';
import { vendasService } from '../services/VendasService';
import insumosService from '../services/InsumosService';
import despesasService from '../services/DespesasService';

import TransacoesModal from '../components/HomePage/TransacoesModal';
import EstoqueModal from '../components/HomePage/EstoqueModal';

import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartDataLabels
);

const monthNames = [
  'Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
  'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'
];

const parseQtd = (qtd) => {
  return parseInt(String(qtd) || '0', 10) || 0;
}

const parseData = (dataStr) => {
  const data = new Date(dataStr);
  return new Date(data.getTime() + data.getTimezoneOffset() * 60000);
};

const parseCusto = (custo) => {
  return parseFloat(String(custo) || '0') || 0;
}


const HomePage = () => {
  const [faturamento, setFaturamento] = useState(0);
  const [variacao, setVariacao] = useState(0);

  const [totalDespesasKPI, setTotalDespesasKPI] = useState(0);
  const [variacaoDespesas, setVariacaoDespesas] = useState(0);

  const [vendasConcluidas, setVendasConcluidas] = useState({ total: 0, variacao: 0 });
  const [margemLucro, setMargemLucro] = useState({ valor: 0, variacao: 0 });

  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState({ labels: [], datasets: [] });

  const [todasTransacoes, setTodasTransacoes] = useState([]);
  const [transacoesRecentes, setTransacoesRecentes] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [alertaInsumos, setAlertaInsumos] = useState([]);
  const [insumosCriticos, setInsumosCriticos] = useState([]);
  const [isEstoqueModalOpen, setIsEstoqueModalOpen] = useState(false);


  const formatCurrency = (value) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

  const timeSince = (date) => {
    const now = new Date();
    const transactionDate = new Date(date);

    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfTransactionDay = new Date(transactionDate.getFullYear(), transactionDate.getMonth(), transactionDate.getDate());

    const diffDays = Math.floor((startOfToday - startOfTransactionDay) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Hoje";
    if (diffDays === 1) return "Ontem";

    const seconds = Math.floor((now - transactionDate) / 1000);
    let interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " dias atrás";

    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + "h atrás";
    return Math.floor(seconds / 60) + " min atrás";
  };

  const handleVerDetalhes = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleGerenciarEstoque = () => {
    setIsEstoqueModalOpen(true);
  };

  const handleCloseEstoqueModal = () => {
    setIsEstoqueModalOpen(false);
  };


  const chartOptions = useMemo(() => {
    const dataValues = chartData.datasets[0]?.data;
    const maxDataValue = dataValues && dataValues.length > 0 ? Math.max(...dataValues) : 1;
    const suggestedMax = 1.15 * maxDataValue;

    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        title: { display: false },
        tooltip: {
          callbacks: {
            label: function (context) {
              let label = context.dataset.label || '';
              if (label) label += ': ';
              if (context.parsed.y !== null) {
                label += formatCurrency(context.parsed.y);
              }
              return label;
            },
          },
        },
        datalabels: {
          anchor: 'end',
          align: 'top',
          formatter: (value) => {
            if (value === 0) return '';
            
            return formatCurrency(value); 
          },
          color: '#333',
          font: { weight: 'bold', size: 10 },
          offset: 4,
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          max: suggestedMax,
          ticks: {
            stepSize: 1000,

            callback: function (value) {
              if (value >= 1000) return (value / 1000).toFixed(0) + 'K';
              return formatCurrency(value);
            },
            maxTicksLimit: 7,
          },
        },
      },
    };
  }, [chartData]);

  useEffect(() => {
    const calcularPerformance = async () => {
      try {
        const vendas = await vendasService.getAll();
        const despesas = await despesasService.getAll();

        const todasTransacoesOrdenadas = vendas.sort((a, b) => {
          return new Date(b.dataVenda) - new Date(a.dataVenda);
        });
        setTodasTransacoes(todasTransacoesOrdenadas);
        
        setTransacoesRecentes(todasTransacoesOrdenadas.slice(0, 3));


        const vendasPagas = vendas.filter(
          (v) => v.status && v.status.toLowerCase() === "pago"
        );

        const hoje = new Date();
        const mesAtual = hoje.getMonth();
        const anoAtual = hoje.getFullYear();

        const mesAnterior = mesAtual === 0 ? 11 : mesAtual - 1;
        const anoAnterior = mesAtual === 0 ? anoAtual - 1 : anoAtual;

        const vendasMesAtual = vendasPagas.filter(v => {
          const data = parseData(v.dataVenda);
          return data.getMonth() === mesAtual && data.getFullYear() === anoAtual;
        });

        const vendasMesAnterior = vendasPagas.filter(v => {
          const data = parseData(v.dataVenda);
          return data.getMonth() === mesAnterior && data.getFullYear() === anoAnterior;
        });

        const totalAtual = vendasMesAtual.reduce((acc, v) => acc + v.total, 0);
        const totalAnterior = vendasMesAnterior.reduce((acc, v) => acc + v.total, 0);


        const despesasMesAtual = despesas.filter(d => {
          const data = parseData(d.dataDespesa);

          if (isNaN(data.getTime())) {
            return false;
          }

          return data.getMonth() === mesAtual && data.getFullYear() === anoAtual;
        });

        const despesasMesAnterior = despesas.filter(d => {
          const data = parseData(d.dataDespesa);
          if (isNaN(data.getTime())) return false;

          return data.getMonth() === mesAnterior && data.getFullYear() === anoAnterior;
        });

        const totalDespesasAtual = despesasMesAtual.reduce((acc, d) => acc + (Number(d.valor) || 0), 0);
        const totalDespesasAnterior = despesasMesAnterior.reduce((acc, d) => acc + (Number(d.valor) || 0), 0);


        let variacaoDesp = 0;
        if (totalDespesasAnterior === 0 && totalDespesasAtual > 0) {
          variacaoDesp = 100;
        }
        else if (totalDespesasAnterior > 0) {
          variacaoDesp = ((totalDespesasAtual - totalDespesasAnterior) / totalDespesasAnterior) * 100;
        }

        setTotalDespesasKPI(totalDespesasAtual);
        setVariacaoDespesas(variacaoDesp);


        const cpvAtual = vendasMesAtual.reduce((acc, v) => {
          const custoVenda = (v.itens || []).reduce((itemAcc, item) => itemAcc + parseCusto(item.custo), 0);
          return acc + custoVenda;
        }, 0);

        const cpvAnterior = vendasMesAnterior.reduce((acc, v) => {
          const custoVenda = (v.itens || []).reduce((itemAcc, item) => itemAcc + parseCusto(item.custo), 0);
          return acc + custoVenda;
        }, 0);

        const lucroLiquidoAtual = totalAtual - cpvAtual - totalDespesasAtual;
        const lucroLiquidoAnterior = totalAnterior - cpvAnterior - totalDespesasAnterior;

        const margemAtual = totalAtual === 0 ? 0 : (lucroLiquidoAtual / totalAtual) * 100;

        const margemAnterior = totalAnterior === 0 ? 0 : (lucroLiquidoAnterior / totalAnterior) * 100;
        let variacaoMargem = 0;
        if (margemAnterior === 0 && margemAtual > 0) variacaoMargem = 100;
        else if (margemAnterior > 0) variacaoMargem = ((margemAtual - margemAnterior) / margemAnterior) * 100;

        setMargemLucro({ valor: margemAtual, variacao: variacaoMargem });


        const variacaoPercentual =
          totalAnterior === 0
            ? (totalAtual === 0 ? 0 : 100)
            : ((totalAtual - totalAnterior) / totalAnterior) * 100;

        setFaturamento(totalAtual);
        setVariacao(variacaoPercentual);

        const concluidasAtual = vendasMesAtual.length;
        const concluidasAnterior = vendasMesAnterior.length;

        let variacaoConcluidas = 0;
        if (concluidasAnterior === 0 && concluidasAtual > 0) variacaoConcluidas = 100;
        else if (concluidasAnterior > 0)
          variacaoConcluidas = ((concluidasAtual - concluidasAnterior) / concluidasAnterior) * 100;

        setVendasConcluidas({
          total: concluidasAtual,
          variacao: variacaoConcluidas,
        });

        const todosInsumos = await insumosService.getAll();

        const insumosOrdenadosPorEstoque = todosInsumos
          .sort((a, b) => {
            const qtdA = parseQtd(a.quantidade);
            const qtdB = parseQtd(b.quantidade);

            return qtdA - qtdB;
          });

        setInsumosCriticos(insumosOrdenadosPorEstoque.slice(0, 10));

        setAlertaInsumos(insumosOrdenadosPorEstoque.slice(0, 2));


        const faturamentoPorMes = {};
        const ultimos6Meses = [];

        for (let i = 0; i < 6; i++) {
          const data = new Date(hoje.getFullYear(), hoje.getMonth() - i, 1);
          const key = `${data.getFullYear()}-${data.getMonth()}`;
          faturamentoPorMes[key] = 0;
          ultimos6Meses.unshift({
            key,
            label: monthNames[data.getMonth()],
            mes: data.getMonth(),
            ano: data.getFullYear(),
          });
        }

        vendasPagas.forEach(v => {
          const dataVenda = parseData(v.dataVenda);
          if (!isNaN(dataVenda)) {
            const key = `${dataVenda.getFullYear()}-${dataVenda.getMonth()}`;
            if (faturamentoPorMes.hasOwnProperty(key)) {
              faturamentoPorMes[key] += v.total;
            }
          }
        });

        const labels = ultimos6Meses.map(m => m.label);
        const dataSet = ultimos6Meses.map(m => faturamentoPorMes[m.key]);

        setChartData({
          labels,
          datasets: [
            {
              label: 'Faturamento',
              data: dataSet,
              backgroundColor: '#34D399',
              borderRadius: 4,
            },
          ],
        });

      } catch (error) {
        console.error("Erro ao calcular performance:", error);
      } finally {
        setLoading(false);
      }
    };

    calcularPerformance();
  }, []);

  const summaryData = [
    {
      title: "Faturamento Mensal",
      value: loading ? "Carregando..." : formatCurrency(faturamento),
      icon: FiDollarSign,
      trend:
        loading
          ? "Carregando..."
          : faturamento === 0 && variacao === 0
            ? "Sem dados"
            : `${variacao >= 0 ? "+" : ""}${variacao.toFixed(1)}%`,
      color: "#34D399",
    },
    {
      title: "Total de Despesas",
      value: loading ? "Carregando..." : formatCurrency(totalDespesasKPI),
      icon: FiDollarSign,
      trend:
        loading
          ? "Carregando..."
          : totalDespesasKPI === 0 && variacaoDespesas === 0
            ? "Sem dados"
            : `${variacaoDespesas >= 0 ? "+" : ""}${variacaoDespesas.toFixed(1)}%`,
      color: "#F87171",
    },
    {
      title: "Vendas Concluídas",
      value: loading ? "Carregando..." : vendasConcluidas.total.toString(),
      icon: FiShoppingBag,
      trend:
        loading
          ? "Carregando..."
          : vendasConcluidas.total === 0 && vendasConcluidas.variacao === 0
            ? "Sem dados"
            : `${vendasConcluidas.variacao >= 0 ? "+" : ""}${vendasConcluidas.variacao.toFixed(1)}%`,
      color: "#FBBF24",
    },
    {
      title: "Margem de Lucro",
      value: loading ? "Carregando..." : `${margemLucro.valor.toFixed(1)}%`,
      icon: FiTrendingUp,
      trend:
        loading
          ? "Carregando..."
          : margemLucro.valor === 0 && margemLucro.variacao === 0
            ? "Sem dados"
            : `${margemLucro.variacao >= 0 ? "+" : ""}${margemLucro.variacao.toFixed(1)}%`,
      color: "#34D399",
    },
  ];

  return (
    <div className={styles.homeContainer}>
      <header className={styles.pageHeader}>
        <h1>Olá!</h1>
        <p>Resumo operacional do seu negócio.</p>
      </header>

      <div className={styles.kpiGrid}>
        {summaryData.map((kpi, index) => {

          let trendColor = '#34D399';

          const trendValue = kpi.trend;

          const isFaturamento = kpi.title === "Faturamento Mensal";
          const isVendas = kpi.title === "Vendas Concluídas";
          const isMargem = kpi.title === "Margem de Lucro";
          const isDespesas = kpi.title === "Total de Despesas";

          if (kpi.trend === "Sem dados" || kpi.trend === "Carregando...") {
            trendColor = '#333';
          } else if (isDespesas) {
            trendColor = trendValue.startsWith('+') ? '#F87171' : '#34D399';
          } else if (isFaturamento || isVendas || isMargem) {
            trendColor = trendValue.startsWith('+') ? '#34D399' : '#F87171';
          }


          return (
            <div
              key={index}
              className={styles.kpiCard}
              style={{ borderLeftColor: kpi.color }}
            >
              <div
                className={styles.kpiIcon}
                style={{
                  color: kpi.color,
                  backgroundColor: `${kpi.color}20`,
                }}
              >
                <kpi.icon size={24} />
              </div>
              <div className={styles.kpiContent}>
                <p className={styles.kpiTitle}>{kpi.title}</p>
                <h2 className={styles.kpiValue}>{kpi.value}</h2>
                {!loading && (
                  <span
                    className={styles.kpiTrend}
                    style={{ color: trendColor }}
                  >
                    {kpi.trend} vs Mês Anterior
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <div className={styles.mainContentGrid}>
        <div className={styles.chartPanel}>
          <h3 className={styles.panelTitle}>Performance de Faturamento (Últimos 6 meses)</h3>
          <div className={styles.chartContent}>
            {loading ? (
              <p>Carregando gráfico...</p>
            ) : chartData.datasets.length > 0 && chartData.datasets[0].data.length > 0 ? (
              <Bar options={chartOptions} data={chartData} />
            ) : (
              <p>Sem dados de faturamento dos últimos 6 meses para exibir.</p>
            )}
          </div>
        </div>

        <div className={styles.sidebarPanel}>
          <div className={styles.summaryCard}>
            <h3 className={styles.panelTitle}>Transações Recentes</h3>
            <ul className={styles.listPlaceholder}>
              {loading ? (
                <li>Carregando transações...</li>
              ) : transacoesRecentes.length === 0 ? (
                <li>Nenhuma transação recente encontrada.</li>
              ) : (
                transacoesRecentes.map((venda) => (
                  <li key={venda.id}>
                    {`Venda (${formatCurrency(venda.total)}) - ${timeSince(venda.dataVenda)}`}
                  </li>
                ))
              )}
            </ul>

            {todasTransacoes.length > 0 && (
              <button
                className={styles.viewAllButton}
                onClick={handleVerDetalhes}
              >
                Ver Detalhes
              </button>
            )}
          </div>

          <div className={styles.summaryCard}>
            <h3 className={styles.panelTitle}>Alertas de Estoque Crítico</h3>
            <ul className={styles.listPlaceholder}>
              {loading ? (
                <li>Carregando alertas...</li>
              ) : alertaInsumos.length === 0 ? (
                <li>Estoque OK.</li>
              ) : (
                alertaInsumos.map((insumo) => (
                  <li key={insumo.id} className={styles.alertItem}>
                    {`${insumo.nome} (Qtd: ${parseQtd(insumo.quantidade)})`}
                  </li>
                ))
              )}
            </ul>
            <button
              className={styles.viewAllButton}
              onClick={handleGerenciarEstoque}
            >
              Ver Estoque
            </button>
          </div>
        </div>
      </div>

      <TransacoesModal
        show={isModalOpen}
        onClose={handleCloseModal}
        transacoes={todasTransacoes}
        formatCurrency={formatCurrency}
      />

      <EstoqueModal
        show={isEstoqueModalOpen}
        onClose={handleCloseEstoqueModal}
        insumos={insumosCriticos}
      />

    </div>
  );
};

export default HomePage;