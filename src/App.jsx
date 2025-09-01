import { useState, useCallback, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



function App() {

  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllow] = useState(false)
  const [charAllowed, setCharAllowed] = useState (false)
  const [password, setPassword] = useState("")

  const passGenerator = useCallback ( () => {

    let pass=""
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) str+="0123456789"
    if (charAllowed) str+="~!@#$%^&*()_+{}:?><"

    for (let i=1; i<=length; i++){
      let char= Math.floor(Math.random() * str.length+1)

      pass+= str.charAt(char)
    }
    setPassword(pass)

  }, [length, numberAllowed, charAllowed, setPassword])

  useEffect(()=>{
    passGenerator()
  },[length, numberAllowed, charAllowed, passGenerator])

// UseRef Hook 

  const passwordRef =useRef(null)
  const copytoclipboard = useCallback(()=> {
    passwordRef.current?.select()
    // passwordRef.current?.setselectionRange(0,9);
      window.navigator.clipboard.writeText(password)

  },[password])

  return (
    <>
    
      <div className="w-full max-w-md max-auto shadow-md rounded-lg px-4 my-8 text-orange-500 bg-gray-700 ">
            <h1 className='text-white text-center my-3'>Password Generator</h1>
            <div className='flex shadow rounded-lg overflow-hidden mb-4'>
                <input type="text" 
                className='outline-none w-full py-1 px-3 bg-white mb-7 rounded-l-lg'
                placeholder='Password'
                value={password}
                readOnly
                ref={passwordRef}
                />
                   <button 
                   onClick={copytoclipboard}
                   className='hover:bg-sky-700 outline-none rounded-r-lg mb-7 bg-blue-700 text-white px-3 py-1 overflow-hidden '>Copy</button> 
            </div>
            <div className='flex text-sm gap-x-2'>
              <div className='flex items-center gap-x-1 mb-4'>
                  <input 
                  type="range" 
                  min={8}
                  max={100}
                  value={length}
                  onChange={(e) => {setLength(e.target.value)}}
                  className='cursor-pointer  '
                   />
                   <label >Length:{length}</label>
              </div>
                
                 <div className='flex items-center gap-x-1 mb-4'>
                  <input 
                  type="checkbox" 
                  className='cursor-pointer  '
                     defaultChecked={charAllowed}
                  onChange={() => {
                    setCharAllowed((prev) => !prev)
                  }}
                   />
                   <label >Character</label>
              </div>

                <div className='flex items-center gap-x-1 mb-4'>
                  <input 
                  type="checkbox" 
                  className='cursor-pointer'
                  defaultChecked={numberAllowed}
                  onChange={() => {
                    setNumberAllow((prev) => !prev)
                  }}
                   />
                   <label >Number</label>
              </div>



            </div>
      </div>
    </>
  )
}

export default App
