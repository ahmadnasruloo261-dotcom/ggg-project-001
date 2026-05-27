export default function GerakGeriGasingWebsite() {
  const services = [
    {
      title: 'Film Production',
      description: 'Creative storytelling for commercials, short films, documentaries, and branded content.'
    },
    {
      title: 'Photography',
      description: 'Professional photography services for events, brands, campaigns, and portraits.'
    },
    {
      title: 'Creative Direction',
      description: 'Concept development, visual identity, and cinematic direction tailored to your brand.'
    },
    {
      title: 'Post Production',
      description: 'Editing, color grading, sound design, and motion graphics with a polished finish.'
    }
  ];

  const projects = [
    {
      name: 'Urban Motion',
      type: 'Commercial Campaign'
    },
    {
      name: 'Langit Malam',
      type: 'Short Film'
    },
    {
      name: 'Roots of Culture',
      type: 'Documentary'
    }
  ];

  return (
    <div className="bg-black text-white min-h-screen font-sans">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2070&auto=format&fit=crop"
            alt="Production House"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <p className="uppercase tracking-[0.4em] text-sm text-gray-300 mb-4">
            Production House • Creative Studio
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            GERAK GERI
            <br />
            <span className="text-gray-400">GASING</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8">
            A modern production house focused on cinematic visuals, authentic stories, and bold creative direction.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-black px-8 py-3 rounded-2xl font-semibold hover:scale-105 transition-transform">
              View Projects
            </button>

            <button className="border border-white px-8 py-3 rounded-2xl font-semibold hover:bg-white hover:text-black transition-all">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-gray-400 mb-4">
              About Us
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Bringing movement, emotion, and culture into every frame.
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Gerak Geri Gasing is a creative production house specializing in visual storytelling for brands, artists, and businesses. We combine cinematic aesthetics with meaningful narratives to create impactful productions.
            </p>

            <p className="text-gray-400 leading-relaxed">
              From concept development to final delivery, our team handles every stage with precision and creativity.
            </p>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1974&auto=format&fit=crop"
              alt="Creative Team"
              className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-zinc-950">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.3em] text-sm text-gray-400 mb-4">
            Services
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            What We Do
          </h2>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-black border border-zinc-800 rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="text-5xl font-black text-gray-700 mb-6">
                0{index + 1}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {service.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-6">
          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-gray-400 mb-4">
              Featured Projects
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              Selected Work
            </h2>
          </div>

          <p className="text-gray-400 max-w-lg">
            Every project is crafted with strong visual identity and storytelling built to leave a lasting impression.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl"
            >
              <img
                src={`https://picsum.photos/600/80${index}`}
                alt={project.name}
                className="w-full h-[450px] object-cover group-hover:scale-110 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

              <div className="absolute bottom-0 left-0 p-8">
                <p className="text-gray-300 mb-2">
                  {project.type}
                </p>

                <h3 className="text-3xl font-bold">
                  {project.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-zinc-950">
        <div className="max-w-4xl mx-auto text-center">
          <p className="uppercase tracking-[0.3em] text-sm text-gray-400 mb-4">
            Let’s Work Together
          </p>

          <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
            Ready to create something unforgettable?
          </h2>

          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Gerak Geri Gasing is open for collaborations, campaigns, creative productions, and brand storytelling projects.
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-black border border-zinc-700 rounded-2xl px-6 py-4 w-full md:w-[400px] outline-none focus:border-white"
            />

            <button className="bg-white text-black px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition-transform">
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 px-6 md:px-12 lg:px-24 flex flex-col md:flex-row justify-between items-center gap-4">
        <h3 className="text-2xl font-black tracking-wide">
          GERAK GERI GASING
        </h3>

        <p className="text-gray-500 text-sm">
          © 2026 Gerak Geri Gasing. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
