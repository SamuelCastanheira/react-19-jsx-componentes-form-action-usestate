import './lista-suspensa.estilos.css'

export function ListaSuspensa(props)
{
    return (
        <select id="dropDown" className='listaSuspensa'>
            <option>FRONT-END</option>
            <option>BACK-END</option>
            <option>DEVOPS</option>
            <option>INTELIGÊNCIA ARTIFICIAL</option>
            <option>CLOUD</option>
        </select>
    )
}