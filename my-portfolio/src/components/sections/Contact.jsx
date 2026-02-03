import React from 'react';
import { FaPhoneVolume } from 'react-icons/fa';
import { FaLocationDot } from 'react-icons/fa6';
import { MdMarkEmailRead } from 'react-icons/md';
import RevealOnScroll from '../RevealOnScroll';

const Contact = () => {
    return (
        <RevealOnScroll>
            <div id='contact' className='min-h-screen w-full flex flex-col items-center justify-center gap-20 p-14 md:p-20 lg:p-36'>
                {/* Heading */}
                <h1 className='text-center font-bold text-5xl text-teal-600 md:text-7xl'>Contact</h1>

                {/* Contact Details */}
                <div className='flex flex-col gap-8'>
                    {/* Phone */}
                    <div className='flex items-center gap-3'>
                        <FaPhoneVolume className='h-10 w-10 cursor-pointer transition-all duration-300 hover:text-teal-600 md:h-11 md:w-11' />
                        <span className='text-lg'>01782092023</span>
                    </div>

                    {/* Location */}
                    <a
                        href='https://www.waze.com/live-map/directions/bd/dhaka-division/dhaka/sobhanbag-officers-quarter-jame-masjid?to=place.ChIJwbFzRay4VTcR_LP57qThKBA'
                        target='_blank'
                        rel='noopener noreferrer'
                        className='flex items-center gap-3'
                    >
                        <FaLocationDot className='h-10 w-10  hover:text-teal-600 transition duration-300 cursor-pointer md:h-11 md:w-11' />
                        <span className='text-lg'>19/4, Sobhanbag Officer's Quarter Jame Masjid</span>
                    </a>

                    {/* Email */}
                    <a
                        href='mailto:chadweekboseman1000@gmail.com'
                        target='_blank'
                        rel='noopener noreferrer'
                        className='flex items-center gap-3 '
                    >
                        <MdMarkEmailRead className='h-10 w-10 hover:text-teal-600 transition duration-300 cursor-pointer md:h-11 md:w-11' />
                        <span className='text-lg'>hasibahmed178209@gmail.com</span>
                    </a>
                </div>
            </div>
        </RevealOnScroll>
    );
};

export default Contact;