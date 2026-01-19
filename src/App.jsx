import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

//No react componentes sao FUNÇÕES

function FormularioDeEvento() {
  return(
    <form className="form-evento">
      <h2>Preencha para criar um evento:</h2>
      <fieldset>
        <label htmlfor="nome">Qual o nome do evento?</label>
        <input type='text' id="nome" value="Summer dev hits"/>
        <label htmlfor="data">Data do evento</label>
        <input type='text' id="data" value="XX/XX/XX" />
        <label htmlfor="dropDown">Tema do evento</label>
        <select id="dropDown">
          <option>FRONT-END</option>
          <option>BACK-END</option>
          <option>DEVOPS</option>
          <option>INTELIGÊNCIA ARTIFICIAL</option>
          <option>CLOUD</option>
        </select>
      </fieldset>
       <input type="submit" value="Criar Evento"/>
    </form>
  )
}


function App() {

  return (
    <main>
      <header>
        <img src="logo.png" alt="logo" />
      </header>
      <section>
        <img src="/banner.png" alt="banner" />
      </section>
      <FormularioDeEvento/>
    </main>
  )
}

export default App
