import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'
import Navbar from './components/Section1/Navbar'

const App = () => {
  const users=[
    { 
      img:'https://media.istockphoto.com/id/2222587923/photo/ai-coding-assistant-for-software-development-concept-machine-learning-code-programmer-use.jpg?s=2048x2048&w=is&k=20&c=zvntHgZBv8PIJuTODNZOPwX5-4CtklFowqKHQ5femzU=', 
      intro:'', 
      tag:'Satisfied'
    },
    {
      img:'https://media.istockphoto.com/id/1682256689/photo/hispanic-businesswoman-with-arms-crossed-over-white-background.jpg?s=612x612&w=is&k=20&c=69Jo0YcZCpeLyuvCT4Dup8QtJZWoR_BmeyGaBzHXtuo=', 
      intro:'', 
      tag:'UnderServied'
    },
    {
      img:'https://media.istockphoto.com/id/1477871401/photo/portrait-of-happy-young-businesswoman-arms-crossed-with-looking-at-camera-on-white-background.jpg?s=612x612&w=0&k=20&c=uhMwAWEPSVDzWUDkqDimY5AaznfCXy7j30KyJnUuIMQ=', 
      intro:'', 
      tag:'Underbanned'
    }
  ]
  return (
    <div>
      <Section1 users={users}/>
      <Section2/>
      
    </div>
  )
}

export default App