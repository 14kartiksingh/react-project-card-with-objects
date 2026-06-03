import React from 'react'
import '/src/card.css'
import { Bookmark } from 'lucide-react';
function Card(props) {
    return (

        <div className="card">
            <div className="top">
                <img src={props.logo} alt="Logo" />
                <button>Save <Bookmark size={17} /></button>
            </div>
            <div className="center">
                <h4>{props.company} <span>{props.posted}</span></h4>
                <h2>{props.role}</h2>
                <div className='tags'>
                    <h4>{props.type}</h4>
                    <h4>{props.level}</h4>
                </div>
            </div>
            <div className="bottom">
                <div className="salary">
                    <h2>{props.salary}</h2>
                    <p>{props.location}</p>
                </div>
                <button>Apply now</button>
            </div>
        </div>

    )
}


export default Card
