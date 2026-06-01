import React from 'react'

const App = () => {
  // function btnClick(){
  //   console.log('button is clicked');
  // }

  // function mousEnter(){
  //   console.log("mouse is entered");
  // }
  // function inputChanging(val){
  //   console.log(val);
  // }

  const pageScrolling = (elem)=>{
    if(elem>0){
      console.log("seedha scrolling");
      
    }else{
      console.log("ultaScrolling");
      
    }
  }


  // inputbox class= inout
  function onscrolling(val){
    console.log(val);
  }

  return (
    // <div>
    //   <input onChange={function(elem){
    //     inputChanging(elem.target.value)
    //   }} type='text' placeholder="Enter Name"></input>
    //   <button onMouseEnter={mousEnter} onClick={btnClick}>Click-here</button>
    // </div>

    <div onWheel={(elem)=>{
      pageScrolling(elem.deltaY)
    }}>
      <input className="input" onChange={function(elem){
        onscrolling(elem.target.value);
        
      }} type="text" placeholder="enter your name"></input>
      <div className="page1"></div>
      <div className="page2"></div>
      <div className="page3"></div>
    </div>
  )
}

export default App