export default function SocialProof() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          {/* Section header */}
          <div className="mx-auto max-w-3xl pb-12 text-center md:pb-16">
            <h2 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              Trusted by Industry Leaders
            </h2>
            <p className="text-lg text-indigo-200/65">
              See how organizations across 8 industries have transformed their HR operations
            </p>
          </div>

          {/* Success metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16" data-aos="fade-up">
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-400 mb-2">500+</div>
              <div className="text-sm text-gray-400">Companies Trust OASYS</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">90%</div>
              <div className="text-sm text-gray-400">Faster Payroll Processing</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">29</div>
              <div className="text-sm text-gray-400">Years of Excellence</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">24/7</div>
              <div className="text-sm text-gray-400">Expert Support</div>
            </div>
          </div>

          {/* Industry showcase */}
          <div className="mb-16">
            <div className="text-center mb-8">
              <h3 className="text-xl font-semibold text-gray-200 mb-2">Serving Diverse Industries</h3>
              <p className="text-indigo-200/65">From hospitality to government, OASYS adapts to your industry's unique needs</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
              {[
                { name: "Hospitality", icon: "🏨", description: "Hotels & Restaurants" },
                { name: "Logistics", icon: "🚛", description: "Supply Chain" },
                { name: "Government", icon: "🏛️", description: "Public Sector" },
                { name: "Retail", icon: "🛍️", description: "Commerce" },
                { name: "Real Estate", icon: "🏢", description: "Property Management" },
                { name: "Aviation", icon: "✈️", description: "Airlines & Airports" },
                { name: "Floristry", icon: "🌸", description: "Flower Industry" },
                { name: "Recreation", icon: "🎯", description: "Entertainment" }
              ].map((industry, index) => (
                <div 
                  key={industry.name}
                  className="text-center p-4 rounded-xl bg-gray-800/30 hover:bg-gray-800/50 transition-colors"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="w-12 h-12 mx-auto mb-2 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                    {industry.name === 'Hospitality' && (
                      <svg className="w-6 h-6 fill-indigo-400" viewBox="0 0 24 24">
                        <path d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V6H1v15h2v-3h18v3h2V10c0-1.66-1.34-3-3-3z"/>
                      </svg>
                    )}
                    {industry.name === 'Logistics' && (
                      <svg className="w-6 h-6 fill-indigo-400" viewBox="0 0 24 24">
                        <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
                      </svg>
                    )}
                    {industry.name === 'Government' && (
                      <svg className="w-6 h-6 fill-indigo-400" viewBox="0 0 24 24">
                        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
                      </svg>
                    )}
                    {industry.name === 'Retail' && (
                      <svg className="w-6 h-6 fill-indigo-400" viewBox="0 0 24 24">
                        <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                      </svg>
                    )}
                    {industry.name === 'Real Estate' && (
                      <svg className="w-6 h-6 fill-indigo-400" viewBox="0 0 24 24">
                        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                      </svg>
                    )}
                    {industry.name === 'Aviation' && (
                      <svg className="w-6 h-6 fill-indigo-400" viewBox="0 0 24 24">
                        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                      </svg>
                    )}
                    {industry.name === 'Floristry' && (
                      <svg className="w-6 h-6 fill-indigo-400" viewBox="0 0 24 24">
                        <path d="M12 22c4.97 0 9-4.03 9-9-4.97 0-9 4.03-9 9zM5.6 10.25c0-1.38 1.12-2.5 2.5-2.5.53 0 1.01.16 1.42.44l-.02.19c0 1.38-1.12 2.5-2.5 2.5-.53 0-1.01-.16-1.4-.44v-.19zM12 5.25c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5S15.88 7.75 14.5 7.75 12 6.63 12 5.25z"/>
                      </svg>
                    )}
                    {industry.name === 'Recreation' && (
                      <svg className="w-6 h-6 fill-indigo-400" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                    )}
                  </div>
                  <div className="text-sm font-medium text-gray-200 mb-1">{industry.name}</div>
                  <div className="text-xs text-gray-400">{industry.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Customer testimonials */}
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-gray-900/50 via-gray-800/25 to-gray-900/50 p-6 rounded-2xl border border-gray-700/50" data-aos="fade-up">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                  <span className="text-blue-400 font-semibold">SH</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-200">Sarah Henderson</div>
                  <div className="text-sm text-gray-400">HR Director, Logistics Corp</div>
                </div>
              </div>
              <p className="text-indigo-200/65 mb-4">
                "OASYS eliminated our payroll bottlenecks completely. What used to take our team 3 days now happens automatically in hours. The compliance features alone saved us from potential penalties."
              </p>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-900/50 via-gray-800/25 to-gray-900/50 p-6 rounded-2xl border border-gray-700/50" data-aos="fade-up" data-aos-delay={200}>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                  <span className="text-green-400 font-semibold">MR</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-200">Michael Rodriguez</div>
                  <div className="text-sm text-gray-400">Operations Manager, Hotel Chain</div>
                </div>
              </div>
              <p className="text-indigo-200/65 mb-4">
                "The implementation was flawless. OASYS team delivered exactly when promised, and the training was comprehensive. Our staff adapted quickly, and we saw immediate improvements in efficiency."
              </p>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-gray-900/50 via-gray-800/25 to-gray-900/50 p-6 rounded-2xl border border-gray-700/50" data-aos="fade-up" data-aos-delay={400}>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
                  <span className="text-purple-400 font-semibold">AK</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-200">Aisha Kumar</div>
                  <div className="text-sm text-gray-400">HR Manager, Government Agency</div>
                </div>
              </div>
              <p className="text-indigo-200/65 mb-4">
                "The 24/7 support is exceptional. Whenever we have questions, the OASYS team responds immediately with expert solutions. It's like having an extended HR team that never sleeps."
              </p>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>

          {/* ROI showcase */}
          <div className="mt-16 text-center bg-gradient-to-r from-indigo-900/20 via-indigo-800/10 to-indigo-900/20 p-8 rounded-2xl border border-indigo-500/20" data-aos="fade-up">
            <h3 className="text-xl font-semibold text-gray-200 mb-4">Average ROI Within 6 Months</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-2xl font-bold text-green-400 mb-2">40+ hrs</div>
                <div className="text-sm text-gray-400">Monthly time savings per HR staff</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-400 mb-2">95%</div>
                <div className="text-sm text-gray-400">Reduction in payroll errors</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-400 mb-2">$50K+</div>
                <div className="text-sm text-gray-400">Average annual cost savings</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}