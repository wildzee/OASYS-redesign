import VideoThumb from "@/public/images/hero-image-01.jpg";
import ModalVideo from "@/components/modal-video";

export default function HeroHome() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero content */}
        <div className="py-12 md:py-20">
          {/* Trust indicator */}
          <div className="text-center mb-8" data-aos="fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800/40 border border-gray-700/50">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-300">Evolving HR Solutions Since 1996</span>
              <span className="text-xs text-indigo-200/65">• 29 Years of Excellence</span>
            </div>
          </div>

          {/* Section header */}
          <div className="pb-12 text-center md:pb-16">
            <h1
              className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-6 font-nacelle text-4xl font-semibold text-transparent md:text-6xl leading-tight"
              data-aos="fade-up"
              data-aos-delay={100}
            >
              Transform Your HR Operations
            </h1>
            <div className="mx-auto max-w-4xl">
              <p
                className="mb-4 text-2xl text-gray-200 font-medium"
                data-aos="fade-up"
                data-aos-delay={200}
              >
                From Manual Chaos to Automated Excellence
              </p>
              <p
                className="mb-8 text-lg text-indigo-200/75 leading-relaxed"
                data-aos="fade-up"
                data-aos-delay={250}
              >
                OASYS eliminates HR bottlenecks with integrated payroll, recruitment, and workforce management. 
                Join 500+ companies across 8 industries who've streamlined their operations.
              </p>
              
              {/* Value props */}
              <div className="flex flex-wrap justify-center gap-6 mb-10" data-aos="fade-up" data-aos-delay={300}>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>90% Faster Payroll Processing</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Zero Implementation Delays</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>24/7 Expert Support</span>
                </div>
              </div>

              <div className="mx-auto max-w-md sm:flex sm:max-w-none sm:justify-center gap-4">
                <div data-aos="fade-up" data-aos-delay={400}>
                  <a
                    className="btn group mb-4 w-full bg-linear-to-t from-indigo-600 to-indigo-500 bg-[length:100%_100%] bg-[bottom] text-white shadow-[inset_0px_1px_0px_0px_--theme(--color-white/.16)] hover:bg-[length:100%_150%] sm:mb-0 sm:w-auto text-lg px-8 py-4"
                    href="#demo"
                  >
                    <span className="relative inline-flex items-center">
                      Get Free Demo
                      <span className="ml-2 tracking-normal text-white/70 transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                  </a>
                </div>
                <div data-aos="fade-up" data-aos-delay={500}>
                  <a
                    className="btn relative w-full bg-linear-to-b from-gray-800 to-gray-800/60 bg-[length:100%_100%] bg-[bottom] text-gray-300 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-800),var(--color-gray-700),var(--color-gray-800))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] hover:bg-[length:100%_150%] sm:w-auto text-lg px-8 py-4"
                    href="#video"
                  >
                    <span className="flex items-center gap-2">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                      Watch 2-Min Overview
                    </span>
                  </a>
                </div>
              </div>
              
              {/* Social proof */}
              <div className="mt-8 text-center" data-aos="fade-up" data-aos-delay={600}>
                <p className="text-sm text-gray-400 mb-3">Trusted by leading organizations</p>
                <div className="flex justify-center items-center gap-8 opacity-60">
                  <div className="text-xs text-gray-500">Government</div>
                  <div className="text-xs text-gray-500">Hospitality</div>
                  <div className="text-xs text-gray-500">Logistics</div>
                  <div className="text-xs text-gray-500">Aviation</div>
                  <div className="text-xs text-gray-500">Retail</div>
                </div>
              </div>
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay={700}>
            <ModalVideo
              thumb={VideoThumb}
              thumbWidth={1104}
              thumbHeight={576}
              thumbAlt="OASYS HR System Demo"
              video="videos//video.mp4"
              videoWidth={1920}
              videoHeight={1080}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
