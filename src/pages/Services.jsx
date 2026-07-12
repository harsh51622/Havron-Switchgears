import { motion } from 'framer-motion'
import { FiLayers, FiShield, FiGlobe, FiTrendingUp, FiCheckCircle, FiTool, FiPhoneCall, FiUserCheck, FiFileText } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

export default function Services() {
  const { setIsQuoteOpen } = useTheme()

  const services = [
    {
      title: 'Electrical Solutions & Panel Assembly',
      description: 'Engineering and fabrication of low-voltage (LV) and medium-voltage (MV) distribution boards, APFC panels, and motor control panels matching custom SLD layouts.',
      icon: FiLayers,
      benefits: ['Custom design parameters', 'Electrolytic grade busbars', 'Type-tested structural shells']
    },
    {
      title: 'Industrial Project Supply & Commissioning',
      description: 'Complete MEP supply contracts for factories, warehouses, infrastructure facilities, and smart townships. Our engineers oversee structural layout and breaker installation.',
      icon: FiShield,
      benefits: ['On-site verification audits', 'Coordinated delivery schedules', 'Standards compliance sign-off']
    },
    {
      title: 'Annual Maintenance Contracts (AMC)',
      description: 'Comprehensive preventive maintenance routines including thermal hot-spot imaging, contact resistance checks, and automatic transfer switch (ATS) calibration.',
      icon: FiTool,
      benefits: ['Avoid unexpected outages', 'Minimize contact degradation', 'Regular compliance logging']
    },
    {
      title: 'Professional Installation & Calibration',
      description: 'Installation of high-capacity MCCBs, capacitor banks, and changeover switches. Includes micro-setting configurations and load-balancing adjustments.',
      icon: FiUserCheck,
      benefits: ['Certified technical crew', 'Calibrated test gear', 'Zero residual risks']
    },
    {
      title: 'MEP Engineering Consultancy',
      description: 'Providing consultants, architects, and designers with power flow analysis, breaker coordination studies, and short-circuit fault estimation reports.',
      icon: FiFileText,
      benefits: ['Detailed CAD and layout support', 'Selectivity design charts', 'Cost-optimization strategies']
    },
    {
      title: '24/7 Technical Support Hotline',
      description: 'Immediate engineering helpline support for resolving tripping faults, breaker resets, and phase failures in critical setups like servers or hospitals.',
      icon: FiPhoneCall,
      benefits: ['24/7 engineering team availability', 'Fast field-mobilization', 'Root-cause diagnostic tools']
    }
  ]

  return (
    <div className="bg-white dark:bg-slate-950">
      {/* Header Banner */}
      <section className="bg-slate-950 py-24 text-white relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ec3b1d]">Havron Services</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold sm:text-6xl tracking-tight leading-tight">
            Comprehensive support from blueprints to commissioning
          </h1>
          <p className="mt-6 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-350">
            Beyond supplying premium hardware, Havron offers tailored engineering contracts, AMC inspections, thermal scanning audits, and dedicated support hotlines to maximize grid uptime.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className="flex flex-col justify-between rounded-[2rem] border border-slate-200/60 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm hover:shadow-xl hover:border-[#ec3b1d]/20 transition-all group"
              >
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100 dark:bg-orange-950/20 text-[#ec3b1d]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-[#ec3b1d] transition-colors">{service.title}</h3>
                  <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{service.description}</p>
                </div>
                <div className="mt-6 border-t dark:border-slate-800 pt-5 space-y-2">
                  {service.benefits.map((b, i) => (
                    <div key={i} className="flex items-center gap-2 text-[10px] font-semibold text-slate-700 dark:text-slate-300">
                      <FiCheckCircle className="text-emerald-500 shrink-0 h-4 w-4" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Support banner */}
      <section className="bg-slate-50 dark:bg-slate-900/30 py-20 border-t border-slate-200/50 dark:border-slate-800/40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Need emergency breakdown support or AMC pricing?</h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xl mx-auto">
            Our certified field electricians are on standby to inspect breakers, audit power factors, or draft standard AMC contracts for corporate complexes.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <button
              type="button"
              onClick={() => setIsQuoteOpen(true)}
              className="rounded-full bg-[#ec3b1d] hover:bg-[#c92f14] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-colors"
            >
              Consult an Engineer
            </button>
            <a href="tel:+919876543210" className="rounded-full border border-slate-200 dark:border-slate-800 hover:border-slate-400 px-6 py-3 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 transition-all">
              Call Support Desk
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
