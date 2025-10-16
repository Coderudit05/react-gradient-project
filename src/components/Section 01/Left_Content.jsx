import React from 'react'
import { FaLocationArrow } from "react-icons/fa";



function Left_Content() {
    return (
        // add the gradient text to customer
        <div className='h-full w-1/3  flex flex-col justify-between p-10 '>
            <div className='space-y-8 mt-10 '>
                <h1 className='text-6xl p-2 font-bold leading-[1.1]' style={{
                    background: 'linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    color: 'transparent'
                }}>Prospective <br /> <span>customer</span> <br />segmentation</h1>
                <p className='text-xl cursor-pointer'>
                    {`Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates velit, rem alias eaque eveniet dignissimos id quam est fugiat dolore.`.split(' ').map((word, index) => (
                        <span 
                            key={index}
                            className='inline-block mr-1 transition-all duration-300 hover:scale-110'
                            style={{
                                backgroundImage: 'linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)',
                                backgroundClip: 'text',
                                WebkitBackgroundClip: 'text',
                                color: 'white',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.color = 'transparent';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.color = 'white';
                            }}
                        >
                            {word}
                        </span>
                    ))}
                </p>
            </div>
            <div className='cursor-pointer text-6xl p-4 rounded-full inline-block transition-all duration-500 ease-out hover:scale-110 hover:rotate-12 hover:shadow-2xl active:scale-95' style={{
                background: 'linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)',
                backgroundSize: '400% 400%',
                animation: 'gradient 15s ease infinite'
            }}>
                <FaLocationArrow style={{ color: 'white' }} className='transition-transform duration-500 hover:translate-x-1 hover:-translate-y-1' />
            </div>
        </div>
    )
}

export default Left_Content
