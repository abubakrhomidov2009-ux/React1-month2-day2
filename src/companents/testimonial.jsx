import React from 'react'

export const Testimonial = ({pic,info,name,job,style}) => {
  return (
    <>
    <div style={style} className='divTestAll'>
        <img src={pic} alt="" />
        <h3 className='dis'>{info}</h3>
        <h2>{name}</h2>
        <h3 className='dis'>{job}</h3>
    </div>
    </>
  )
}
