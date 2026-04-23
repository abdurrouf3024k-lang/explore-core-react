import Counter from './counter'
import './App.css'


function App() {

  function handleClick(){
    alert("Salman got a slap and a bunch of punch")
  }
 

  return (
    <>
   <Counter></Counter>
      <h2>Surprise salman get a slap and a bunch of punch</h2>
      <button onClick= {handleClick}>Click Me</button>
    </>
  )
}

export default App
