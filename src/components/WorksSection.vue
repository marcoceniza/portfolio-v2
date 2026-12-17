<script setup>
import { ChevronRight, Info } from 'lucide-vue-next';
import { useCommonStore } from '@/stores/commonStore';

const commonStore = useCommonStore();
</script>

<template>
    <section id="works" class="py-24 max-sm:py-16">
        <div class="max-w-7xl mx-auto px-6">
            <div class="text-center mb-16 section-header">
                <h2 class="text-4xl md:text-5xl font-display font-bold mb-4">My <span class="text-brand">Works</span>
                </h2>
                <p class="text-gray-400 max-w-2xl mx-auto">
                    Throughout my career as a web developer, I have created several simple sample projects,
                    which I would like to share.
                </p>
            </div>

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-animate>
                <div v-for="(project, i) in commonStore.PROJECTS" :key="project.title"
                    class="group relative bg-card rounded-3xl overflow-hidden border border-border hover:border-brand/30 transition-all">
                    
                    <!-- Login Access Icon -->
                    <div v-if="project.showLoginAccess !== false" class="absolute top-4 right-4 z-10">
                        <div class="relative">
                            <a :href="project.link" target="_blank"
                                class="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-brand hover:border-brand/50 hover:bg-brand/10 transition-all">
                                <Info class="w-4 h-4" />
                            </a>
                            
                            <!-- Tooltip on hover -->
                            <div class="absolute top-full right-0 mt-2 w-56 opacity-0 pointer-events-none
                                group-hover:opacity-100 group-hover:pointer-events-auto
                                transition-all duration-200 ease-out translate-y-[-8px] group-hover:translate-y-0">
                                <div class="bg-card border border-border rounded-xl p-4 shadow-xl shadow-black/30">
                                    <p class="text-xs font-bold text-white mb-2 uppercase tracking-widest">Login Access</p>
                                    <div class="space-y-1.5">
                                        <div>
                                            <p class="text-[10px] uppercase tracking-widest text-gray-500">Email</p>
                                            <p class="text-xs text-gray-300 font-mono">admin@example.com</p>
                                        </div>
                                        <div>
                                            <p class="text-[10px] uppercase tracking-widest text-gray-500">Password</p>
                                            <p class="text-xs text-gray-300 font-mono">admin123</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="aspect-video overflow-hidden">
                        <img :src="project.image" :alt="project.title"
                            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            referrerPolicy="no-referrer" />
                    </div>
                    <div class="p-8">
                        <div class="flex gap-2 mb-4 flex-wrap w-full max-w-[320px]">
                            <span v-for="tag in project.tags" :key="tag"
                                class="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-white/5 rounded text-gray-400 whitespace-nowrap">
                                {{ tag }}
                            </span>
                        </div>
                        <h3 class="text-xl font-display font-bold mb-3 group-hover:text-brand transition-colors">
                            {{ project.title }}
                        </h3>
                        <p class="text-sm text-gray-400 mb-6 line-clamp-2">
                            {{ project.description }}
                        </p>
                        <a :href="project.link"
                            target="_blank"
                            class="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-brand transition-colors">
                            VIEW PROJECT
                            <ChevronRight class="w-4 h-4" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
