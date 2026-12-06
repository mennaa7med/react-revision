
import './App.css'
import Header from './components/Header.jsx';
import Posts from './components/Posts.jsx';
import Tags from './components/Tags.jsx';
function App() {
  return (
    <>
    <Header />
    <main className="main-content">
      <Posts />
    <Tags />
    </main>

    </>

  );
}
export default App;
