import { useState } from 'react';
import './Form.css';
function Form() {
const [formData , setFormData]=useState({
    name:"",
    email:"",
    loanAmount: ""

})
const [isOpenModal, setIsOpenModal] = useState(false);
function handleSubmit(e){
    e.preventDefault();
    console.log(formData);
    setIsOpenModal(true);
}
function handleReset(){

    setFormData({
    name: "",
    email: "",
    loanAmount: ""
});
setIsOpenModal(false);
}
return (
    <div>
        <form onSubmit={handleSubmit}>
            <label >Name :</label><br></br>
            <input
            type="text"
            placeholder='Name'
            value={formData.name}
            onChange={(e)=>setFormData({...formData, name:e.target.value})}
            required
            ></input>
            <br></br>
            <label>Email :</label>
            <br></br>
            <input type='email'
            placeholder='Email'
            value={formData.email}
            onChange ={(e)=>setFormData({...formData,email:e.target.value})}
            required
            ></input>
            <br></br>
            <label>Loan Amount :</label><br></br>
            <input type="number"
            placeholder='Loan Amount'
            value={formData.loanAmount}
            onChange={(e)=>setFormData({...formData,loanAmount:e.target.value})}
            required
            ></input>
            <br></br>
            <button type='submit'>Submit</button>
            <br></br>
            <button type="reset" onClick={handleReset}>Reset</button>
        </form>
        {isOpenModal &&(
         <div className='overlay'>
            <div className='modal'>
             <h2>Loan Application Details</h2>
            <p>name : {formData.name}</p>
            <p>email : {formData.email}</p>
            <p>loanAmount : {formData.loanAmount}</p>
            <button onClick={()=>setIsOpenModal(false)}>Close</button>
         </div>
         </div>
        )}


    </div>
)
}
export default Form;
