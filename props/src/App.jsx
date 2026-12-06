
import './App.css'
import User from './User'

function App() {

  return (
    <div>
      <User name="menna"  age={25} isStudent={true}/>
      <User skills= {["html", "css", "js"]}/>
    </div>
  )
}

export default App
