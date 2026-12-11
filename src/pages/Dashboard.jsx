import CardResumo from '../components/CardResumo'

function Dashboard() {
    return (
        <div>
            <h2>Resumo do Dia</h2>
            <p>Confira os números gerais da clínica hoje:</p>

            <div className="grade-cards">
                <CardResumo nome="Pacientes Atendidos" numero="28" />
                <CardResumo nome="Médicos de Plantão" numero="6" />
                <CardResumo nome="Consultas Agendadas" numero="14" />
            </div>
        </div>
    )
}

export default Dashboard