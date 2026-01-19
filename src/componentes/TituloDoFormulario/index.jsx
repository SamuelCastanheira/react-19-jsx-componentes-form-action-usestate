import './titulo-de-formulario.estilos.css'
export function TituloDoFormulario(props)
{
  return (
    <h2>
      {props.children}
    </h2>
  )
}