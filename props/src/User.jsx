
function User({name, age= 50 , isStudent, skills}) {//destructuring props
    return (
       <div>
         <h1 >hello {name}</h1>
        <h1 >your age is {age}</h1>
        <h1 >are you a student? {isStudent ? "Yes" : "No"}</h1>
        <ul>
            {skills.map((skill, index)=>(<li key={index} >{skill}</li>))}
        </ul>
       </div>
    )
}
export default User
