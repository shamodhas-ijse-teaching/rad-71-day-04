// ----------- USE REF ----------------------
// import { useRef, useEffect } from "react"

// const App = () => {
//   const ref = useRef(0)

//   console.log(ref)
//   console.log(ref.current) // value is here

//   useEffect(() => {
//     console.log("Component is re-rendered")
//   })

//   const handleClick = () => {
//     ref.current += 1 //  ref.current =  ref.current + 1
//     console.log(ref.current)
//   }

//   return (
//     <div>
//       <button onClick={handleClick}>Click</button>
//     </div>
//   )
// }

// export default App

// import { useRef, useEffect } from "react"

// const App = () => {
//   const inputRef = useRef<any>(null)

//   console.log(inputRef)

//   const handleClick = () => {
//     inputRef?.current.focus()

//     if (inputRef.current) {
//       inputRef.current.style.backgroundColor = "red"
//     }
//   }

//   return (
//     <div>
//       <input ref={inputRef} />
//       <button onClick={handleClick}>Click</button>
//     </div>
//   )
// }

// export default App

// // --------------------- useMemo ------------------------
// import { useState, useMemo } from "react"

// const inputHandler = (value: any) => {
//   let sum = 0
//   for (let i = 0; i < 1000000000; i++) {
//     sum++
//   }
//   return value
// }

// const App = () => {
//   const [name, setName] = useState("")
//   const [email, setEmail] = useState("")

//   // const data =   inputHandler(name)
//   const data = useMemo(() => {
//     inputHandler(name)
//   }, [name])

//   console.log("rendered")

//   return (
//     <div>
//       <input
//         placeholder="name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />
//       <input
//         placeholder="email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//       />
//       <p>{data}</p>
//     </div>
//   )
// }

// export default App

// --------------------- useCallBack ------------------------
import { useState, useEffect, useCallback } from "react"

const App = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [result, setResult] = useState("")

  // component re-render -> function re-create
  // const myFunction = () => {
  //   console.log("My Function is running")
  //   return "Hello"
  // }

  const myFunction = useCallback(() => {
    console.log("My Function is running")
    return "Hello"
  }, [email])

  useEffect(() => {
    console.log("Use Effect running")
    setResult(myFunction())
  }, [myFunction])

  console.log("component re-rendered")

  return (
    <div>
      <input
        placeholder="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <p>{result}</p>
    </div>
  )
}

export default App
