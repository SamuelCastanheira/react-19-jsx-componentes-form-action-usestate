import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { FormularioDeEvento } from './componentes/FormularioDeEvento'
import { Tema } from './componentes/Tema'
import { Banner } from './componentes/Banner'
import { CardEvento } from './componentes/CardEvento'



function App() {

  const temas =
    [
      {
        id: 1,
        nome: 'front-end'
      },

      {
        id: 2,
        nome: 'back-end'
      },

      {
        id: 3,
        nome: 'devops'
      },

      {
        id: 4,
        nome: 'inteligencia artificial'
      },

      {
        id: 5,
        nome: 'data science'
      },

      {
        id: 6,
        nome: 'cloud'
      }]

  const [eventos, setEventos] = useState(
    [
      {
        capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png",
        tema: temas[0],
        data: new Date(),
        titulo: "Mulheres no Front",
        descricao: "Valorizando e impulsionando a participação feminina no desenvolvimento front-end."
      }
    ]
  )

  function adicionarEvento(evento) {
    //eventos.push(evento)
    //console.log(eventos)
    setEventos([...eventos, evento]);
  }

  return (
    <main>
      <header className='logo'>
        <img src="logo.png" alt="logo" />
      </header>
      <Banner />
      <FormularioDeEvento temas={temas} aoSubmeter={adicionarEvento} />
      <section className="frame">
        {temas.map(function (tema) {
          if (eventos.some(
              function(evento)
              {
                return evento.tema.id == tema.id
              }
          ))
          {

          
          return (
            <section key={tema.id}>
              <Tema tema={tema} />
              <div className="eventos">
                {eventos.filter( 
                  function(evento)
                  {
                    return evento.tema.id == tema.id
                  }
                ).map(function (evento, index) {
                    return (
                      <CardEvento evento={evento} key={index} />
                    )
                })}
              </div>
            </section>
          )
        }
        })}
      </section>
    </main>
  )
}

export default App
