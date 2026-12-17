<script setup>
import { useCommonStore } from '@/stores/commonStore';
import { MapPin, Download, Code2, Mail } from 'lucide-vue-next';

const commonStore = useCommonStore();
</script>

<template>
	<section id="about" class="py-20 max-sm:py-16 bg-card/30">
		<div class="max-w-7xl mx-auto px-6">
			<div class="grid lg:grid-cols-2 gap-16 items-center" data-animate>
				<div class="relative max-lg:hidden">
					<div class="aspect-square glass rounded-3xl p-8 flex items-center justify-center">
						<div
							class="relative w-full h-full bg-linear-to-br from-purple-600 to-indigo-800 rounded-2xl flex items-center justify-center overflow-hidden">
							<div
								class="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,var(--tw-gradient-from)_0%,transparent_70%)]" />
							<div class="text-white text-8xl font-bold opacity-10 select-none max-xl:text-7xl">CODE</div>
							<div class="relative z-10 flex flex-col items-center text-center">
								<div
									class="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-xl border border-white/20 mb-4">
									<Code2 class="w-12 h-12 text-brand" />
								</div>
								<span class="font-display font-bold text-2xl tracking-tight">Full-Stack Dev</span>
							</div>
						</div>
					</div>
				</div>

				<div>
					<h2 class="text-4xl font-display font-bold mb-6 section-header">
						About <span class="text-brand">Me</span>
					</h2>
					<div class="max-sm:text-base space-y-6 text-gray-400 leading-relaxed">
						<p>
							I'm a Full-Stack Web Developer focused on building practical, responsive, and maintainable web applications.
						</p>
						<p>
							My professional experience includes translating Figma designs into functional web interfaces and developing backend APIs using Laravel and CakePHP. I primarily work with PHP, JavaScript, Vue.js, and MySQL, while continuously exploring React, TypeScript, and other modern technologies through personal projects.
						</p>
						<p>
							I also leverage AI-assisted development tools such as GitHub Copilot, Claude Code, and Cursor to improve productivity, troubleshoot issues, and streamline development workflows. I believe effective development still requires strong programming fundamentals, careful code review, and proper testing.
						</p>
					</div>

					<div class="mt-8 grid grid-cols-2 max-sm:grid-cols-1 gap-4">
						<div class="flex items-center gap-3 text-sm">
							<div class="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-brand">
								<MapPin class="w-5 h-5" />
							</div>
							<div>
								<p class="text-white font-medium">Location</p>
								<p class="text-xs">Cebu City, Philippines</p>
							</div>
						</div>
						<div class="flex items-center gap-3 text-sm">
							<div class="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-brand">
								<Mail class="w-5 h-5" />
							</div>
							<div>
								<p class="text-white font-medium">Email</p>
								<p class="text-xs">marcoceniza15@gmail.com</p>
							</div>
						</div>
					</div>

					<a href="@/assets/MARCO_ANGELO_CENIZA_RESUME.pdf" download
						class="mt-10 cursor-pointer w-[250px] max-w-full flex items-center max-sm:mx-auto max-sm:justify-center gap-2 px-6 py-3 bg-brand/10 text-brand font-bold rounded-lg hover:bg-brand hover:text-bg transition-all">
						<Download class="w-5 h-5" />
						DOWNLOAD RESUME
					</a>
				</div>
			</div>

			<!-- Skills Marquee -->
			<div class="mt-24 overflow-hidden" data-animate>
				<div class="skills-marquee-track">
					<div class="skills-marquee-content">
						<div v-for="(skill, i) in [...commonStore.SKILLS, ...commonStore.SKILLS]" :key="skill.name + i"
							class="skills-marquee-item">
							<div class="w-12 h-12 mx-auto bg-white/5 rounded-xl flex items-center justify-center text-brand mb-3 group-hover:scale-110 transition-transform">
								<component :is="skill.icon" class="w-5 h-5" />
							</div>
							<h3 class="font-medium text-white text-sm">{{ skill.name }}</h3>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
</template>

<style>
.skills-marquee-track {
	display: flex;
	width: max-content;
	animation: marquee 40s linear infinite;
}

.skills-marquee-track:hover {
	animation-play-state: paused;
}

.skills-marquee-content {
	display: flex;
	gap: 1.5rem;
	align-items: center;
}

.skills-marquee-item {
	background-color: rgba(255,255,255,0.05);
	backdrop-filter: blur(12px);
	border: 1px solid rgba(255,255,255,0.1);
	padding: 1.5rem;
	border-radius: 0.5rem;
	text-align: center;
	flex-shrink: 0;
	transition: all 0.3s;
	width: 140px;
}

.skills-marquee-item:hover {
	border-color: rgba(0,242,234,0.5);
}

@keyframes marquee {
	0% { transform: translateX(0); }
	100% { transform: translateX(-50%); }
}
</style>
