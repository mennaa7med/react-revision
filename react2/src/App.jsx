import Header from './components/Header.jsx'
import './App.css'
import Posts from "./components/Posts.jsx";
import Tags from "./components/Tags.jsx";
function App() {
  return (
    <div className="App">
      <Header />
      <Posts/>
      <Tags/>
    </div>
  )
}
export default App
