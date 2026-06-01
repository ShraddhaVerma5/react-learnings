import React from 'react'
import Card from './components/Card'

const App = () => {
  return (
    <div className='parent'>
      <Card user='shraddha' age={22} img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbGoPkGU5JdKhugCgW_IuFyspsuXHNv7s0xw&s'/>
      <Card user='verma' age={2} img='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST5QweJtSA13bLo0wg32s-mJgQsKOLXU4ZzA&s'/>
    </div>
  )
}

export default App