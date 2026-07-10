import React from 'react'

export const Projects = ({pic,pic1,num,info,desc,more,style}) => {
  return (
    <>
    <div style={style} className='divProjectAll'>
            <img className='imgPic' src={pic} alt="" />
            <img className='imgPic1' src={pic1} alt="" />

        <div className='divProject1'>
            <h1 className='h1Project'>{num}</h1>
            <h1>{info}</h1>
            <p className='pProject'>{desc}</p>
            <img src={more} alt="" />
        </div>
    </div>
    </>
  )
}
