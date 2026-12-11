import CaixaInput from '../components/CaixaInput'
import BotaoSimples from '../components/BotaoSimples'

function Medicos() {
    const listaMedicos = [
        { id: 1, nome: 'Dr. Henrique Costa', especialidade: 'Clínico Geral', crm: 'CRM-RJ 102030' },
        { id: 2, nome: 'Dra. Camila Nogueira', especialidade: 'Pediatria', crm: 'CRM-RJ 405060' },
        { id: 3, nome: 'Dr. Tiago Mendes', especialidade: 'Ortopedia', crm: 'CRM-RJ 708090' }
    ]

    return (
        <div>
            <h2>Equipe Médica</h2>

            <div className="bloco-cadastro">
                <CaixaInput titulo="Nome do Médico" textoExemplo="Ex: Dr. Paulo" />
                <CaixaInput titulo="Especialidade" textoExemplo="Ex: Cardiologia" />
                <BotaoSimples
                    texto="Cadastrar Médico"
                    aoClicar={() => alert('Médico cadastrado!')}
                />
            </div>

            <table className="tabela-simples">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Especialidade</th>
                        <th>Registro</th>
                    </tr>
                </thead>
                <tbody>
                    {listaMedicos.map((medico) => (
                        <tr key={medico.id}>
                            <td>{medico.nome}</td>
                            <td>{medico.especialidade}</td>
                            <td>{medico.crm}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Medicos