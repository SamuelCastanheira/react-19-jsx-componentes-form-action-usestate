import './card-evento.estilos.css'

export function CardEvento({ evento }) {
    return (
        <div className="card">
            <div className="card-img">
                <img src={evento.capa} alt={evento.titulo} />
            </div>
            <div className="card-conteudo">
                <p className='tag'>
                    {evento.tema.nome}
                </p>
                <p className='data'>
                    {evento.data.toLocaleDateString("pt-BR")}
                </p>
                <h4>
                    {evento.titulo}
                </h4>
                <p className='descricao'>{evento.descricao}</p>
            </div>
        </div>
    )
}