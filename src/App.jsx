import { useState , useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(0)
  const [number, setNumber] = useState(false)
  const [character, setCharacter]= useState(false)
    const [password, setpassword]= useState("")

    //userf
  const passref = useRef (null)

 //use callback
const password_gen = useCallback(() => {
  let pass = "";
  let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  if (number) 
    str += "0123456789";
  if (character) 
    str += "!@#$%^&*?/.,|{}[]()";

  for (let i = 1; i <= length; i++) 
    {
    let char = Math.floor(Math.random() * str.length);
    pass += str.charAt(char);
  }
  setpassword(pass);
}, [length, number, character]);
 const copyPassword = useCallback(()=>{
  passref.current?.select()
  //passref.current?.setSelectionRange(0,20)
  window.navigator.clipboard.writeText(password)
 },[password])

//useeffect
useEffect(() => {
  password_gen();
}, [length, number, character, password_gen]);
  return (
    <>
     <h1 className=" text-2xl font-bold text-center mt-3">Password Generator</h1>
     <div className=" w-full max-w-md mx-auto bg-blue-100 rounded-2xl p-4 text-amber-950 mt-6 my-8 shadow-2xl">
      <div className=" flex shadow-md rounded-2xl  mb-4">

        <input type ="text" value={password} className=" w-full py-1 px-3 bg-amber-50" placeholder='password' readOnly  ref={passref}>
        </input>
        <button onClick={copyPassword} className="bg-blue-900 text-stone-50 px-3 py-0.5 shrink-0">Copy</button>

      </div>

      <div className=" flex text-sm gap-x-2">
        <div className=' flex items-center gap-2'>
          <input type="range" min={6} max={20} value={length} className=' cursor-pointer' onChange={(e) => setLength(e.target.value)}></input>
           <label>length : {length}</label>
        </div>

         <div className=" flex text-sm gap-x-2">
          <input type ="checkbox" defaultChecked={number} id="numberinput" onChange={()=> setNumber((prev)=>!prev)}>
          </input>
           <label>Numbers : </label>
         </div>

         <div className=" flex text-sm gap-x-2">
          <input type ="checkbox" defaultChecked={character} id="charinput" onChange={()=> setCharacter((prev)=>!prev)}>
          </input>
           <label>Characters : </label>
         </div>

      </div>
     </div>
    </>
  )
}

export default App
