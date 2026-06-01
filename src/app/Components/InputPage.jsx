import React,{useState} from 'react'

const InputPage = () => {

    const [input, setInput] = useState('')
    const [debounceInput, setDebounceInput] = useState('')


    const handler= (e)=>{
        setInput(e.target.value)
    }

  return (
    <div>
        <input
        value={input}
        onChange={(e)=>{handler(e)}}
        />
    </div>
  )
}



export default InputPage