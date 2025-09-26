import { useGSAP } from '@gsap/react'
import { SplitText } from 'gsap/SplitText'
import { gsap } from 'gsap'


gsap.registerPlugin(SplitText)

const Hero = () =>{

    useGSAP(() =>{
        const heroSplit = new SplitText('.title', { type: 'chars,words'});
        const paragraphSplit = new SplitText('.subtitle', { type: 'lines,chars,words'});

        heroSplit.chars.forEach((char) => char.classList.add('text-gradient'))
        gsap.from(heroSplit.chars,
            {
            yPercent : 100,
            duration: 0.8,
            ease: 'expo.in',
            stagger: 0.05
        })
        gsap.from(paragraphSplit.lines, {
            opacity: 0,
            yPercent: 100,
            duration: 1.8,
            ease: 'expo.out',
            stagger: 0.06,
            delay: 1,
        })
        gsap.timeline({
            scrollTrigger:{
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true,
            }
        })
        .to('.left-leaf', { xPercent: -20, yPercent: -200,}, 0)
        .to('.right-leaf', {  yPercent: 200}, 0)

    }, []);
    

  return (
    <>
     <section id="hero" className='noisy'> 
        <h1 className='title'>VELORA</h1>

        <img src="/images/hero-left-leaf.png" alt="left-leaf" className='left-leaf'/>
        <img src="/images/hero-right-leaf.png" alt="right-leaf" className='right-leaf'/>

        <div className='body'>
            <div className='content'>
                <div className='space-y-5 hidden md:block'>
                    <p>Cool. Crisp. Classic.</p>
                     <p className='subtitle'>
                        Sip the Spirit <br /> of Summer
                     </p>
                </div>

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
    </>
  )
}

export default Hero