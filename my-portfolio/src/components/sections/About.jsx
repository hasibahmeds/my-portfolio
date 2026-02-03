import React from 'react';
import image from "../../../public/WhatsApp Image 2025-03-17 at 1.46.49 AM.jpeg";
import RevealOnScroll from '../RevealOnScroll';

const About = () => {
    return (
        <RevealOnScroll>
        <div id='about' className='flex min-h-screen w-full flex-col items-center justify-center bg-black py-12'>
            <div className="flex flex-col md:flex-row items-center justify-center p-8 max-w-6xl mx-auto rounded-lg shadow-xl shadow-teal-600">
                {/* Image Section */}
                <div className="mb-8 md:mb-0 md:mr-8">
                    <img
                        src={image}
                        alt="Hasib Ahmed"
                        className="w-64 h-64 md:w-72 md:h-72 object-cover shadow-lg shadow-white rounded-lg"
                    />
                </div>

                {/* Text Content */}
                <div className="text-center md:text-left">
                    <h1 className="text-5xl font-bold mb-4 text-teal-500">ABOUT ME</h1>
                    <h2 className="text-2xl mb-4 text-white font-semibold">Hasib Ahmed</h2>
    
                    <div className="space-y-2 text-lg text-gray-100">
                        <div><span className="font-medium">Age:</span> 26</div>
                        <div><span className="font-medium">Gender:</span> Male</div>
                        <div><span className="font-medium">Nationality:</span> Bangladeshi</div>
                        <div><span className="font-medium">District:</span> Dhaka</div>
                        <div><span className="font-medium">Marital Status:</span> Unmarried</div>
                    </div>
                </div>
            </div>
        </div>
        </RevealOnScroll>
    );
};

export default About;