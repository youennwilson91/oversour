import React from 'react'
import './Contact.scss'
import { Link, useNavigate } from 'react-router-dom'
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

export default function Contact() {
  const navigate = useNavigate()
  const refBackground = useRef(null)

  // Animation d'entrée de la page
  useGSAP(() => {
    gsap.fromTo('.contact-section', {
      opacity: 0,
    }, {
      opacity: 1,
      duration: 0.5,
      ease: 'power2.inOut'
    })

    gsap.fromTo('.contact-content', {
      opacity: 0,
      y: 30
    }, {
      opacity: 1,
      y: 0,
      duration: 0.75,
      delay: 0.2,
      ease: 'power2.inOut'
    })
  })

  // Navigation avec animation
  const handleNavigate = (e, path) => {
    e.preventDefault()
    
    gsap.to('.contact-section', {
      opacity: 0,
      duration: 0.5,
      ease: 'power2.inOut',
      onComplete: () => {
        navigate(path)
      }
    })
  }

  return (
    <section className='contact-section'>
        <div className='contact-background' ref={refBackground}>
            <img src='./hero-bg-2.png' alt='Contact Background' />
        </div>
        <div className='contact-content'>
            <h1>CONTACT</h1>
            <p>Entrons en contact</p>
        </div>
        <div className='contact-footer'>
            <ul>
                <li>
                    <Link 
                        to="/" 
                        onClick={(e) => handleNavigate(e, '/')}
                    >
                        ACCUEIL
                    </Link>
                </li>
                <li>
                    <Link 
                        to="/realisations" 
                        onClick={(e) => handleNavigate(e, '/realisations')}
                    >
                        REALISATIONS
                    </Link>
                </li>
            </ul>
        </div>
    </section>
  )
}

