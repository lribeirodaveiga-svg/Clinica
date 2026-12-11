function CardResumo({ nome, numero }) {
    return (
        <div className="card-resumo">
            <p>{nome}</p>
            <strong>{numero}</strong>
        </div>
    )
}

export default CardResumo