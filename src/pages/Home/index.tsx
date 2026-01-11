import { useState } from 'react'
import Deletar from '../../assets/Deletar.png'
import Users from '../../components'



function Home() {

  const usuario = [{
    nome: "Robert",
    idade: 24,
    email: "robert@gmail.com"
  },
  {
    nome: "Robert",
    idade: 24,
    email: "robert@gmail.com"
  }]

  return (
    <div>
      <form>
        <h1>Cadastro de Usuários</h1>
      <input name='nome' type='text'/>
      <input name='idade' type='number'/>
      <input name='email' type='email'/>
      <button type='button'>Cadastrar</button>
      </form>

    { usuario.map( user => (
      <div>
        <div>
          <p>Nome: {user.nome}</p>
          <p>Idade: {user.idade}</p>
          <p>Email: {user.email}</p>
          <div>
            <button>
              <img src={Deletar}/>
            </button>
          </div>
        </div>
      </div>
    ) )}

      
    </div>
  )
}

export default Home
