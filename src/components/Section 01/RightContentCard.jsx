import React from 'react'
import { FaArrowRight } from "react-icons/fa6";


function RightContentCard({ user }) {
    return (
        <div className='relative h-full min-w-[350px] w-[350px] rounded-2xl overflow-hidden shrink-0 hover:scale-105 transition-all duration-300 ease-in-out'>
            <img className='h-full w-full object-cover' src={user.image} alt="" />
            <div className='absolute h-full w-full top-0 left-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent'></div>
            <div className='absolute h-full w-full bottom-0 left-0 text-white p-6 flex flex-col justify-between'>
                <span className='text-2xl font-bold bg-white/20 backdrop-blur-sm w-12 h-12 rounded-full flex items-center justify-center hover:bg-white/30 hover:scale-110 transition-all duration-300 cursor-pointer'>{user.index}</span>
                <div className='flex flex-col gap-6'>
                    <p className='text-base leading-relaxed drop-shadow-2xl font-medium tracking-wide group/text cursor-pointer'>
                        {`Lorem, ipsum dolor sit amet consectetur adipisicing elit. Doloremque itaque esse porro perferendis autem modi!`.split(' ').map((word, index) => (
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
                    <div className='flex justify-between items-center gap-3'>
                        <button className='px-8 py-3 backdrop-blur-md rounded-full font-bold text-sm uppercase tracking-wider hover:scale-105 hover:shadow-lg transition-all duration-500 active:scale-95 relative overflow-hidden group/btn' style={{
                            background: 'rgba(255, 255, 255, 0.25)'
                        }}>
                            <span className='relative z-10'>{user.isSatisfied}</span>
                            <div className='absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500' style={{
                                background: 'linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)',
                                backgroundSize: '400% 400%',
                                animation: 'gradient 15s ease infinite'
                            }}></div>
                        </button>
                        <button className='w-14 h-14 backdrop-blur-md rounded-full flex items-center justify-center hover:scale-110 hover:rotate-45 transition-all duration-500 active:scale-95 shadow-lg group relative overflow-hidden' style={{
                            background: 'linear-gradient(to bottom right, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.1))'
                        }}>
                            <FaArrowRight className='group-hover:translate-x-1 transition-transform duration-300 relative z-10' />
                            <div className='absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500' style={{
                                background: 'linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab)',
                                backgroundSize: '400% 400%',
                                animation: 'gradient 15s ease infinite'
                            }}></div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RightContentCard
