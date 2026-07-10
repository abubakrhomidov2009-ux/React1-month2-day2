import React from 'react'

export const MySkills = ({text,icon,style}) => {
  return (
    <>
    <div style={style} className='divIcon'>
        <img src={icon} alt="" />
        <h2 style={style}>{text}</h2>
    </div>
    </>
  )
}
