import React from 'react'
import './Hero.css'
import profile_img from '../../assets/manishbhai.jpg'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div id='home' className='hero'>
      <img src={[profile_img]} alt="" className='profile-img' />
      <h1><span>I'm Manish,</span> Full stack  developer.</h1>
       <p>I am a passionate Full Stack Web Developer with experience in HTML, CSS, JavaScript, React.js, Node.js, Express.js, and MongoDB.

</p> 
      <div className="hero-action">
        <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with me</AnchorLink></div>
      
        <div className="">  <a className="hero-resume"
        href="/manish-cv.pdf"
       target="_blank"
       rel="noopener noreferrer"
       className="hero-resume"
  >
    My Resume
  </a></div> 
      </div>
    </div>
  )
}

export default Hero
