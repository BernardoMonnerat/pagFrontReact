import { useEffect, useState } from "react"
import Tarefa from "./components/tarefa"

const API_URL = 'https://crudcrud.com/api/deead4c160424b2aba64f942e7eb7789/tarefas';

function App() {
 
  const [tarefas, setTarefas] = useState(
   []
  );

  const [novaTarefa, setNovaTarefa] = useState('');

  //buscar os dados na api assim que o componente for montado

  useEffect(() => {
    fetch(API_URL)
    .then(res => res.json())
    .then(dados => setTarefas(dados))
    .catch(error =>(console.error("ERRO: " + error )))
  },[])

  const handleSubmit = (e) => {
    e.preventDefault();

    if(novaTarefa.trim() === '')return;
  
    //envio da tarefa para a api
    const nova = {
       texto: novaTarefa.trim()
    }
    fetch(API_URL, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(nova)
    })
    .then(res => res.json())
    .then(tarefaCriada => {
       setTarefas([...tarefas, tarefaCriada]);
       setNovaTarefa('');
    })
    .catch(error =>(console.error("ERRO: " + error )))

    

   
  }

  return (
    <main>
      <h1>TO-DO LIST</h1>
      <form onSubmit={handleSubmit}>
        <input type="text"  placeholder="Nova Tarefa" 
         value={novaTarefa}
         onChange={(e) => setNovaTarefa(e.target.value)}
        />
        <button type="submit">adicionar</button>
      </form>
      <ul>
        {tarefas.map(tarefa => <Tarefa key={tarefa._id} texto={tarefa.texto}/>)}
      </ul>
    </main>
  )
}

export default App
