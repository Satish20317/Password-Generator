import { useState,useCallback,useEffect,useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  //ref hook
  const passwordRef =useRef(null)

  const passwordgenerator = useCallback(() => {
    let pass =""
    let str =
       "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
if(numberAllowed)  str +="0123456789"
if(charAllowed) str +="!@#$%^&*()_+-=[]{}|;:',.<>/?`~"

   for( let i = 1; i <= length; i++){
    let char = Math.floor(Math.random() * str.length + 1)
     pass += str.charAt(char)
   }

   setPassword(pass)
  }, [length,numberAllowed,charAllowed,setPassword])

  const copyPasswordToClipbord = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password)
  } , [password])

  useEffect(() => {
    passwordgenerator()
  }, [length,numberAllowed,charAllowed,passwordgenerator])

  return (
   <>
  <div className="w-full max-w-md  shadow-md 
                  rounded-lg px-4 my-8 text-orange-500 bg-gray-800 justify-center
                  items-center">

    <h1 className="text-white text-center my-3">Password Generator</h1>

    <div className="flex shadow rounded-lg overflow-hidden mb-4">
      <input
        type="text"
        value={password}
        className=" bg-amber-50 outline-none w-full py-2 px-3 mb-4"
        placeholder="Password"
        readOnly
        ref={passwordRef}
      />
      <button
      onClick={copyPasswordToClipbord} className='outline-none bg-blue-700 text-white
      px-3 py-0.5 shrink-0 mb-4'>copy</button>

    </div>

    <div className='flex text-sm gap-x-2'>
      <div className='flex items-center gap-x-1'>
        <input 
        type="range" 
        min={8}
        max={100}
        value={length}
        className='cursor-pointer'
        onChange={(e) => {setLength(e.target.value)}}
        />
        <label className='mb-2'>Length:{length}</label>
      </div>

      <div className='flex items-center gap-x-1'>
        <input
         type="checkbox"
         defaultChecked={numberAllowed}
         id='numberInput'
         onChange={() =>{
          setNumberAllowed((prev) => !prev);
         }} />
        <label htmlFor="numberInput">Numbers</label> 
      </div>


      <div className='flex items-center gap-x-1'>
        <input
         type="checkbox"
         defaultChecked={charAllowed}
         id='charInput'
         onChange={() => {
          setCharAllowed((prev) => !prev)
         }} />
         <label htmlFor="charInput">Charcters</label>
      </div>

    </div>

  </div>
</>
  )
}

export default App
