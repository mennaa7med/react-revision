import { useState } from "react";

function Form(){
const[formData , setData]= useState({
    name: '',
    email:"",
    password:'',
    accepted : false,
    gender : "",
    framework :"",
    message : ""
})
function handelchange(e){
    const {name , value , type , checked} = e.target;

setData({...formData ,
     [name]:type ==="checkbox" ?  checked: value })
}
function handelsubmit(e){
e.preventDefault(); //defualt behaveior
  console.log(formData);

}

return(
  <form onSubmit={handelsubmit}>
    <input type="text" name="name"
    placeholder="enter yoy name"
    value={formData.name}
    onChange={handelchange}
    ></input>
    <br></br>
    <input type="email" name="email"
    placeholder="enter yoy email"
    value={formData.email}
     onChange={handelchange}
    ></input>
    <br></br>
    <input type="password" name="password"
    placeholder="enter yoy pass"
    value={formData.password}
     onChange={handelchange}
    ></input>
    <br></br>
    <label>check terms</label>
    <input type="checkbox"
    name="accepted"
    checked={formData.accepted}
    onChange={handelchange}>

    </input>
<br></br>
<label>
    <input type="radio"
name="gender"
value="male"
checked ={formData.gender ==="male"}
onChange={handelchange}></input>
male
</label>
<br></br>
<label>
<input type="radio"
name="gender"
value="female"

checked ={formData.gender==="female"}
onChange={handelchange}></input>
female
</label>
<br></br>
<select name="framework"
value={formData.framework}
onChange={handelchange}>
    <option value="react">react</option>
        <option value="vue">vue</option>
    <option value="angular">angular</option>


</select>
<p>city is {formData.framework}</p>
<br></br>
<textarea value={formData.message}
name="message"
placeholder="enter message"
onChange={handelchange}>

</textarea>
<p>your message is: {formData.message}</p>
<br></br>
<button  type="submit">register</button>
    <br></br>
    <p>your name is {formData.name}</p>
        <p>your name is {formData.email}</p>
            <p>your pass is {formData.password}</p>


  </form>

)
}
export default Form;
