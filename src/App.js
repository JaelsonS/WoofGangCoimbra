import { lazy, Suspense, useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import SmoothScroll from "@/components/SmoothScroll";
import "@/App.css";

const About = lazy(() => import("@/components/About"));
const Categories = lazy(() => import("@/components/Categories"));
const Areas = lazy(() => import("@/components/Areas"));
const Differentials = lazy(() => import("@/components/Differentials"));
const Reviews = lazy(() => import("@/components/Reviews"));
const Contact = lazy(() => import("@/components/Contact"));
const FinalCta = lazy(() => import("@/components/FinalCta"));
const Footer = lazy(() => import("@/components/Footer"));
const Chatbot = lazy(() => import("@/components/Chatbot"));
const ExitIntent = lazy(() => import("@/components/ExitIntent"));
const Toaster = lazy(() => import("sonner").then((m) => ({ default: m.Toaster })));

function LazyMount({ children, rootMargin = "280px" }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return <div ref={ref}>{show ? children : <div className="min-h-[40vh]" aria-hidden="true" />}</div>;
}

function DeferredWidgets() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const run = () => setReady(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(run, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(run, 2500);
    return () => clearTimeout(t);
  }, []);
  if (!ready) return null;
  return (
    <Suspense fallback={null}>
      <Chatbot />
      <ExitIntent />
      <Toaster position="top-center" richColors closeButton />
    </Suspense>
  );
}

function App() {
  return (
    <SmoothScroll>
      <div className="App">
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <LazyMount>
            <Suspense fallback={null}>
              <About />
              <Categories />
            </Suspense>
          </LazyMount>
          <LazyMount>
            <Suspense fallback={null}>
              <Areas />
              <Differentials />
            </Suspense>
          </LazyMount>
          <LazyMount>
            <Suspense fallback={null}>
              <Reviews />
              <Contact />
              <FinalCta />
            </Suspense>
          </LazyMount>
        </main>
        <LazyMount rootMargin="400px">
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </LazyMount>
        <DeferredWidgets />
      </div>
    </SmoothScroll>
  );
}

export default App;
