function BarraLateral({ mudarTela }) {
    return (
        <aside className="barra-lateral">
            <h3>Navegação</h3>
            <button onClick={() => mudarTela('dashboard')}>Início</button>
            <button onClick={() => mudarTela('pacientes')}>Pacientes</button>
            <button onClick={() => mudarTela('medicos')}>Médicos</button>
            <button className="btn-sair" onClick={() => mudarTela('login')}>
                Sair
            </button>
        </aside>
    )
}

export default BarraLateral