// ============================================
// ROTINA 10X — App.tsx (componente raiz)
// ============================================

import { useCallback } from 'react'
import { useRotina10x } from './hooks/useRotina10x'
import Navbar from './components/layout/Navbar'
import Onboarding from './components/features/onboarding/Onboarding'
import Home from './components/features/home/Home'
import Reflexao from './components/features/reflexao/Reflexao'
import Historico from './components/features/historico/Historico'
import Resultado from './components/features/resultado/Resultado'
import { Missao, Config } from './components/features/config/MissaoConfig'
import Meditacao from './components/features/meditacao/Meditacao'
import type { DailyEntry, Profile } from './types'

export default function App() {
  const {
    profile,
    entradaHoje,
    todasEntradas,
    telaAtual,
    carregando,
    erro,
    estadoDia,
    estadoReflexao,
    ultimoResultado,
    setTelaAtual,
    setEstadoDia,
    setEstadoReflexao,
    atualizarTipoDia,
    toggleChecklist,
    salvarDia,
    avancarParaProximoDia,
    carregarHistorico,
    editarEntradaHistorico,
    removerEntradaHistorico,
    concluirOnboarding,
    salvarConfig,
    setProfile,
  } = useRotina10x()

  // Tela de loading
  if (carregando) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#0D1117',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
      }}>
        <div style={{ fontSize: '11px', color: '#3FB950', letterSpacing: '3px', fontWeight: 500 }}>
          ROTINA 10X
        </div>
        <div style={{
          width: '40px',
          height: '2px',
          background: '#1C2128',
          borderRadius: '2px',
          overflow: 'hidden',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute',
            left: 0,
            width: '40%',
            height: '100%',
            background: '#3FB950',
            borderRadius: '2px',
            animation: 'slide 1s ease-in-out infinite',
          }} />
        </div>
        <style>{`
          @keyframes slide {
            0% { left: -40%; }
            100% { left: 100%; }
          }
        `}</style>
      </div>
    )
  }

  // Tela de erro
  if (erro) {
    return (
      <div style={{
        minHeight: '100vh',
        background: '#0D1117',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: '11px', color: '#F87171', letterSpacing: '2px', marginBottom: '12px' }}>ERRO</div>
        <div style={{ fontSize: '14px', color: '#E6EDF3', marginBottom: '8px' }}>{erro}</div>
        <div style={{ fontSize: '12px', color: '#8B949E' }}>
          Verifique sua conexão e as variáveis de ambiente do Supabase.
        </div>
      </div>
    )
  }

  if (!profile) return null

  // Editar entrada do histórico — navega para Home com os dados preenchidos
  function handleEditarEntrada(entrada: DailyEntry) {
    setEstadoDia({
      data: entrada.data,
      tipo_dia: entrada.tipo_dia,
      tarefa_8020: entrada.tarefa_8020,
      tarefa_8020_concluida: entrada.tarefa_8020_concluida,
      checklist_itens: entrada.checklist_itens,
      progresso_pct: entrada.progresso_pct,
    })
    setEstadoReflexao({
      ganho_do_dia: entrada.ganho_do_dia,
      nota_energia: entrada.nota_energia || 7,
      intencao_amanha: entrada.intencao_amanha,
    })
    setTelaAtual('reflexao')
  }

  async function handleSalvarConfig(updates: Partial<Profile>) {
    await salvarConfig(updates)
  }

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', maxWidth: '480px', margin: '0 auto' }}>

      {/* Onboarding */}
      {telaAtual === 'onboarding' && (
        <Onboarding onConcluir={concluirOnboarding} />
      )}

      {/* Home */}
      {telaAtual === 'home' && (
        <Home
          profile={profile}
          estadoDia={estadoDia}
          onAtualizarTipoDia={atualizarTipoDia}
          onToggleChecklist={toggleChecklist}
          onSetEstadoDia={setEstadoDia}
          onIrReflexao={() => setTelaAtual('reflexao')}
        />
      )}

      {/* Reflexão */}
      {telaAtual === 'reflexao' && (
        <Reflexao
          profile={profile}
          estadoDia={estadoDia}
          estadoReflexao={estadoReflexao}
          onSetReflexao={setEstadoReflexao}
          onSalvar={salvarDia}
          onVoltar={() => setTelaAtual('home')}
        />
      )}

      {/* Resultado */}
      {telaAtual === 'resultado' && ultimoResultado && (
        <Resultado
          entrada={ultimoResultado}
          profile={profile}
          onAvancar={avancarParaProximoDia}
          onVerHistorico={() => setTelaAtual('historico')}
        />
      )}

      {/* Histórico */}
      {telaAtual === 'historico' && (
        <Historico
          profile={profile}
          todasEntradas={todasEntradas}
          onEditar={handleEditarEntrada}
          onRemover={removerEntradaHistorico}
          onCarregar={carregarHistorico}
        />
      )}

      {/* Missão */}
      {telaAtual === 'missao' && (
        <Missao
          profile={profile}
          onSalvar={handleSalvarConfig}
        />
      )}

      {/* Meditação */}
      {telaAtual === 'meditacao' && (
        <Meditacao />
      )}

      {/* Config */}
      {telaAtual === 'config' && (
        <Config
          profile={profile}
          onSalvar={handleSalvarConfig}
        />
      )}

      {/* Navbar */}
      <Navbar
        telaAtual={telaAtual}
        onNavegar={setTelaAtual}
        streak={profile.streak_atual}
      />
    </div>
  )
}
