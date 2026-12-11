function CaixaInput({ titulo, tipo = 'text', textoExemplo, valor, aoMudar }) {
    return (
        <div className="grupo-input">
            <label>{titulo}</label>
            <input
                type={tipo}
                placeholder={textoExemplo}
                value={valor}
                onChange={aoMudar}
                required
            />
        </div>
    )
}

export default CaixaInput