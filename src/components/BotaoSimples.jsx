function BotaoSimples({ texto, aoClicar, tipo = 'button' }) {
    return (
        <button type={tipo} className="botao-padrao" onClick={aoClicar}>
            {texto}
        </button>
    )
}

export default BotaoSimples