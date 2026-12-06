import  Header from './components/Header';
import Posts from './components/Posts';
import Tags from './components/Tags';
import './App.css';
import TasksList from './components/TasksList';
import PostsList from './components/PostsList';
function App() {

  return (
    <div className="App">
      <Header />
      <Posts />
      <Tags />
      <TasksList/>
      <PostsList/>
    </div>
  );
}

export default App;
