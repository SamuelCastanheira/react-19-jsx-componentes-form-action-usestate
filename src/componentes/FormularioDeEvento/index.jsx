import { CampoDeEntrada } from '../CampoDeEntrada'
import { CampoDeFormulario } from '../CampoDeFormulario'
import { Etiqueta } from '../Etiqueta'
import { TituloDoFormulario } from '../TituloDoFormulario'
import {Botao} from '../Botao'
import {ListaSuspensa} from '../ListaSuspensa'
import './formulario-de-evento.estilos.css'

export function FormularioDeEvento() {
  return (
    <form className="form-evento">
      <TituloDoFormulario>
        Preencha para criar um evento:
      </TituloDoFormulario>
      <div className='campos'>
      <CampoDeFormulario>
        <Etiqueta htmlfor="nome">Qual o nome do evento?</Etiqueta>
        <CampoDeEntrada type='text' id="nome" placeholder="Summer dev hits" />
      </CampoDeFormulario>
      <CampoDeFormulario>
        <Etiqueta htmlfor="data">Data do evento</Etiqueta>
        <CampoDeEntrada type='date' id="data" placeholder="XX/XX/XX" />
      </CampoDeFormulario>
      <CampoDeFormulario>
        <Etiqueta htmlfor="dropDown">Tema do evento</Etiqueta>
        <ListaSuspensa>
        </ListaSuspensa>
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