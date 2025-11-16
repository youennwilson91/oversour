import React from 'react'
import './Hero.scss'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
    const navigate = useNavigate()
    const refSvg = useRef(null)
    const timeoutRef = useRef(null)
    const refBg = useRef(null)
    const refBg2 = useRef(null)
    const refBgPreview = useRef(null)
    const refHeroBackground = useRef(null)
    const refHeroSection = useRef(null)
    const [mouseposition, setMouseposition] = useState({
        x: 0,
        y: 0
    })
    const [isMoving, setIsMoving] = useState(false)
    const [isBg1Visible, setIsBg1Visible] = useState(true)
    const [previewImage, setPreviewImage] = useState(null)
    const [currentPreviewSrc, setCurrentPreviewSrc] = useState('./hero-bg-3.png')
    const bg1 = './hero-bg-3.png'
    const bg2 = './hero-bg-4.png'
    
    // Images pour chaque page (à précharger)
    const pageImages = {
        realisations: './hero-bg-4.png',
        contact: './hero-bg-2.png'
    }

    // Préchargement des images
    useEffect(() => {
        Object.values(pageImages).forEach(src => {
            const img = new Image()
            img.src = src
        })
    }, [])

    useGSAP(() => {
        gsap.fromTo('.hero-section-1', {
            opacity: 0,
        }, {
            opacity: 1,
            duration: 0.35,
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
        const heroSection = refHeroSection.current
        if (!heroSection) return

        // Initialiser la position au centre de la section
        const rect = heroSection.getBoundingClientRect()
        setMouseposition({
            x: rect.width / 2,
            y: rect.height / 2
        })

        const updateMousePosition = (clientX, clientY) => {
            const rect = heroSection.getBoundingClientRect()
            
            // Convertir en coordonnées relatives à la section
            const relativeX = clientX - rect.left
            const relativeY = clientY - rect.top
            
            // Contraindre dans les limites de la section
            const x = Math.max(0, Math.min(relativeX, rect.width))
            const y = Math.max(0, Math.min(relativeY, rect.height))
            
            setMouseposition({ x, y })
        }

        const handleMouseMove = (e) => {
            const rect = heroSection.getBoundingClientRect()
            
            // Vérifier si la souris est dans la hero section
            const isInSection = e.clientX >= rect.left && 
                                e.clientX <= rect.right && 
                                e.clientY >= rect.top && 
                                e.clientY <= rect.bottom
            
            if (isInSection) {
                updateMousePosition(e.clientX, e.clientY)
                setIsMoving(true)
                
                // Annule le timeout précédent s'il existe
                if (timeoutRef.current) {
                    clearTimeout(timeoutRef.current)
                }
                
                // Après 200ms sans mouvement, on considère que la souris s'est arrêtée
                timeoutRef.current = setTimeout(() => {
                    setIsMoving(false)
                }, 200)
            } else {
                // Si hors de la section, contraindre aux bords
                updateMousePosition(e.clientX, e.clientY)
            }
        }

        window.addEventListener('mousemove', handleMouseMove)

        // Cleanup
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
            gsap.to(refBg2.current, {
                opacity: 0,
                duration: 0.5,
                ease: 'power2.inOut'
            })
        } else {
            // Cacher bg1, afficher bg2
            gsap.to(refBg.current, {
                opacity: 0,
                duration: 0.5,
                ease: 'power2.inOut'
            })
            gsap.to(refBg2.current, {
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
        if (!refHeroBackground.current || !refHeroSection.current) return

        const rect = refHeroSection.current.getBoundingClientRect()
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        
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

    // Animation de la preview au hover
    useGSAP(() => {
        if (!refBgPreview.current) return
        
        if (previewImage) {
            // Mettre à jour le src avant l'animation
            setCurrentPreviewSrc(previewImage)
            // Fade in vers la nouvelle image
            gsap.to(refBgPreview.current, {
                opacity: 0.5,
                duration: 0.6,
                ease: 'power2.inOut'
            })
        } else {
            // Fade out smooth
            gsap.to(refBgPreview.current, {
                opacity: 0,
                duration: 0.6,
                ease: 'power2.inOut'
            })
        }
    }, { dependencies: [previewImage] })

    // Fonction pour gérer le hover
    const handleLinkHover = (imageSrc) => {
        setPreviewImage(imageSrc)
    }

    const handleLinkLeave = () => {
        setPreviewImage(null)
    }

    // Navigation avec animation
    const handleNavigate = (e, path) => {
        e.preventDefault()
        
        // Anime la sortie
        gsap.to('.hero-section-1', {
            opacity: 0,
            duration: 0.5,
            ease: 'power2.inOut',
            onComplete: () => {
                navigate(path)
            }
        })
    }

  return (
    <>
    <section className='hero-section-1' ref={refHeroSection}>
        <div className='hero-background' ref={refHeroBackground}>
            <img ref={refBg} src={bg1} alt='Hero Background 1' style={{ opacity: 1 }} />
            <img ref={refBg2} src={bg2} alt='Hero Background 2' style={{ opacity: 0 }} />
            <img 
                ref={refBgPreview} 
                src={currentPreviewSrc} 
                alt='Preview Background' 
                style={{ opacity: 0, pointerEvents: 'none' }} 
            />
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
                href={bg1}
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
                <li 
                    onMouseEnter={() => handleLinkHover(pageImages.realisations)}
                    onMouseLeave={handleLinkLeave}
                >
                    <Link 
                        to="/realisations" 
                        onClick={(e) => handleNavigate(e, '/realisations')}
                    >
                        REALISATIONS
                    </Link>
                </li>
                <li 
                    onMouseEnter={() => handleLinkHover(pageImages.contact)}
                    onMouseLeave={handleLinkLeave}
                >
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

    <section className='hero-section-2'>
        
    </section>
    </>
  )
}