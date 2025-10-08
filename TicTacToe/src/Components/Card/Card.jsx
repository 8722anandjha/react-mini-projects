import Icons from "../Icons/Icons";
import '../Card/Card.css'
import React from 'react'

const Card = ({player,onPlay, index}) => {
    let icons = <Icons/>
    if(player == 'x'){
        icons = <Icons name='cross'/>
    }else if(player == 'o'){
        icons = <Icons name='circle'/>
    }
  return (
    <div className="card" onClick={()=> onPlay(index)}>
        {icons}
    </div>
  )
}

export default Card