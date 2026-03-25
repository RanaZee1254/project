import React from 'react'
import { Bookmark } from 'lucide-react'
const Card = (props) => {
  return (
  <div className='main'>
    < div className='card'>
    <div>
        <div className="top">
        <img className="top img" src={props.logo} alt="logo"/>
       
        <h1>{props.company}</h1>
        <button >Save <Bookmark size={10}/></button>
    </div>
    <div className="centre">
        <h3>{props.company} <span>{props.date}</span></h3>
        <h2>{props.post}</h2>
        <div className="tag">
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
        </div>
    </div>
    </div>
    <div className="bottom">
            <div>
                <h3>{props.salary}</h3>
                <p>{props.location}</p>
            </div>
                <button onClick={() => alert('Do you want to apply?')}>Apply Now</button>
        </div>
    </div>
    </div>

  )
}
export default Card
