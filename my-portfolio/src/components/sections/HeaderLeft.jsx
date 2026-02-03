import React from 'react';
import { BiHome, BiRightArrowAlt } from 'react-icons/bi';
import { FcViewDetails } from 'react-icons/fc';
import { GiGiftOfKnowledge } from 'react-icons/gi';
import { MdCastForEducation } from 'react-icons/md';
import { RiContactsBook3Fill } from 'react-icons/ri';
import { TbListDetails } from 'react-icons/tb';

const HeaderLeft = () => {
    return (
        <div className='md:flex-[1]'>
            <div className='min-h-screen top-0 hidden md:sticky md:flex items-center justify-center bg-zinc-950 text-teal-600'>
                <ul className='flex flex-col gap-10'>
                    {["home", "experience", "background", "about", "contact"].map((item) =>(
                        <li key={item} className='flex items-center justify-start cursor-pointer font-medium transition-all duration-200 group sm:text-lg md:text-xl xl:text-3xl'>
                            <BiRightArrowAlt className='text-4xl -translate-x-5 opacity-0 transform transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0'/>
                            <a href={`#${item}`} className='transition-all duration-200 hover:translate-x-3 uppercase'>{item}</a>
                        </li>
                    ))}
                </ul>
            </div>

            <div className='fixed left-0 right-0 top-0 z-10 flex justify-evenly bg-teal-600 p-5 text-white md:hidden'>
                <a href='#home' className='flex flex-col items-center justify-center'>
                    <BiHome className='text-2xl'/>
                    <span className='text-xs'>Home</span>
                </a>
                <a href='#experience' className='flex flex-col items-center justify-center'>
                    <GiGiftOfKnowledge className='text-2xl'/> 
                    <span className='text-xs'>Experience</span>
                </a>
                <a href='#background' className='flex flex-col items-center justify-center'>
                    <MdCastForEducation className='text-2xl'/>
                    <span className='text-xs'>Background</span>
                </a>
                <a href='#about' className='flex flex-col items-center justify-center'>
                    <TbListDetails  className='text-2xl'/>
                    <span className='text-xs'>About</span>
                </a>
                <a href='#contact' className='flex flex-col items-center justify-center'>
                    <RiContactsBook3Fill className='text-2xl'/>
                    <span className='text-xs'>Contacts</span>
                </a>
            </div>
        </div>
    );
};

export default HeaderLeft;