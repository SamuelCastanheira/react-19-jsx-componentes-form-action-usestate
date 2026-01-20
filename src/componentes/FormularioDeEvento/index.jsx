import { CampoDeEntrada } from '../CampoDeEntrada'
import { CampoDeFormulario } from '../CampoDeFormulario'
import { Etiqueta } from '../Etiqueta'
import { TituloDoFormulario } from '../TituloDoFormulario'
import {Botao} from '../Botao'
import {ListaSuspensa} from '../ListaSuspensa'
import './formulario-de-evento.estilos.css'

export function FormularioDeEvento({temas}) {
  
  function aoFormSubmetido(formData)
  {
    const evento =
    {
      capa: formData.get('capa'), 

      tema: temas.find(function(item)
      {
        return item.id == formData.get('tema')
      }),

      titulo: formData.get('name'),

      data: new Date(formData.get('data'))
    }
    console.log(evento)
  }
  
  return (
    <form className="form-evento" action={aoFormSubmetido}>

      <TituloDoFormulario>
        Preencha para criar um evento:
      </TituloDoFormulario>

      <div className='campos'>
      <CampoDeFormulario>
        <Etiqueta htmlfor="nome">Qual o nome do evento?</Etiqueta>
        <CampoDeEntrada type='text' id="nome" name="name" placeholder="Summer dev hits" />
      </CampoDeFormulario>

      <CampoDeFormulario>
        <Etiqueta htmlfor="capa">Qual endereço da imagem da capa?</Etiqueta>
        <CampoDeEntrada type='text' id="capa" name="capa" placeholder="https://..." />
      </CampoDeFormulario>

      <CampoDeFormulario>
        <Etiqueta htmlfor="data">Data do evento</Etiqueta>
        <CampoDeEntrada type='date' id="data" name="data" placeholder="XX/XX/XX" />
      </CampoDeFormulario>

      <CampoDeFormulario>
        <Etiqueta htmlfor="dropDown">Tema do evento</Etiqueta>
        <ListaSuspensa id="tema" name="tema" itens={temas}/>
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