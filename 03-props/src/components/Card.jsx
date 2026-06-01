import React from 'react'

const Card = (props) => {
    console.log(props.user)
  return (
    <div className="card">
        {/* <img classNamw></img> */}
        <img src={props.img} alt={props.user} />
        <h1>{props.user},{props.age}</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
        <button>click</button>
      </div>
  )
}

export default Card