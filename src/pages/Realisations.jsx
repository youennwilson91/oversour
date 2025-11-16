import React from 'react'
import './Realisations.scss'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

gsap.registerPlugin(ScrollTrigger)

export default function Realisations() {
    const navigate = useNavigate()
    const refSvg = useRef(null)
    const timeoutRef = useRef(null)
    const refBg = useRef(null)
    const refHeroBackground = useRef(null)
    const [mouseposition, setMouseposition] = useState({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2
    })
    const [isMoving, setIsMoving] = useState(false)
    const [isBg1Visible, setIsBg1Visible] = useState(true)
    const bg1 = './hero-bg-4.png'

    // Animation d'entrée de la page
    useGSAP(() => {
        gsap.fromTo('.hero-section', {
            opacity: 0
        }, {
            opacity: 1,
            duration: 0.5,
            ease: 'power2.inOut'
        })
    })

    useGSAP(() => {
        gsap.fromTo('.hero-content', {
            opacity: 0,
        }, {
            opacity: 1,
            duration: .75,
            ease: 'power2.inOut'
        })
    })

    useEffect(() => {
        const handleMouseMove = (e) => {
            const newPosition = {
                x: e.clientX,
                y: e.clientY
            }
            setMouseposition(newPosition)
            
            // Active l'état "en mouvement"
            setIsMoving(true)
            
            // Annule le timeout précédent s'il existe
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current)
            }
            
            // Après 200ms sans mouvement, on considère que la souris s'est arrêtée
            timeoutRef.current = setTimeout(() => {
                setIsMoving(false)
            }, 200)
            
            //console.log(newPosition)
        }

        window.addEventListener('mousemove', handleMouseMove)

        // Cleanup: retire l'event listener quand le composant se démonte
        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current)
            }
        }
    }, [])

    useGSAP(() => {
        if (isBg1Visible) {
            // Afficher bg1, cacher bg2
            gsap.to(refBg.current, {
                opacity: 1,
                duration: 0.5,
                ease: 'power2.inOut'
            })
        }
    }, { dependencies: [isBg1Visible] })

    useGSAP(() => {
        gsap.to(refSvg.current, {
            scale: isMoving ? 5 : 1,
            duration: 0.3,
            ease: 'power2.inOut'
        })
    })

    // Parallaxe du background avec la souris
    useGSAP(() => {
        if (!refHeroBackground.current) return

        const centerX = window.innerWidth / 2
        const centerY = window.innerHeight / 2
        
        // Calcul du déplacement relatif (-1 à 1)
        const moveX = (mouseposition.x - centerX) / centerX
        const moveY = (mouseposition.y - centerY) / centerY
        
        // Intensité du mouvement
        const intensity = 5
        
        gsap.to(refHeroBackground.current, {
            x: moveX * intensity,
            y: moveY * intensity,
            duration: 0.8,
            ease: 'power2.out'
        })
    }, { dependencies: [mouseposition.x, mouseposition.y] })

    // Navigation avec animation
    const handleNavigate = (e, path) => {
        e.preventDefault()
        
        gsap.to('.hero-section', {
            opacity: 0,
            duration: 0.5,
            ease: 'power2.inOut',
            onComplete: () => {
                navigate(path)
            }
        })
    }

  return (
    <section className='hero-section'>
        <div className='hero-background' ref={refHeroBackground}>
            <img ref={refBg} src={bg1} alt='Hero Background 1' style={{ opacity: 1 }} />
        </div>
        <svg 
            className='hero-svg' 
            ref={refSvg}
            width="100%"
            height="100%"
            style={{ 
                position: 'absolute',
                left: 0,
                top: 0,
                width: '100%',
                height: '100%',
                zIndex: 1,
                pointerEvents: 'none',
                opacity: isMoving ? 1 : 0.3,
                transition: 'opacity 0.3s ease-out'
            }}>
            <defs>
                <clipPath id="circle-clip">
                    <circle 
                        cx={mouseposition.x}
                        cy={mouseposition.y}
                        r="50"
                    />
                </clipPath>
            </defs>
            <image 
                href={ bg1 }
                x="0"
                y="0"
                width="100%"
                height="100%"
                preserveAspectRatio="xMidYMid slice"
                clipPath="url(#circle-clip)"
            />
        </svg>
        <div className='hero-content'>
            <h1>STUDIO DE BRANDING POÉTIQUE</h1>
        </div>
        <div className='hero-footer'>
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
                        to="/contact" 
                        onClick={(e) => handleNavigate(e, '/contact')}
                    >
                        CONTACT
                    </Link>
                </li>
            </ul>
        </div>
    </section>
  )
}