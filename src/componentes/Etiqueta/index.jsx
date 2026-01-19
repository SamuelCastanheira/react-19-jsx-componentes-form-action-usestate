import './etiqueta.estilos.css'

export function Etiqueta(props)
{
  return (
  <label htmlFor={props.htmlFor}>
    {props.children}
  </label>
  )
}