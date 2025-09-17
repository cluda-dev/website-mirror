<script lang="ts">
    import { onMount, onDestroy } from 'svelte';
    import { gsap } from 'gsap';
    import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

    // Registra o plugin do GSAP
    gsap.registerPlugin(ScrollTrigger);

    const items = [
        {
            title: 'Fast, Accurate Policy Analysis',
            description: 'Review long contracts in minutes with clause-level precision. Cluda highlights key differences, checks coverage against schedules, and ensures nothing gets missed.',
            image: 'https://images.unsplash.com/photo-1599009434802-ca1dd09895e7?q=80&w=2670&auto=format&fit=crop',
            buttonText: 'Get Started'
        },
        {
            title: 'Smarter Comparisons, Clearer Insights',
            description: 'Spot every change, every time. Compare renewals, quotes, or policies side by side and surface only what matters. Generate clear, client-ready reports that showcase your expertise, branded as your own',
            image: 'https://images.unsplash.com/photo-1556888335-23631cd2801a?q=80&w=2653&auto=format&fit=crop',
            buttonText: 'Get Started'
        },
        {
            title: 'Trusted Results You Can Act On',
            description: 'Rely on transparent, consistent outputs you can share with confidence. Whether validating claims, assessing fit, or advising clients, Cluda delivers insights you can trust — every time.',
            image: 'https://images.unsplash.com/photo-1607827448387-a67db1383b59?q=80&w=2670&auto=format&fit=crop',
            buttonText: 'Get Started'
        }
    ];

    let currentItem = items[0];
    let imageElement: HTMLImageElement;
    let contentElement: HTMLDivElement;

    onMount(() => {
        // A timeline principal que controla o scroll
        const masterTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: '.scroll-container',
                pin: true, // Fixa o container na tela
                scrub: 1, // Suaviza a animação
                start: 'top top',
                end: `+=${items.length * window.innerHeight}`,
                onUpdate: self => {
                    // Atualiza o item ativo baseado no progresso do scroll
                    const progress = self.progress;
                    const newIndex = Math.min(Math.floor(progress * items.length), items.length - 1);
                    if (currentItem !== items[newIndex]) {
                        // Faz a transição suave do conteúdo
                        gsap.to(contentElement, { 
                            y: newIndex > items.indexOf(currentItem) ? -50 : 50,
                            opacity: 0,
                            duration: 0.3,
                            onComplete: () => {
                                currentItem = items[newIndex];
                                gsap.fromTo(contentElement, { y: newIndex > items.indexOf(currentItem) ? 50 : -50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 });
                            }
                        });
                        // Faz a transição de fade da imagem
                        gsap.to(imageElement, { opacity: 0, duration: 0.3, onComplete: () => {
                            imageElement.src = items[newIndex].image;
                            gsap.fromTo(imageElement, { opacity: 0 }, { opacity: 1, duration: 0.3 });
                        }});
                    }
                }
            }
        });

        // Adiciona um espaçamento de rolagem para cada item
        items.forEach(() => {
            masterTimeline.to({}, { duration: 1 });
        });
    });

    onDestroy(() => {
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    });
</script>

<div class="overflow-hidden relative w-full py-12">
    <div class="scroll-container w-full h-fit max-h-screen my-4">
        <div class="max-w-7xl mx-auto text-center md:-mb-24">
            <div class="h1 text-5xl text-black sticky mt-40 md:mt-32 -mb-32 md:-mb-40">{currentItem.title}</div>
        </div>
        <article class="w-full min-h-screen flex items-center justify-center">
            <div class="mx-4 lg:mx-8 w-full max-w-7xl">
                <div class="w-full mx-auto min-h-fit overflow-clip bg-black rounded-xl">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-2 min-h-[25em] ">
                        <div bind:this={contentElement} class="text-left text-balance content-center justify-center p-10">
                            <div class="text-surface-500">
                                <div class="h1 lg:h2">{currentItem.title}</div>
                                <!-- <div class="h4 my-4">{currentItem.subtitle}</div> -->
                                <div class="my-4 lg:mb-8 max-w-[80ch] text-balance mx-auto">{currentItem.description}</div>
                                <a href="https://app.cluda.ai/signup" target="_self">
                                    <div class="inline-flex px-8 py-1 min-w-fit bg-primary-600 hover:bg-primary-500 text-surface-500 text-md rounded-full mx-auto">
                                        {currentItem.buttonText}
                                    </div>
                                </a>
                            </div>
                        </div>
                        <div class="preview content-center justify-center">
                            <img 
                                bind:this={imageElement}
                                src="{currentItem.image}" 
                                alt="{currentItem.title}" 
                                class="h-full object-cover md:rounded-r-xl" 
                            />
                        </div>
                    </div>
                </div>
            </div>
        </article>

        <div class="max-w-7xl mx-auto text-center md:-mt-60">
            <div class="h1 text-5xl text-black mt-20">{currentItem.title}</div>
        </div>
    </div>
</div>