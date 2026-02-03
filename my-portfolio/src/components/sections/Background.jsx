import React from 'react';
import RevealOnScroll from '../RevealOnScroll';

const Background = () => {
    return (
        <RevealOnScroll>
        <div id='background' className='flex min-h-screen w-full flex-col items-center justify-center bg-black py-12 px-4'>
            <h1 className='text-teal-500 text-4xl font-semibold md:text-5xl lg:text-6xl mb-[60px]'>Educational Background</h1>

            <div className="w-full max-w-4xl mx-auto overflow-x-auto"> {/* Centered container with max width */}
                <table className='w-full border-collapse text-base md:text-[18px] text-white shadow-lg rounded-lg overflow-hidden bg-black'>
                    <thead className='text-left bg-teal-600'>
                        <tr>
                            <th className='p-3 md:p-5'>Name of Exam</th>
                            <th className='p-3 md:p-5'>Name of Institute</th>
                            <th className='p-3 md:p-5'>Group</th>
                            <th className='p-3 md:p-5'>Year of Passing</th>
                            <th className='p-3 md:p-5'>Result</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className='border-b border-gray-200 hover:bg-zinc-950 transition duration-200'>
                            <td className='p-3 md:p-5'>S.S.C</td>
                            <td className='p-3 md:p-5'>
                                <a href='http://www.dgbhs.edu.bd/' className='text-teal-600 hover:text-teal-800 transition duration-200'>
                                    Dhanmondi Govt. Boy's High School
                                </a>
                            </td>
                            <td className='p-3 md:p-5'>Science</td>
                            <td className='p-3 md:p-5'>2017</td>
                            <td className='p-3 md:p-5'>4.37</td>
                        </tr>
                        <tr className='border-b border-gray-200 hover:bg-zinc-950 transition duration-200'>
                            <td className='p-3 md:p-5'>H.S.C</td>
                            <td className='p-3 md:p-5'>
                                <a href='http://www.dgbhs.edu.bd/' className='text-teal-600 hover:text-teal-800 transition duration-200'>
                                    Tejgaon College
                                </a>
                            </td>
                            <td className='p-3 md:p-5'>Science</td>
                            <td className='p-3 md:p-5'>2019</td>
                            <td className='p-3 md:p-5'>4.58</td>
                        </tr>
                        <tr className='border-b border-gray-200  hover:bg-zinc-950 transition duration-200'>
                            <td className='p-3 md:p-5'>B.Sc. in CSE</td>
                            <td className='p-3 md:p-5'>
                                <a href='https://daffodilvarsity.edu.bd/' className='text-teal-600 hover:text-teal-800 transition duration-200'>
                                    Daffodil International University
                                </a>
                            </td>
                            <td className='p-3 md:p-5'>Science</td>
                            <td className='p-3 md:p-5'>2024</td>
                            <td className='p-3 md:p-5'>3.15</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
        </RevealOnScroll>
    );
};

export default Background;