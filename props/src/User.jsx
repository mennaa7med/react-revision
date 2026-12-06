
function User(props){
    return (
       <div>
         <h1 >hello {props.name}</h1>
        <h1 >your age is {props.age}</h1>
        <h1 >are you a student? {props.isStudent ? "Yes" : "No"}</h1>
        <ul>
            {props.skills.map((skill, index)=>(<li key={index} >{skill}</li>))}
        </ul>
       </div>
    )
}
export default User
