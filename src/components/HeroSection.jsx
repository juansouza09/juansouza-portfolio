import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Spotlight } from '@/components/ui/spotlight'

const tags = ['Apps', 'Sistemas internos', 'Automação', 'IA aplicada', 'Integrações']
const projectContactLink = 'https://api.whatsapp.com/send?phone=5511980461548&text=Oi%20Juan!%20Vim%20pelo%20seu%20site%20e%20gostaria%20de%20desenvolver%20um%20projeto.%20Posso%20te%20passar%20mais%20detalhes%20para%20avaliarmos?'
const TextEffect = lazy(() => import('@/components/ui/text-effect').then((module) => ({ default: module.TextEffect })))
const LiquidGlassMenu = lazy(() => import('@/components/ui/liquid-glass-menu').then((module) => ({ default: module.LiquidGlassMenu })))
const AnimatedThemeToggle = lazy(() => import('@/components/ui/animated-theme-toggle').then((module) => ({ default: module.AnimatedThemeToggle })))
const SplineScene = lazy(() => import('@/components/ui/splite').then((module) => ({ default: module.SplineScene })))

const StaticThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
    window.localStorage.setItem('theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <button
      type="button"
      onClick={() => setIsDark((current) => !current)}
      aria-label="Alternar tema"
      className="inline-flex h-10 items-center justify-center rounded-xl border border-border/70 bg-background/75 px-3 text-sm text-foreground shadow-sm"
    >
      {isDark ? 'Dark' : 'Light'}
    </button>
  )
}

const HeroSection = () => {
  const heroRef = useRef(null)
  const splineLayerRef = useRef(null)
  const [shouldRenderSpline, setShouldRenderSpline] = useState(() => {
    if (typeof window === 'undefined') return false
    const connection = navigator.connection
    const hasLimitedResources =
      connection?.saveData || (navigator.deviceMemory && navigator.deviceMemory < 4)

    return window.matchMedia('(min-width: 1024px)').matches && !hasLimitedResources
  })
  const [shouldLoadSpline, setShouldLoadSpline] = useState(false)
  const [useStaticHeroEffects, setUseStaticHeroEffects] = useState(() => {
    if (typeof window === 'undefined') return true
    return !window.matchMedia('(min-width: 1024px)').matches
  })
  const [useEnhancedHeroUI, setUseEnhancedHeroUI] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(min-width: 768px)').matches
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)')
    const enhancedUiQuery = window.matchMedia('(min-width: 768px)')
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateSplineVisibility = () => {
      const desktop = mediaQuery.matches
      const connection = navigator.connection
      const hasLimitedResources =
        connection?.saveData || (navigator.deviceMemory && navigator.deviceMemory < 4)
      const allowHeavyHero = desktop && !reducedMotionQuery.matches && !hasLimitedResources
      setShouldRenderSpline(allowHeavyHero)
      setUseStaticHeroEffects(!allowHeavyHero)
      setUseEnhancedHeroUI(enhancedUiQuery.matches)
    }

    updateSplineVisibility()
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', updateSplineVisibility)
      enhancedUiQuery.addEventListener('change', updateSplineVisibility)
      reducedMotionQuery.addEventListener('change', updateSplineVisibility)
    } else {
      mediaQuery.addListener(updateSplineVisibility)
      enhancedUiQuery.addListener(updateSplineVisibility)
      reducedMotionQuery.addListener(updateSplineVisibility)
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', updateSplineVisibility)
        enhancedUiQuery.removeEventListener('change', updateSplineVisibility)
        reducedMotionQuery.removeEventListener('change', updateSplineVisibility)
      } else {
        mediaQuery.removeListener(updateSplineVisibility)
        enhancedUiQuery.removeListener(updateSplineVisibility)
        reducedMotionQuery.removeListener(updateSplineVisibility)
      }
    }
  }, [])

  useEffect(() => {
    if (!shouldRenderSpline) {
      setShouldLoadSpline(false)
      return
    }

    let timeoutId = 0
    let idleId = 0
    const loadSpline = () => setShouldLoadSpline(true)

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(loadSpline, { timeout: 5000 })
    } else {
      timeoutId = window.setTimeout(loadSpline, 3500)
    }

    return () => {
      if (idleId && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId)
      }
      if (timeoutId) {
        window.clearTimeout(timeoutId)
      }
    }
  }, [shouldRenderSpline])

  useEffect(() => {
    if (!shouldRenderSpline || !shouldLoadSpline) return

    const heroElement = heroRef.current
    if (!heroElement) return

    let wasInsideHero = false
    let rafId = null
    let lastEvent = null
    let cachedCanvas = null

    const getCanvas = () => {
      if (cachedCanvas && document.contains(cachedCanvas)) return cachedCanvas
      cachedCanvas = splineLayerRef.current?.querySelector('canvas') ?? null
      return cachedCanvas
    }

    const dispatchMouseMove = (event) => {
      const canvas = getCanvas()
      if (!canvas) return

      const mouseInit = {
        bubbles: true,
        cancelable: false,
        composed: true,
        clientX: event.clientX,
        clientY: event.clientY,
        screenX: event.screenX,
        screenY: event.screenY,
        ctrlKey: event.ctrlKey,
        shiftKey: event.shiftKey,
        altKey: event.altKey,
        metaKey: event.metaKey,
        button: event.button ?? 0,
        buttons: event.buttons ?? 0,
      }

      if (typeof PointerEvent !== 'undefined') {
        canvas.dispatchEvent(
          new PointerEvent('pointermove', {
            ...mouseInit,
            pointerId: event.pointerId ?? 1,
            pointerType: event.pointerType ?? 'mouse',
            isPrimary: event.isPrimary ?? true,
            pressure: event.pressure ?? 0,
          }),
        )
      }

      canvas.dispatchEvent(new MouseEvent('mousemove', mouseInit))
    }

    const dispatchMouseLeave = () => {
      const canvas = getCanvas()
      if (!canvas) return

      if (typeof PointerEvent !== 'undefined') {
        canvas.dispatchEvent(
          new PointerEvent('pointerleave', {
            bubbles: true,
            cancelable: false,
            composed: true,
            pointerId: 1,
            pointerType: 'mouse',
            isPrimary: true,
          }),
        )
      }

      canvas.dispatchEvent(
        new MouseEvent('mouseleave', {
          bubbles: true,
          cancelable: false,
          composed: true,
        }),
      )
    }

    const flushPointer = () => {
      rafId = null
      if (!lastEvent) return

      const event = lastEvent
      lastEvent = null

      const rect = heroElement.getBoundingClientRect()
      const isInsideHero =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom

      if (isInsideHero) {
        dispatchMouseMove(event)
      } else if (wasInsideHero) {
        dispatchMouseLeave()
      }

      wasInsideHero = isInsideHero
    }

    const handleGlobalPointerMove = (event) => {
      lastEvent = event
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(flushPointer)
    }

    window.addEventListener('pointermove', handleGlobalPointerMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', handleGlobalPointerMove)
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
    }
  }, [shouldLoadSpline, shouldRenderSpline])

  return (
    <section id="home" ref={heroRef} className="relative min-h-[100svh] overflow-hidden bg-card">
      <Card className="relative min-h-[100svh] w-full overflow-hidden rounded-none border-0 bg-background shadow-none">
        {useStaticHeroEffects ? (
          <div className="pointer-events-none absolute inset-x-[-12%] top-[-8%] z-[1] h-[45svh] rounded-full bg-white/10 blur-3xl" />
        ) : (
          <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />
        )}

        {shouldRenderSpline && shouldLoadSpline ? (
          <div ref={splineLayerRef} className="absolute inset-0 z-[2] overflow-hidden">
            <Suspense fallback={null}>
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="absolute inset-0 h-full w-full origin-center scale-[0.95] translate-x-[12%] pointer-events-auto opacity-[0.54] transition-all duration-300 ease-out sm:scale-[0.88] sm:translate-x-[16%] sm:opacity-[0.8] lg:scale-[0.9] lg:translate-x-[22%] lg:translate-y-[14%]"
              />
            </Suspense>
          </div>
        ) : null}

        <div className="pointer-events-none absolute inset-y-0 left-0 z-[3] w-full sm:w-[78%] md:w-[66%] lg:w-[62%]" />
        <div className="pointer-events-none absolute inset-0 z-[4] bg-gradient-to-r from-background/95 via-background/78 to-background/42 dark:from-black/88 dark:via-black/64 dark:to-black/24 sm:dark:from-black/86 sm:dark:via-black/58 sm:dark:to-black/22 lg:dark:from-black/84 lg:dark:via-black/54 lg:dark:to-black/20" />
        <div className="pointer-events-none absolute inset-0 z-[4] bg-gradient-to-r from-transparent via-background/25 to-background/55 dark:via-black/22 dark:to-black/52" />

        <div className="pointer-events-none relative z-10 flex min-h-[100svh] flex-col p-4 pb-8 sm:p-6 sm:pb-10 lg:p-10">
          <nav className="pointer-events-auto mb-5 flex items-center gap-2 sm:mb-8 sm:gap-3">
            <a
              href="#home"
              aria-label="Juan Souza — início"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-border/70 bg-background/75 font-display text-sm font-semibold text-foreground shadow-sm transition-colors hover:border-foreground/40 hover:bg-accent"
            >
              JS
            </a>
            <div className="min-w-0 flex-1">
              {useEnhancedHeroUI ? (
                <Suspense fallback={null}>
                  <LiquidGlassMenu
                    className="w-full sm:w-auto"
                    items={[
                      { title: 'Sobre', href: '#home' },
                      { title: 'Projetos', href: '#portfolio' },
                      { title: 'Experiência', href: '#experience' },
                      { title: 'Educação', href: '#education' },
                      { title: 'Mentoria', href: '#mentorship' },
                    ]}
                  />
                </Suspense>
              ) : (
                <div className="flex w-full max-w-full items-center gap-2 overflow-x-auto rounded-full border border-border/70 bg-background/75 p-1 text-[12px] font-semibold text-foreground/80 shadow-sm [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                  {['Sobre', 'Projetos', 'Experiência', 'Educação', 'Mentoria'].map((label, index) => (
                    <a
                      key={label}
                      href={['#home', '#portfolio', '#experience', '#education', '#mentorship'][index]}
                      className="whitespace-nowrap rounded-full px-3 py-1.5"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            {useEnhancedHeroUI ? (
              <Suspense fallback={null}>
                <AnimatedThemeToggle />
              </Suspense>
            ) : (
              <StaticThemeToggle />
            )}
          </nav>

          <div className="pointer-events-none mt-4 w-[92%] max-w-[22rem] sm:mt-10 sm:w-auto sm:max-w-3xl md:mt-24 lg:mt-24">
            <div className="mb-6 sm:mb-8">
              <div className="flex items-center gap-3 text-foreground">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] sm:text-base">
                  Juan Souza
                </p>
                <span className="h-px w-8 bg-border" aria-hidden="true" />
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:text-xs">
                  Software Engineer
                </p>
              </div>
            </div>

            <div className="my-[10px]">
              <p className="my-[10px] inline-flex rounded-full border border-border bg-card/80 px-3 py-1 text-[11px] font-semibold tracking-wide text-foreground backdrop-blur-none md:backdrop-blur-sm sm:text-xs">
                +4 anos solucionando problemas
              </p>

              {useEnhancedHeroUI ? (
                <Suspense
                  fallback={
                    <h1 className="my-[10px] font-display text-[clamp(2.2rem,10vw,4.8rem)] font-medium leading-[1.04] text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
                      Transformando problemas
                      <br />
                      em software
                    </h1>
                  }
                >
                  <TextEffect
                    as="h1"
                    per="line"
                    preset="slide"
                    delay={0.15}
                    segmentWrapperClassName="block overflow-hidden"
                    className="my-[10px] font-display text-[clamp(2.2rem,10vw,4.8rem)] font-medium leading-[1.04] text-foreground sm:text-5xl lg:text-6xl xl:text-7xl"
                  >
                    {`Transformando problemas\nem software`}
                  </TextEffect>
                </Suspense>
              ) : (
                <h1 className="my-[10px] font-display text-[clamp(2.2rem,10vw,4.8rem)] font-medium leading-[1.04] text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
                  Transformando problemas
                  <br />
                  em software
                </h1>
              )}

              <p className="my-[10px] max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-sm">
                Construo produtos, sistemas e automações usados no dia a dia de empresas.
              </p>

              <div className="my-[10px] flex max-w-[22rem] flex-wrap gap-1.5 sm:max-w-none sm:gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-card/70 px-2.5 py-1.5 text-[11px] font-medium text-foreground backdrop-blur-none md:backdrop-blur-sm sm:px-3 sm:text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pointer-events-auto mt-6 mb-8 flex flex-col items-stretch gap-6 sm:mt-8 sm:mb-10 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#portfolio"
              className="inline-flex h-[42px] w-full items-center justify-center rounded-2xl border border-border/80 bg-card/80 px-5 text-sm font-medium text-foreground shadow-none backdrop-blur-none transition-colors md:shadow-sm md:backdrop-blur-sm hover:border-primary/60 hover:bg-accent sm:w-auto dark:border-white/35 dark:bg-transparent dark:text-white dark:hover:border-white dark:hover:bg-white/10"
            >
              Explorar projetos
            </a>
            <a
              href={projectContactLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-[42px] w-full items-center justify-center gap-3 rounded-2xl border border-foreground bg-foreground px-5 text-sm font-semibold text-background transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-foreground/85 sm:w-auto"
            >
              Conversar sobre um projeto
              <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

        </div>
      </Card>
    </section>
  )
}

export default HeroSection
