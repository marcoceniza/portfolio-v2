<script setup>
import { onMounted, onUnmounted } from 'vue'
import Navbar from '@/components/Navbar.vue'
import MobileMenu from '@/components/MobileMenu.vue'
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import WorksSection from '@/components/WorksSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import Footer from '@/components/Footer.vue'
import { useCommonStore } from '@/stores/commonStore'

const { handleScroll, typeWriter, scrollToSection } = useCommonStore()

let observer = null

const handleNavLinkClick = (e) => {
    const link = e.target.closest('[data-scroll]')
    if (!link) return
    e.preventDefault()
    scrollToSection(link.getAttribute('data-scroll'))
}

onMounted(() => {
    window.addEventListener('scroll', handleScroll)
    typeWriter()

    // Intersection Observer for section reveal animations
    const animatedElements = document.querySelectorAll('[data-animate]')

    observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in')
                    observer.unobserve(entry.target)
                }
            })
        },
        {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px',
        }
    )

    animatedElements.forEach((el) => observer.observe(el))

    // Delegated handler — covers desktop, mobile menu, and hero CTA links
    document.addEventListener('click', handleNavLinkClick)
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
    document.removeEventListener('click', handleNavLinkClick)
    if (observer) {
        observer.disconnect()
    }
})
</script>

<template>
    <div class="min-h-screen bg-bg selection:bg-brand selection:text-bg">
        <Navbar />

        <MobileMenu />

        <main>
            <HeroSection />
            <AboutSection />
            <WorksSection />
            <ContactSection />
        </main>

        <Footer />
    </div>
</template>
