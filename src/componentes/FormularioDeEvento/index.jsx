import { CampoDeEntrada } from '../CampoDeEntrada'
import { CampoDeFormulario } from '../CampoDeFormulario'
import { Etiqueta } from '../Etiqueta'
import { TituloDoFormulario } from '../TituloDoFormulario'
import {Botao} from '../Botao'
import {ListaSuspensa} from '../ListaSuspensa'
import './formulario-de-evento.estilos.css'

export function FormularioDeEvento({temas,aoSubmeter}) {
  
  function aoFormSubmetido(formData)
  {
    const evento =
    {
      capa: formData.get('capaEvento'), 

      tema: temas.find(function(item)
      {
        return item.id == formData.get('temaEvento')
      }),

      titulo: formData.get('nameEvento'),

      data: new Date(formData.get('dataEvento'))
    }
    aoSubmeter(evento)
  }
  
  return (
    <form className="form-evento" action={aoFormSubmetido}>

      <TituloDoFormulario>
        Preencha para criar um evento:
      </TituloDoFormulario>

      <div className='campos'>
      <CampoDeFormulario>
        <Etiqueta htmlfor="nome">Qual o nome do evento?</Etiqueta>
        <CampoDeEntrada type='text' id="nomeEvento" name="nameEvento" placeholder="Summer dev hits" />
      </CampoDeFormulario>

      <CampoDeFormulario>
        <Etiqueta htmlfor="capa">Qual endereço da imagem da capa?</Etiqueta>
        <CampoDeEntrada type='text' id="capaEvento" name="capaEvento" placeholder="https://..." />
      </CampoDeFormulario>

      <CampoDeFormulario>
        <Etiqueta htmlfor="data">Data do evento</Etiqueta>
        <CampoDeEntrada type='date' id="dataEvento" name="dataEvento" placeholder="XX/XX/XX" />
      </CampoDeFormulario>

      <CampoDeFormulario>
        <Etiqueta htmlfor="temaEvento">Tema do evento</Etiqueta>
        <ListaSuspensa id="temaEvento" name="temaEvento" itens={temas}/>
        </CampoDeFormulario>
      </div>

      <div className='acoes'>
      <Botao>
        Criar Evento
      </Botao>
      </div>
    </form>
  )
}