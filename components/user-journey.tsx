export default function UserJourney() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-12 text-center md:pb-16">
            <h2 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              Your Path to HR Excellence
            </h2>
            <p className="text-lg text-indigo-200/65">
              From overwhelmed to optimized in 4 simple steps
            </p>
          </div>

          {/* Journey steps */}
          <div className="relative">
            {/* Connection line */}
            <div className="absolute left-1/2 top-0 h-full w-px bg-gradient-to-b from-indigo-500/20 via-indigo-500/40 to-indigo-500/20 transform -translate-x-1/2 hidden lg:block"></div>
            
            <div className="space-y-12 lg:space-y-16">
              {/* Step 1 */}
              <div className="relative flex flex-col lg:flex-row items-center gap-8" data-aos="fade-up">
                <div className="lg:w-1/2 lg:pr-12">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-500/20 border-2 border-indigo-500">
                      <span className="text-indigo-400 font-semibold">1</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-200">Discover Your Pain Points</h3>
                  </div>
                  <p className="text-indigo-200/65 mb-6">
                    Are you spending hours on manual payroll? Struggling with compliance? 
                    Missing recruitment deadlines? You're not alone - 73% of HR teams face these exact challenges.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span>Manual data entry errors</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span>Compliance headaches</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span>Disconnected systems</span>
                    </div>
                  </div>
                </div>
                <div className="lg:w-1/2 lg:pl-12">
                  <div className="bg-gradient-to-br from-gray-900/50 via-gray-800/25 to-gray-900/50 p-6 rounded-2xl border border-gray-700/50">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-red-400 mb-2">40+ hrs/month</div>
                      <div className="text-sm text-gray-400">Average time wasted on manual HR tasks</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative flex flex-col lg:flex-row-reverse items-center gap-8" data-aos="fade-up" data-aos-delay={200}>
                <div className="lg:w-1/2 lg:pl-12">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-500/20 border-2 border-indigo-500">
                      <span className="text-indigo-400 font-semibold">2</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-200">See the OASYS Difference</h3>
                  </div>
                  <p className="text-indigo-200/65 mb-6">
                    Watch how OASYS transforms chaotic HR processes into streamlined workflows. 
                    See real companies reduce payroll time by 90% and eliminate compliance risks.
                  </p>
                  <a 
                    href="#demo" 
                    className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    <span>Watch 2-minute demo</span>
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </a>
                </div>
                <div className="lg:w-1/2 lg:pr-12">
                  <div className="bg-gradient-to-br from-gray-900/50 via-gray-800/25 to-gray-900/50 p-6 rounded-2xl border border-gray-700/50">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-green-400 mb-1">90%</div>
                        <div className="text-xs text-gray-400">Faster Processing</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-400 mb-1">100%</div>
                        <div className="text-xs text-gray-400">Compliance Rate</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-400 mb-1">24/7</div>
                        <div className="text-xs text-gray-400">Support</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-green-400 mb-1">500+</div>
                        <div className="text-xs text-gray-400">Happy Clients</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative flex flex-col lg:flex-row items-center gap-8" data-aos="fade-up" data-aos-delay={400}>
                <div className="lg:w-1/2 lg:pr-12">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-500/20 border-2 border-indigo-500">
                      <span className="text-indigo-400 font-semibold">3</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-200">Experience It Yourself</h3>
                  </div>
                  <p className="text-indigo-200/65 mb-6">
                    Get hands-on with a personalized demo tailored to your industry. 
                    Our experts will show you exactly how OASYS solves your specific challenges.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>30-minute personalized demo</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>Industry-specific scenarios</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span>ROI calculation included</span>
                    </div>
                  </div>
                </div>
                <div className="lg:w-1/2 lg:pl-12">
                  <div className="bg-gradient-to-br from-indigo-900/30 via-indigo-800/20 to-indigo-900/30 p-6 rounded-2xl border border-indigo-500/30">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-indigo-400 mb-2">Free Demo</div>
                      <div className="text-sm text-gray-300 mb-4">See your ROI in real-time</div>
                      <a 
                        href="#demo" 
                        className="btn bg-linear-to-t from-indigo-600 to-indigo-500 text-white px-6 py-2 text-sm"
                      >
                        Book Your Demo
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="relative flex flex-col lg:flex-row-reverse items-center gap-8" data-aos="fade-up" data-aos-delay={600}>
                <div className="lg:w-1/2 lg:pl-12">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-500/20 border-2 border-indigo-500">
                      <span className="text-indigo-400 font-semibold">4</span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-200">Transform Your Operations</h3>
                  </div>
                  <p className="text-indigo-200/65 mb-6">
                    Join the ranks of successful organizations. With our proven implementation methodology 
                    and 24/7 support, you'll be operational faster than you thought possible.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Zero-delay implementation</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Personalized training included</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-300">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Ongoing expert support</span>
                    </div>
                  </div>
                </div>
                <div className="lg:w-1/2 lg:pr-12">
                  <div className="bg-gradient-to-br from-green-900/30 via-green-800/20 to-green-900/30 p-6 rounded-2xl border border-green-500/30">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400 mb-2">Success</div>
                      <div className="text-sm text-gray-300">Your HR transformation complete</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}