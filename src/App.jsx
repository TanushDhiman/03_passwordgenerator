import { useState ,useCallback, useEffect , useRef } from 'react'


function App() {
  const [length, setlength] = useState(8)
  const [number, setnumber] = useState(false)
  const [char, setchar] = useState(false)
  const [password, setpassword]= useState("")

  const generatepassword= useCallback( () => {
    let pass=""
    let str= "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (number) str += "0123456789"
    if (char) str += "!@#$%^&*()_+=-[]{}?/"

    for (let i = 1; i <= length; i++) {
    let character = Math.floor(Math.random() * str.length + 1) 
  
    pass += str.charAt(character)
  }
    setpassword(pass)

  },[length,number,char,setpassword])

  const passref = useRef(null)

  useEffect(()=>{
    generatepassword()
  }, [length,number,char,generatepassword])

  const copypasstoclip = useCallback(()=>{
    passref.current?.select()
      window.navigator.clipboard.writeText(password)
  },[password])
  
  return (
     <div className='w-full  max-w-lg mx-auto shadow-md rounded-lg px-4  py-5 my-48 bg-gray-800 text-orange-500'>
      <h1 className='text-white text-center my-3 py-3 text-2xl'>Password generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
       <input
       type='text'
       value={password}
       className='outline-none w-full py-1 px-3  bg-white text-black'
       placeholder='password'
       readOnly
       ref={passref}
       />
        <button
        onClick={copypasstoclip}
        className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 active:scale-95 transition-all duration-100"'>copy</button>
      </div>
      <div className='flex text-sm gap-x-2'>
       <div className='flex items-center gap-x-1'>
        <input 
        type="range"
        min={6}
        max={50}
        value={length} 
        className='cursor-pointer'
        onChange={(e) => {setlength(e.target.value)}}/>
        
        <label>lenght:{length}</label>
       </div>
       <div className='flex items-center gap-x-1'>
         <input 
         type="checkbox"
         defaultChecked={number}
          id="numberInput"
          onChange={() => {
              setnumber((prev) => !prev);
          }}
         />
         <label htmlFor="numberInput">Numbers</label>
       </div>
       <div className="flex items-center gap-x-1">
          <input
              type="checkbox"
              defaultChecked={char}
              id="characterInput"
              onChange={() => {
                  setchar((prev) => !prev )
              }}
          />
          <label htmlFor="characterInput">Characters</label>
      </div>
      </div>
     </div>
  )
}

export default App
