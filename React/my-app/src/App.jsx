// 12-12-26
import { useState } from 'react'

export default function App() {

  const [count, setCount] = useState(0)

  const incCount = () => {
    setCount(count + 1)
  }

  const decCount = () => {
    if (count > 0) {
      setCount(count - 1)
    }
  }

  return (
    <>
      <p>{count}</p>

      <button onClick={decCount}>----</button>
      <button onClick={incCount}>++++</button>
    </>
  )
}




















// import About from './components/About'
// import Home from './components/Home'
// export default function App() {
//   return (
//     <>
//       <h1>Hello Aadhi</h1>
//       <h2>This is App Component</h2>

//       <Home />
//       <About />    
//     </>
//   )
// }