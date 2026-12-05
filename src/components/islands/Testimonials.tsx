import React, { useRef, useState } from 'react';

interface TestimonialItem {
  headline: string;
  quote: string;
  author: string;
  role: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    headline: 'Aroma you notice the moment it hits the pan',
    quote:
      'We switched to Pressly Black Mustard Oil for our daily tadka and pickles. The pungency is unmistakable—just like the oil we used to get straight from our village mill.',
    author: 'Ananya Sharma',
    role: 'Home Cook · Jaipur',
  },
  {
    headline: 'Pure, unrefined, and zero heaviness',
    quote:
      'Yellow Mustard Oil has become our everyday staple for sautéing and frying. Light on the stomach and zero artificial aftertaste.',
    author: 'Rohan Kulkarni',
    role: 'Family Kitchen · Pune',
  },
  {
    headline: 'Our festive hampers were a hit',
    quote:
      'Ordered 5L packs and glass-bottled jaggery hampers for Diwali gifting. Every batch arrived fresh, sealed, and lab-tested.',
    author: 'Meera Nair',
    role: 'Boutique Grocer · Bengaluru',
  },
  {
    headline: 'Finally, coconut oil that smells like fresh coconut',
    quote:
      'I use Pressly Virgin Coconut Oil for both South Indian cooking and hair care. Knowing it is raw and unrefined makes all the difference.',
    author: 'Karthik Iyer',
    role: 'Home Chef · Chennai',
  },
  {
    headline: 'Sulphur-free jaggery we trust for our kids',
    quote:
      'Swapped out refined white sugar for Pressly Natural Jaggery six months ago. Rich caramel depth in chai and kheer without any chemical aftertaste.',
    author: 'Priya Deshmukh',
    role: 'Nutritionist · Mumbai',
  },
  {
    headline: 'Consistent quality for our restaurant kitchen',
    quote:
      'Ordering 5L cold-pressed mustard oil directly via WhatsApp is effortless. Every batch has the exact same golden clarity and aroma.',
    author: 'Vikramjeet Singh',
    role: 'Restaurateur · Chandigarh',
  },
];

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = containerRef.current;
    const cursor = cursorRef.current;
    if (!container || !cursor) return;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cursor.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
  };

  return (
    <section className="py-20 md:py-28 bg-bg-primary border-t border-line-subtle">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 items-start gap-4 mb-10">
          <p
            className="text-xs font-bold uppercase tracking-[0.14em] text-ink-primary"
            style={{ fontFamily: 'Satoshi, "Satoshi Fallback", "Helvetica Neue", Arial, sans-serif' }}
          >
            Testimonials
          </p>
          <h2
            className="md:justify-self-center text-left md:text-center text-[36px] sm:text-[52px] font-bold uppercase leading-[0.98] tracking-[-0.03em] text-ink-primary"
            style={{ fontFamily: 'Satoshi, "Satoshi Fallback", "Helvetica Neue", Arial, sans-serif' }}
          >
            Apparently,
            <br />
            They Like Us
          </h2>
          <div className="hidden md:block" />
        </div>

        <div
          ref={containerRef}
          onClick={handleNext}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setCursorVisible(true)}
          onMouseLeave={() => setCursorVisible(false)}
          role="button"
          tabIndex={0}
          aria-label="Next testimonial"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleNext();
            }
          }}
          className="relative rounded-[24px] bg-[#FFD900] px-6 sm:px-12 py-16 sm:py-24 overflow-hidden cursor-pointer select-none"
        >
          <div
            ref={cursorRef}
            aria-hidden="true"
            className={`hidden md:inline-flex pointer-events-none fixed md:absolute top-0 left-0 z-50 h-11 w-11 items-center justify-center rounded-full bg-[#162214] text-white shadow-lg transition-opacity duration-150 ${
              cursorVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17 17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </div>
          <div className="relative mx-auto max-w-2xl min-h-[280px] sm:min-h-[260px] flex items-center justify-center">
            {TESTIMONIALS.map((item, idx) => {
              const offset = (idx - activeIndex + TESTIMONIALS.length) % TESTIMONIALS.length;
              const isFront = offset === 0;
              const transforms = [
                { rotate: 0, x: 0, y: 0 },
                { rotate: -9, x: -16, y: -12 },
                { rotate: 8, x: 18, y: 10 },
                { rotate: -5, x: 10, y: -16 },
                { rotate: 11, x: -14, y: 14 },
                { rotate: -12, x: 12, y: 6 },
              ];
              const { rotate, x, y } = transforms[offset % transforms.length];
              const scale = isFront ? 1 : 0.98;
              const zIndex = TESTIMONIALS.length - offset;

              return (
                <div
                  key={item.author}
                  className={`absolute inset-x-0 rounded-[18px] bg-bg-primary border border-[#162214]/25 p-7 sm:p-10 shadow-[0_18px_40px_-10px_rgba(22,34,20,0.22)] transition-all duration-500 ease-out ${
                    isFront ? '' : 'pointer-events-none opacity-95'
                  }`}
                  style={{
                    transform: `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg) scale(${scale})`,
                    zIndex,
                  }}
                >
                  <h3
                    className="text-xl sm:text-2xl font-bold text-[#162214] text-center"
                    style={{
                      fontFamily: 'Satoshi, "Satoshi Fallback", "Helvetica Neue", Arial, sans-serif',
                    }}
                  >
                    {item.headline}
                  </h3>

                  <p className="mt-5 text-sm sm:text-base leading-[1.65] text-ink-secondary text-center max-w-xl mx-auto">
                    “{item.quote}”
                  </p>

                  <div className="mt-6 text-center">
                    <p className="text-sm font-bold text-[#162214]">{item.author}</p>
                    <p className="text-xs text-ink-muted">{item.role}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className="hidden sm:flex flex-col gap-2 absolute right-6 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            {TESTIMONIALS.map((_, idx) => (
              <span
                key={idx}
                className={`h-0.5 transition-all duration-300 ${
                  idx === activeIndex ? 'w-5 bg-[#162214]' : 'w-2.5 bg-[#162214]/35'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
