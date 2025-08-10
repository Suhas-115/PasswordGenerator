import { useState, useCallback, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { useReducer } from 'react';


function App() {
  const [Length, setLenght]= useState(8);
  const [numberAllow, setNumberAllowed]= useState(false);
  const [charAllowed, setcharAllowed]=useState(false);
  const [Password, setPassword]= useState("");
  //use refhook
  const passwordRef=useRef(null);
 // usecallback hook
  const passwordGenerator= useCallback(()=>
  {
     let pass=""
     let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

     if(numberAllow)
     {
       str+="0123456789"
     }
     if(charAllowed)
     {
       str+="!@#$%&*{}[]"

     }

     for(let i=1;i<=Length;i++)
     {
       let char= Math.floor(Math.random()*str.length+1)
       pass +=str.charAt(char)
     }
     setPassword(pass)
  }, [Length, numberAllow, charAllowed, setPassword]) //We are oprimizing here in dependency
   //useeffecthook
   const copyFromClipBrd=useCallback(()=>{
      passwordRef.current?.select()
      window.navigator.clipboard.writeText(Password)
   },[Password])
  useEffect(()=> {
    passwordGenerator()
  }, [Length, numberAllow, charAllowed, passwordGenerator]) // here we checking if onchange event triggerd in this dependencies generate new password

  return (  
    <>
         <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500'>
          <h1 className='text-white text-center'>Password generator</h1>
          <div className='flex shadow rounded-lg overflow-hidden mb-4'>
       <input
         type="text"
         value={Password}
         className="outline-none w-full    py-1 px-3 bg-white text-black     placeholder-gray-500"
        placeholder="Password"
        ref={passwordRef}
         readOnly
         />
         <button onClick={copyFromClipBrd}
          className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>copy</button>
          </div>
           <div className='flex text-sm gap-x-2'>
            <div className='flex items-center gap-x-1 text-sm'>
              <input type="range"
              min={8} max={100} value={Length} className='w-full h-2 bg-white rounded-lg appearance-none cursor-pointer accent-blue-500'
              onChange={(e)=>{
                setLenght(e.target.value)
              }} />
             <label>Length:{Length}</label>
            </div>
            <div className='flex items-center gap-x-1'> 
             <input type="checkbox"
             defaultChecked={numberAllow}
             id='numberInput'
             onChange={()=>{
              setNumberAllowed((prev)=> !prev)
             }} />
             <label htmlFor="numberInput">Numbers</label>
            </div>
            <div className='flex items-center gap-x-1'>
              <input type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              onChange={()=>
              {
                 setcharAllowed((prev)=> !prev)
              }
              } />
              <label htmlFor="charcterInput">Characters</label>

            </div>
           </div>
         </div>
    </>
  )
}

export default App
