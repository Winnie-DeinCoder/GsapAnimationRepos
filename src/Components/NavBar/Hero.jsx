import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap } from 'gsap';
import { useRef } from 'react';
import { useMediaQuery } from 'react-responsive';

gsap.registerPlugin(SplitText, ScrollTrigger);

const Hero = () =>{
    const videoRef = useRef();
    const videoTimelineRef = useRef();

    
    const isMobile = useMediaQuery({maxWidth: 767});

    useGSAP(() =>{
       
        const heroSplit = new SplitText('.title', { type: 'chars,words'});
        
       
        const subtitleElements = document.querySelectorAll('.subtitle');
        const paragraphSplit = new SplitText(subtitleElements, { type: 'lines,chars,words'});

      
        heroSplit.chars.forEach((char) => char.classList.add('text-gradient'))
        
      
        gsap.from(heroSplit.chars, {
            yPercent : 100,
            duration: 0.8,
            ease: 'power4.out',
            stagger: 0.05
        })
        
        
        gsap.from(paragraphSplit.lines, {
            opacity: 0,
            yPercent: 100,
            duration: 1.0, // Reduced duration for better flow
            ease: 'expo.out',
            stagger: 0.06,
            delay: 0.6, // Start after title finishes
        })

        // 3. Scroll-Based Leaf Animation (Pinning to scroll)
        gsap.timeline({
            scrollTrigger:{
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true, // Links animation progress to scroll position
            }
        })
        .to('.left-leaf', { xPercent: -20, yPercent: -200 }, 0)
        .to('.right-leaf', { xPercent: 20, yPercent: 200 }, 0) // Adjusted right leaf for symmetry

        // 4. Scroll-Based Video Timeline
        const startValue = isMobile ? 'top 50%': 'center 40%';
        const endValue = 'bottom top'; // Simplified endValue to 'bottom top'

        videoTimelineRef.current = gsap.timeline({
            scrollTrigger:{
                trigger: '#hero',
                start: startValue,
                end: endValue,
                scrub: 1, // Added scrub value (1 second) for smoothing
                // Ensure video is available before calling play/pause
                onEnter: () => videoRef.current && videoRef.current.play(),
                onEnterBack: () => videoRef.current && videoRef.current.play(),
                onLeave: () => videoRef.current && videoRef.current.pause(),
                onLeaveBack: () => videoRef.current && videoRef.current.pause(),
            }
        })
        // 🚨 CORRECTED: Added the required 'to' object for fromTo()
        .fromTo(videoRef.current,
            { // FROM State (Start of ScrollTrigger)
                currentTime: 0 ,
                scale: isMobile ? 1 : 1.3,
                opacity: 0.5
            },
            { // TO State (End of ScrollTrigger)
                currentTime: isMobile ? 3 : 5, // Animate video time up to 3 or 5 seconds
                scale: 1,
                opacity: 1,
                ease: 'none' // Use 'none' for scrubbed timeline progress
            }
        )

        // 5. Cleanup Function (Best practice for React + GSAP)
        return () => {
            heroSplit.revert();
            paragraphSplit.revert();
        };

    },[]); // Empty dependency array: runs once on mount
    

  return (
    <>
     <section id="hero" className='noisy'> 
        {/* Title */}
        <h1 className='title'>VELORA</h1>

        {/* Leaf Images */}
        <img src="/images/hero-left-leaf.png" alt="left-leaf" className='left-leaf absolute'/> 
        <img src="/images/hero-right-leaf.png" alt="right-leaf" className='right-leaf absolute'/>

        <div className='body'>
            <div className='content'>
                {/* Block 1 (Desktop) */}
                <div className='space-y-5 hidden md:block'>
                    <p>Cool. Crisp. Classic.</p>
                     <p className='subtitle'>
                        Sip the Spirit <br /> of Summer
                     </p>
                </div>

                {/* Block 2 (All devices) */}
                <div className='view-cocktails'>
                    <p className='subtitle'>
                        Sip, savor, and enjoy the perfect blend of flavors in every cocktail we craft. 
                    </p>
                    <a href="#cocktails" className='button'>
                        View Cocktails
                    </a>
                </div>
            </div>
        </div>

     </section>

     {/* Video Container */}
     {/* NOTE: I added 'absolute' to the images and ensuring the video covers the area */}
     <div className='absolute flex flex-center inset-0 overflow-hidden'> 
       <video 
        ref={videoRef}
        src="/videos/input.mp4" 
        muted
        playsInline
        preload='auto'
        autoPlay
        loop
        className='w-full h-full object-cover' // Ensure video fills its container
       />
     </div>
    </>
  )
}

export default Hero