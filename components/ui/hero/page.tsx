import { NoiseBackground } from "@/components/ui/noise-background";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-transparent pt-24 pb-32 overflow-hidden hero-glow">
      {/* Background Pattern Removed for DotGrid */}

      <div className="max-w-screen-xl mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-tan/10 dark:bg-brand-blue/10 border border-brand-tan/20 dark:border-brand-blue/30 text-brand-navy dark:text-brand-cream text-xs font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue"></span>
            </span>
            New: AI Voice Agents v2.0
          </div>

          <h1 className="text-4xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-brand-navy via-brand-blue to-brand-navy/70 dark:from-neutral-100 dark:via-neutral-200 dark:to-neutral-500 mb-8 max-w-screen text-center">
            Meet the Future of Autonomous Communication System.
          </h1>

          {/* Social Proof Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 mb-10">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 dark:bg-white/5 border border-brand-tan/20 dark:border-brand-blue/20 backdrop-blur-sm">
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-brand-blue to-brand-navy border-2 border-white dark:border-[#12121A]"></div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-brand-tan to-brand-blue border-2 border-white dark:border-[#12121A]"></div>
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-brand-navy to-brand-tan border-2 border-white dark:border-[#12121A]"></div>
              </div>
              <span className="text-sm font-medium text-brand-navy dark:text-brand-cream">10,000+ customers</span>
            </div>

            {/* <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 dark:bg-white/5 border border-brand-tan/20 dark:border-brand-blue/20 backdrop-blur-sm">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 fill-yellow-400" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-medium text-brand-navy dark:text-brand-cream">4.9/5</span>
            </div> */}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            {/* Primary CTA with enhanced styling */}
            <button className="group h-14 px-10 rounded-full bg-gradient-to-br from-gray-900 via-[#001A8F] to-black dark:from-brand-blue dark:via-brand-blue dark:to-brand-navy hover:shadow-2xl hover:shadow-brand-blue/30 dark:hover:shadow-brand-blue/40 text-white font-semibold transition-all duration-300 shadow-xl dark:shadow-brand-blue/20 flex items-center gap-2 cursor-pointer border border-white/10 hover:scale-105 relative overflow-hidden">
              <span className="relative z-10">Start Free Trial</span>
              <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            </button>

            {/* Secondary CTA with NoiseBackground */}
            <div className="flex justify-center">
              <NoiseBackground
                containerClassName="w-fit p-1 rounded-full"
                gradientColors={[
                  "rgb(255, 100, 150)",
                  "rgb(100, 150, 255)",
                  "rgb(255, 200, 100)",
                ]}
              >
                <button className="h-full w-full px-8 py-3 rounded-full bg-brand-cream dark:bg-[#12121A] text-brand-navy dark:text-white shadow-[0px_2px_0px_0px_rgba(255,255,255,0.8)_inset,0px_0.5px_1px_0px_rgba(0,0,0,0.1)] dark:shadow-[0px_2px_0px_0px_rgba(255,255,255,0.1)_inset,0px_0.5px_1px_0px_rgba(0,0,0,0.3)] transition-all duration-100 active:scale-98 hover:scale-105 cursor-pointer font-medium flex items-center gap-2">
                  <Play className="w-4 h-4 fill-current" /> Watch Demo
                </button>
              </NoiseBackground>
            </div>
          </div>
        </div>

        {/* Dashboard Preview / Bento Grid */}
        <div className="relative rounded-xl border border-brand-tan/20 dark:border-brand-blue/20 bg-brand-cream/50 dark:bg-[#12121A]/50 p-2 shadow-2xl shadow-brand-navy/10 dark:shadow-brand-blue/5 backdrop-blur-sm">
          {/* Mock Browser/Dashboard Window */}
          <div className="rounded-lg bg-brand-cream dark:bg-[#0A0A0F] border border-brand-tan/10 dark:border-brand-blue/10 overflow-hidden relative aspect-[16/9] md:aspect-[21/9]">

            {/* Sidebar */}
            <div className="absolute left-0 top-0 bottom-0 w-64 bg-brand-navy dark:bg-[#0A0A0F] hidden lg:flex flex-col p-6 z-10 border-r border-brand-tan/10 dark:border-brand-blue/10">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-8 h-8 rounded bg-brand-blue flex items-center justify-center shadow-lg shadow-brand-blue/20">
                  <span className="text-white font-bold">S</span>
                </div>
                <span className="text-brand-cream font-semibold tracking-tight text-lg">Solyrix</span>
              </div>
              {/* Sidebar items */}
              <div className="space-y-1">
                {['Dashboard', 'Campaigns', 'Live Analytics', 'Team Settings'].map((item, i) => (
                  <div key={item} className={`px-4 py-2.5 rounded-lg text-sm font-medium cursor-pointer transition-colors ${i === 0 ? 'bg-white/10 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'}`}>
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-auto">
                <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                  <div className="text-xs text-brand-tan mb-1 font-medium">System Status</div>
                  <div className="text-white text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-green"></span>
                    All systems operational
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="absolute inset-0 lg:left-64 bg-brand-cream/40 dark:bg-[#0A0A0F]/40 p-6 md:p-8 overflow-hidden">
              {/* Header */}
              <div className="flex justify-between items-center mb-8">
                <div className="space-y-1">
                  <h3 className="text-2xl font-semibold text-brand-navy dark:text-white tracking-tight">Campaign Performance</h3>
                  <p className="text-sm text-muted-foreground dark:text-brand-cream/50">Real-time metrics from your active voice agents</p>
                </div>
                <div className="flex gap-3">
                  <div className="w-10 h-10 rounded-full border border-brand-tan/20 dark:border-brand-blue/20 bg-white dark:bg-[#1A1A25] flex items-center justify-center shadow-sm">
                    <span className="text-brand-navy dark:text-white font-bold text-xs">S</span>
                  </div>
                </div>
              </div>

              {/* Bento Grid Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {[
                  { label: 'Total Interactions', value: '24,500', change: '+12.5%', color: 'text-brand-blue', bg: 'bg-brand-blue/5 dark:bg-brand-blue/10' },
                  { label: 'Conversion Rate', value: '4.8%', change: '+2.1%', color: 'text-brand-green', bg: 'bg-brand-green/5 dark:bg-brand-green/10' },
                  { label: 'Avg Call Duration', value: '2m 14s', change: '-5s', color: 'text-brand-navy dark:text-brand-cream', bg: 'bg-brand-navy/5 dark:bg-white/5' }
                ].map((stat) => (
                  <div key={stat.label} className="p-5 rounded-xl border border-brand-tan/15 dark:border-brand-blue/15 bg-white/60 dark:bg-[#12121A]/60 shadow-sm backdrop-blur-md space-y-3">
                    <p className="text-xs font-medium text-muted-foreground dark:text-brand-cream/50 uppercase tracking-wider">{stat.label}</p>
                    <div className="flex items-end justify-between">
                      <h4 className="text-3xl font-bold text-brand-navy dark:text-white tracking-tight">{stat.value}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${stat.color} ${stat.bg}`}>{stat.change}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chart Area Mock */}
              <div className="rounded-xl border border-brand-tan/15 dark:border-brand-blue/15 bg-white/60 dark:bg-[#12121A]/60 p-6 shadow-sm backdrop-blur-md h-64 relative overflow-hidden flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <h4 className="font-semibold text-brand-navy dark:text-white">Interaction Volume</h4>
                  <div className="text-sm text-brand-blue font-medium bg-brand-blue/10 px-3 py-1 rounded-full">Last 24 Hours</div>
                </div>
                <div className="flex-1 flex items-end justify-between gap-2 px-2">
                  {[40, 65, 45, 80, 55, 70, 45, 60, 50, 75, 65, 85, 95, 75, 60, 40, 30, 45, 65, 50].map((h, i) => (
                    <div key={i} className="w-full bg-brand-navy/5 dark:bg-white/5 rounded-t-sm relative group" style={{ height: `${h}%` }}>
                      <div className="w-full bg-brand-blue absolute bottom-0 rounded-t-sm opacity-80 group-hover:opacity-100 transition-all duration-300" style={{ height: `${h * 0.7}%` }}></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
