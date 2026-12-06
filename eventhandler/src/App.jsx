
import Button from './Button';
function App() {

function handleClick(name) {
 alert(`Button clicked! ${name}`);
}
  return (
<div>
      <Button onButtonClick={handleClick} />
</div>
  )
}

export default App
