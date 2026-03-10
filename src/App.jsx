
import React, { useEffect, useState } from 'react';
import Produtos from './components/Produtos';

const API_URL = "https://crudcrud.com/api/a1609e8f220f42e582eb6314da4f4f69/produtos";

function App() {
  
  const [produtos, setProdutos] = useState([
  ]);
  const [novoProduto, setNovoProduto] = useState('');

  const partes = novoProduto.split(',');

  useEffect(() =>{
    fetch(API_URL)
    .then(res => res.json())
    .then(dados => setProdutos(dados))
    .catch(error => console.error("ERROR: ", error))
  },[])



  //adicionar o produto novo no api

  const handleSubmit = (e) => {
   e.preventDefault();

   const novoProd = {
    nome: partes[0].trim(),
    preco: partes[1].trim(),
    descricao: partes[2].trim(),
    imagem:"https://placehold.co/600x400"
   }
  
    fetch(API_URL,
      {method: 'POST',
       headers:{'Content-Type': 'application/json'},
       body: JSON.stringify(novoProd)
      }

    )
    .then(res => res.json())
    .then(dados => 
      setProdutos([...produtos, dados]),
      setNovoProduto('')
      )
    .catch(error => console.error("ERROR: ", error))
   
  }

  return (
   <main>
    <form onSubmit={handleSubmit}>
      <input type="text" placeholder='Nome, Preço, Descricao' 
      value={novoProduto}
      onChange={(e) => setNovoProduto(e.target.value)}
      />
      <button type='submit'> adicionar</button>
    </form>
      <ul>
        {produtos.map(prod => <Produtos key={prod._id} nome={prod.nome} preco={prod.preco} descricao={prod.descricao} imagem={prod.imagem} />)}
      </ul>
   </main>
  );
}

export default App
