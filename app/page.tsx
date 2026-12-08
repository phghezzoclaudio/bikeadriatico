import CicloturismoMapClient from "@/components/CicloturismoMapClient"
import routes from "@/data/Cycleroutes.json"


export default function VeloVenice() {
  
  return (
    <div className="min-h-screen bg-[#0B1720] text-white font-sans overflow-x-hidden">
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400 to-[#0F4C5C] flex items-center justify-center font-bold text-lg shadow-2xl">
              VV
            </div>

            <div>
              <h1 className="font-bold text-xl tracking-tight">VéloVenice</h1>
              <p className="text-xs text-cyan-200">
                Cycling through the Land of Venice
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm text-white/80">
            <a href="#map" className="hover:text-white transition">
              Map
            </a>
            <a href="#routes" className="hover:text-white transition">
              Routes
            </a>
            <a href="#dashboard" className="hover:text-white transition">
              Dashboard
            </a>
            <a href="#community" className="hover:text-white transition">
              Community
            </a>
            <a href="#experience" className="hover:text-white transition">
              Experiences
            </a>
            <a href="/magazine" className="hover:text-white transition">
             Magazine
            </a>
          </nav>

          <button className="px-5 py-2 rounded-full bg-cyan-400 text-black font-medium hover:scale-105 transition-transform">
            Explore Routes
          </button>
        </div>
      </header>

      <section
        className="relative h-screen flex items-center overflow-hidden"
        style={{
          backgroundImage: "url('/splash-screen.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#0B1720]/50 to-[#0B1720]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center w-full pt-24">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-lg border border-white/10 mb-6">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-sm text-white/80">
                Premium Cycling Experiences
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6 tracking-tight">
              Explore Venice <br /> by Bike
            </h1>

            <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-xl mb-10">
              Discover lagoon roads, hidden villages, gravel adventures and slow travel experiences through Metropolitan Venice.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <button className="px-8 py-4 rounded-2xl bg-cyan-400 text-black font-bold hover:scale-105 transition-transform">
                Start Exploring
              </button>

              <button className="px-8 py-4 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-xl hover:bg-white/20 transition">
                View Routes
              </button>
            </div>

            
          </div>

          <div className="hidden lg:flex justify-end">
            <div className="w-[420px] rounded-[36px] border border-white/10 bg-white/10 backdrop-blur-2xl p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-sm text-white/60">Current Ride</p>
                  <h3 className="text-2xl font-bold">Lagoon Loop</h3>
                </div>

                <div className="px-4 py-2 rounded-full bg-cyan-400/20 text-cyan-300 text-sm">
                  Live Tracking
                </div>
              </div>

            

              <div className="grid grid-cols-2 gap-4">
                {[
                  ['Distance', '42 km'],
                  ['Speed', '28 km/h'],
                  ['Elevation', '310 m'],
                ].map((item) => (
                  <div
                    key={item[0]}
                    className="rounded-2xl bg-black/20 border border-white/10 p-4"
                  >
                    <p className="text-sm text-white/50">{item[0]}</p>
                    <h4 className="text-2xl font-bold mt-2">{item[1]}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="map" className="max-w-7xl mx-auto px-6 py-24">
          <div className="rounded-3xl overflow-hidden mb-6">
                <CicloturismoMapClient />
              </div>
      </section>
      <section id="routes" className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-cyan-300 uppercase tracking-[0.2em] text-sm mb-3">
              Featured Routes
            </p>

            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Explore Venice by Bike
            </h2>
          </div>

          <button className="hidden md:block px-5 py-3 rounded-2xl bg-white/10 border border-white/10 hover:bg-white/20 transition">
            View All
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {routes.map((route) => (
            <div
              key={route.title}
              className="group rounded-[32px] overflow-hidden bg-white/5 border border-white/10 backdrop-blur-xl hover:scale-[1.02] transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={route.image}
                  alt={route.title}
                  className="h-72 w-full object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute top-5 right-5 px-3 py-2 rounded-full bg-black/40 backdrop-blur-xl text-sm">
                  {route.difficulty}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-4">{route.title}</h3>

                <div className="grid grid-cols-3 gap-4 text-sm text-white/60 mb-6">
                  <div>
                    <p>Distance</p>
                    <h4 className="text-white font-semibold mt-1">
                      {route.distance}
                    </h4>
                  </div>

                  <div>
                    <p>Elevation</p>
                    <h4 className="text-white font-semibold mt-1">
                      {route.elevation}
                    </h4>
                  </div>

                  <div>
                    <p>Time</p>
                    <h4 className="text-white font-semibold mt-1">0h 45m</h4>
                  </div>
                </div>

                <button className="w-full py-4 rounded-2xl bg-cyan-400 text-black font-semibold hover:opacity-90 transition">
                  Save Route
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="dashboard"
        className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center"
      >
        <div>
          <p className="text-cyan-300 uppercase tracking-[0.2em] text-sm mb-3">
            Dashboard
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
            Premium Cycling Tracking
          </h2>

          <p className="text-white/70 text-lg leading-relaxed mb-10 max-w-xl">
            Track every ride with live metrics, weather conditions, route analytics and elevation insights designed for gravel and lagoon adventures.
          </p>

          <div className="grid grid-cols-2 gap-5">
            {[
              'GPX Upload',
              'Live Tracking',
              'Weather Widget',
              'Wind Conditions',
              'Elevation Profile',
              'Ride Statistics',
            ].map((feature) => (
              <div
                key={feature}
                className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5"
              >
                <div className="w-10 h-10 rounded-2xl bg-cyan-400/20 mb-4" />
                <h3 className="font-semibold">{feature}</h3>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-2xl p-6 shadow-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1485965120184-e220f721d03e?q=80&w=1400&auto=format&fit=crop"
            alt="dashboard"
            className="rounded-3xl h-[500px] object-cover w-full"
          />
        </div>
      </section>

      <section id="experience" className="px-6 py-24 bg-white text-black">
        <div className="max-w-7xl mx-auto">
          <p className="text-[#0F4C5C] uppercase tracking-[0.2em] text-sm mb-3">
            Experiences
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-14 tracking-tight">
            Beyond the Ride
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              'Bike & Boat Tours',
              'Bacari Food Rides',
              'Sunset Gravel Sessions',
              'Hidden Lagoon Villages',
            ].map((exp) => (
              <div
                key={exp}
                className="rounded-[32px] bg-[#F8FAFC] p-8 shadow-xl border border-black/5 hover:-translate-y-2 transition"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#0F4C5C] mb-6" />

                <h3 className="text-2xl font-bold mb-3">{exp}</h3>

                <p className="text-black/60 leading-relaxed">
                  Curated cycling experiences through the most beautiful hidden areas around Venice.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="community" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-cyan-300 uppercase tracking-[0.2em] text-sm mb-3">
            Community
          </p>

          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">
            Ride Together
          </h2>

          <p className="text-white/70 text-lg leading-relaxed">
            Join local riders, discover hidden routes and share your cycling adventures through the Venetian territory.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {[
            {
              name: 'Marco B.',
              role: 'Gravel Explorer',
            },
            {
              name: 'Elena R.',
              role: 'Lagoon Rider',
            },
            {
              name: 'Andrea V.',
              role: 'Bikepacking Guide',
            },
          ].map((rider) => (
            <div
              key={rider.name}
              className="rounded-[32px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl"
            >
              <img
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop"
                alt="community"
                className="h-72 w-full object-cover"
              />

              <div className="p-6">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-full bg-cyan-400" />

                  <div>
                    <h4 className="font-semibold">{rider.name}</h4>
                    <p className="text-sm text-white/50">{rider.role}</p>
                  </div>
                </div>

                <p className="text-white/70 leading-relaxed mb-6">
                  “The best cycling experience around Venice. Incredible roads, atmosphere and hidden spots.”
                </p>

                <button className="w-full py-4 rounded-2xl bg-white/10 hover:bg-white/20 transition">
                  Follow Rider
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 py-10 px-6 text-center text-white/50">
        <div className="flex justify-center items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyan-400 to-[#0F4C5C] flex items-center justify-center font-bold">
            VV
          </div>

          <span className="font-semibold text-white">
            VéloVenice By Ghezzo Claudio
          </span>
        </div>

        <p>
          Ride the Lagoon — Premium Cycling Experiences across the Land of Venice.
        </p>
      </footer>
    </div>
  )
}