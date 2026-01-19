import './campo-de-formulario.estilos.css'

export function CampoDeFormulario(props)
{
  return(
    <fieldset className="campoFormulario">
      {props.children}
    </fieldset>
  )
}