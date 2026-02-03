import React from 'react';
import RevealOnScroll from '../RevealOnScroll';

const Experience = () => {
    return (
            <RevealOnScroll>
        <div id="experience" className='flex min-h-screen w-full flex-col items-center justify-center gap-20 p-14 md:p-20 lg:p-36 '>
            <h1 className='text-teal-500 text-5xl font-semibold md:text-5xl lg:text-6xl'>Experience</h1>
            <div className='flex flex-wrap gap-0 md:flex-nowrap md:gap-10'>
                <div className='flex-1'>
                <div className='relative space-y-1 border-l-2 p-8 text-left'>
                        <h3 className='text-xl font-semibold md:text-2xl'>HTML</h3>
                        <p className='text-sm text-gray-400'>I've spent a lot of time practicing HTML, focusing on creating clean and semantic markup. For example, I built Some projects which allowed me to practice creating complex form structures. I also worked on many complex projects to improve my skills in creating responsive layouts using HTML5 elements.</p>
                        <span className='absolute -left-[11px] top-10 h-5 w-5 rounded-full bg-teal-500'></span>
                    </div>
                    <div className='relative space-y-1 border-l-2 p-8 text-left'>
                        <h3 className='text-xl font-semibold md:text-2xl'>CSS</h3>
                        <p className='text-sm text-gray-400'>I've dedicated significant time to practicing CSS, focusing on mastering specific skills and tools. For example, I'm highly proficient in using Flexbox and Grid for layout design. I've also practiced extensively with CSS animations and transitions to create interactive elements. My projects demonstrate my ability to translate design concepts into clean and efficient CSS code.</p>
                        <span className='absolute -left-[11px] top-10 h-5 w-5 rounded-full bg-teal-500'></span>
                    </div>

                </div>
                <div className='flex-1'>
                <div className='relative space-y-1 border-l-2 p-8 text-left'>
                        <h3 className='text-xl font-semibold md:text-2xl'>JavaScript</h3>
                        <p className='text-sm text-gray-400'>My JavaScript journey is driven by a commitment to continuous learning and exploration. I've spent countless hours practicing and mastering fundamental JavaScript concepts. I'm actively expanding my knowledge of advanced JavaScript patterns, modern frameworks, and best practices.</p>
                        <span className='absolute -left-[11px] top-10 h-5 w-5 rounded-full bg-teal-500'></span>
                    </div>
                        <div className='relative space-y-1 border-l-2 p-8 text-left'>
                        <h3 className='text-xl font-semibold md:text-2xl'>ReactJS</h3>
                        <p className='text-sm text-gray-400'>My experience with React.js is rooted in consistent practice and a commitment to continuous learning. Through numerous personal projects and tutorials, I've developed a solid understanding of React's fundamentals, including component lifecycle, hooks, and state management. I'm actively expanding my knowledge of advanced React patterns and best practices.</p>
                        <span className='absolute -left-[11px] top-10 h-5 w-5 rounded-full bg-teal-500'></span>
                    </div>
                </div>
            </div>
        </div>
        </RevealOnScroll>
    );
};

export default Experience;