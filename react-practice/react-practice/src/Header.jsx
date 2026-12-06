import "./index.css";
const elemstyles = {
        color: 'blue',
        fontSize:'20px',
        paddingTop:'20px'
    }
export default function Header(){

  return(
    <header>
      <h1 style={elemstyles}>s React Practice</h1>
      <p className={"description"}>Practice your React skills with this simple app.</p>
    </header>
  )
}
