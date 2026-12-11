import CaixaInput from '../components/CaixaInput'
import BotaoSimples from '../components/BotaoSimples'

function Pacientes() {
    const listaPacientes = [
        { id: 1, nome: 'Lucas Ferreira', idade: 34, telefone: '(24) 99911-2233' },
        { id: 2, nome: 'Beatriz Lima', idade: 27, telefone: '(24) 98844-5566' },
    ]

    return (
        <div>
            <h2>Cadastro de Pacientes</h2>

            <div className="bloco-cadastro">
                <CaixaInput titulo="Nome do Paciente" textoExemplo="Ex: Maria Clara" />
                <CaixaInput titulo="Telefone" textoExemplo="Ex: (24) 99999-0000" />
                <BotaoSimples
                    texto="Salvar Paciente"
                    aoClicar={() => alert('Paciente salvo na lista!')}
                />
            </div>

            <table className="tabela-simples">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Idade</th>
                        <th>Telefone</th>
                    </tr>
                </thead>
                <tbody>
                    {listaPacientes.map((item) => (
                        <tr key={item.id}>
                            <td>{item.nome}</td>
                            <td>{item.idade} anos</td>
                            <td>{item.telefone}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Pacientes