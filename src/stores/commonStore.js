import { ref } from 'vue'
import { defineStore } from 'pinia'
import { Hexagon, Atom, Zap, Wind, Database, Flame, Smartphone, Layers } from 'lucide-vue-next';
import todoImg from '@/assets/todo_img.png'
import boardingImg from '@/assets/boarding_img.png'
import weightImg from '@/assets/weight_img.png'
import rentalImg from '@/assets/rental_img.png'
import converterImg from '@/assets/converter_img.png'

export const useCommonStore = defineStore('common', () => {
    const NAV_LINKS = [
        { name: 'Home', id: '#home', href: '/' },
        { name: 'About', id: '#about', href: '/#about' },
        { name: 'Works', id: '#works', href: '/#works' },
        { name: 'Resume', id: '#resume', href: '/#resume' },
        { name: 'Contact', id: '#contact', href: '/#contact' },
    ]

    const PROJECTS = [
        {
            title: 'Todo Application',
            description: 'A robust task management system built with Vue.js, Typescript, and Tailwind CSS, featuring real-time updates and offline support.',
            image: todoImg,
            tags: ['Vue.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Pinia', 'Expo'],
            link: 'https://mc-dev.site/todo/',
            showLoginAccess: false
        },
        {
            title: 'Rental Expense Manager',
            description: 'A full-stack expense tracking platform built with Laravel, Inertia.js, and Vue.js, featuring rental expense management, PDF report generation, and real-time sync across web and mobile.',
            image: rentalImg,
            tags: ['Laravel', 'Inertia.js', 'Vue.js', 'TypeScript', 'Vite', 'Expo'],
            link: 'https://mc-dev.site/me/rental/login'
        },
        {
            title: 'Boarding House Manager',
            description: 'A comprehensive property management system built with Laravel, Inertia.js, and Vue.js, featuring room management, tenant tracking, and automated billing with offline mobile access.',
            image: boardingImg,
            tags: ['Laravel', 'Inertia.js', 'Vue.js', 'TypeScript', 'Vite', 'Expo'],
            link: 'https://mc-dev.site/boarding/'
        },
        {
            title: 'Weight Tracker',
            description: 'A health tracking platform built with Laravel, Blade, and Expo, featuring device registration, local weigh-in recording with SQLite, and real-time sync across web and mobile.',
            image: weightImg,
            tags: ['Laravel', 'Blade', 'Tailwind CSS', 'Vite', 'Expo', 'SQLite'],
            link: 'https://mc-dev.site/weight-tracker/admin/login'
        },
        {
            title: 'Batch Image Converter',
            description: 'A browser-based batch image converter built with Next.js and TypeScript, supporting WebP, AVIF, JPEG, and PNG conversion with quality control, resize, and metadata stripping — all running locally with zero server uploads.',
            image: converterImg,
            tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'WebAssembly'],
            link: 'https://image-converter-nine-zeta.vercel.app/',
            showLoginAccess: false
        }
    ]

    const SKILLS = [
        { name: 'Vue.js', icon: Hexagon, level: 'Expert' },
        { name: 'React', icon: Atom, level: 'Expert' },
        { name: 'React Native', icon: Smartphone, level: 'Advanced' },
        { name: 'Next.js', icon: Zap, level: 'Expert' },
        { name: 'Nuxt.js', icon: Layers, level: 'Advanced' },
        { name: 'Tailwind CSS', icon: Wind, level: 'Advanced' },
        { name: 'MySQL', icon: Database, level: 'Expert' },
        { name: 'Laravel', icon: Flame, level: 'Expert' },
    ]

    const isScrolled = ref(false);
    const mobileMenuOpen = ref(false);
    const fullText = ref('DEVELOPER');
    const typedText = ref('');

    const handleScroll = () => {
        isScrolled.value = window.scrollY > 50
    }

    const scrollToSection = (sectionId) => {
        console.log(`Scrolling to section: ${sectionId}`);
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    }

    const typeWriter = () => {
        let i = 0;

        const typingInterval = setInterval(() => {
            typedText.value += fullText.value[i];
            i++;

            if (i === fullText.value.length) {
                clearInterval(typingInterval);
            }
        }, 250);
    }

    return {
        NAV_LINKS,
        PROJECTS,
        SKILLS,
        isScrolled,
        mobileMenuOpen,
        handleScroll,
        scrollToSection,
        typeWriter,
        fullText,
        typedText
    }
})
