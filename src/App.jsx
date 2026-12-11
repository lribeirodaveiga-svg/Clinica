import { useState } from 'react'
import './App.css'

import Topo from './components/Topo'
import BarraLateral from './components/BarraLateral'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Pacientes from './pages/Pacientes'
import Medicos from './pages/Medicos'

function App() {
  const [telaAtual, setTelaAtual] = useState('login')

  if (telaAtual === 'login') {
    return <Login aoEntrar={() => setTelaAtual('dashboard')} />
  }

  return (
    <div className="estrutura-app">
      <Topo />

      <div className="corpo-app">
        <BarraLateral mudarTela={setTelaAtual} />

        <main className="area-conteudo">
          {telaAtual === 'dashboard' && <Dashboard />}
          {telaAtual === 'pacientes' && <Pacientes />}
          {telaAtual === 'medicos' && <Medicos />}
        </main>
      </div>
    </div>
  )
}

export default App