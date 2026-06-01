import React from 'react'
import Card from './components/Card'
import NavBar from './components/NavBar'

const App = () => {
  return (
    <div>
      {/* <div className='card'>
        <h1>Shraddha Verma</h1>
        <p> Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, at!
        </p>
      </div> */}
      <NavBar/>
      <Card />
    </div>
  )
}

export default App