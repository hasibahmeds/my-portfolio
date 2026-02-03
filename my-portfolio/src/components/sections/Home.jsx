import React from 'react';
import image from "/public/WhatsApp Image 2025-03-17 at 1.46.49 AM.jpeg";
import { FaFacebook, FaGithub, FaInstagram } from 'react-icons/fa';
import RevealOnScroll from './../RevealOnScroll';

const Home = () => {
    return (
        <RevealOnScroll>
        <div id='home' className=' flex min-h-screen w-full items-center justify-center mt-[30px] sm:mt-[0px] md:[0px] lg:mt[0px]'>
            <div className='flex flex-col items-center justify-center gap-8 p-5 text-center '>
            <img src={image} alt='image1' className='w-[210px] h-[210px] object-cover sm:w-[210px] sm:h-[210px] rounded-full ring-2 ring-teal-600'/>

            <div className='space-y-1 sm:space-y-3'>
                <h1 className=' text-teal-500 text-4xl font-semibold md:text-5xl lg:text-6xl'>Hasib Ahmed</h1>
                <h3 className='bg-gradient-to-r from-teal-400 to-teal-500 bg-clip-text text-xl font-semibold text-transparent md:text-2xl lg:text-3xl'>ReactJS Developer</h3>
                <p className='max-w-[500px] text-sm text-gray-400 pt-[10px]'>Focused on continuous learning and building scalable website. I'm eager to tackle new challenges and collaborate with talented teams.</p>
                </div>

                <div className='flex gap-4'>
                <a href="https://www.facebook.com/crakk.141" target="_blank" rel="noopener noreferrer">
                    <FaFacebook className='h-10 w-10 cursor-pointer transition-all duration-300 hover:text-teal-600 md:h-11 md:w-11' />
                </a>
                <a href='https://github.com/FRANKMACKTAVISH' target="_blank" rel="noopener noreferrer"><FaGithub className='h-10 w-10 cursor-pointer transition-all duration-300 hover:text-teal-600 md:h-11 md:w-11' /></a>
                {/* <a href='https://www.instagram.com/kid_pool_10330/' target="_blank" rel="noopener noreferrer">
                <FaInstagram className='h-10 w-10 cursor-pointer transition-all duration-300 hover:text-teal-600 md:h-11 md:w-11' /></a> */}
                </div>

            </div>
        </div>
        </RevealOnScroll>
    );
};

export default Home;