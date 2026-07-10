import React from 'react'

export const Experience = ({ icon, info, about,style }) => {
    return (
        <>
            <div>
                <div style={style} className='divexpr'>
                    <div className='divmain'>
                        <div className='diviconName'>
                            <img src={icon} alt="" />
                            <h2 className='h2Name'>{info}</h2>
                        </div>
                        <p>Nov 2019 - Present</p>
                    </div>
                    <p>{about}</p>
                </div>
            </div>
        </>
    )
}
