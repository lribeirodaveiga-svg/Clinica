import { useState } from 'react'
import CaixaInput from '../components/CaixaInput'
import BotaoSimples from '../components/BotaoSimples'

function Login({ aoEntrar }) {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    function lidarComEnvio(evento) {
        evento.preventDefault()

        if (email === 'leo@hotmail.com' && senha === '1234') {
            aoEntrar()
        } else {
            alert('E-mail ou senha incorretos!')
        }
    }

    return (
        <div className="fundo-login">
            <form className="caixa-login" onSubmit={lidarComEnvio}>
                <h2>Acesso ao Sistema</h2>
                <p>Clínica Vida & Saúde</p>

                <CaixaInput
                    titulo="E-mail"
                    tipo="email"
                    textoExemplo="admin@clinica.com"
                    valor={email}
                    aoMudar={(evento) => setEmail(evento.target.value)}
                />

                <CaixaInput
                    titulo="Senha"
                    tipo="password"
                    textoExemplo="••••"
                    valor={senha}
                    aoMudar={(evento) => setSenha(evento.target.value)}
                />

                <BotaoSimples texto="Entrar no Sistema" tipo="submit" />
            </form>
        </div>
    )
}

export default Login