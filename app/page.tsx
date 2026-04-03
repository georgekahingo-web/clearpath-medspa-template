import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-white text-black min-h-screen font-sans">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b">
        <h1 className="font-semibold text-lg">Glow Aesthetics</h1>
        <div className="space-x-6 text-sm">
          <a href="#services">Services</a>
          <a href="#booking">Book</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="h-screen relative flex items-center justify-center text-center">
        <div className="absolute inset-0">
          <img
            src="/images/hero.jpg"
            alt="Spa"
            className="w-full h-full object-cover opacity-100"
          />
          <div className="absolute inset-0 bg-white/40"></div>
        </div>

        <div className="relative z-10 px-6">
          <h1 className="text-5xl md:text-6xl font-light mb-6 tracking-tight">
            Radiance, Refined
          </h1>
          <p className="text-lg text-gray-700 mb-8 max-w-xl mx-auto">
            Advanced aesthetic treatments designed to enhance your natural beauty.
          </p>
          <a
            href="#booking"
            className="bg-black text-white px-8 py-4 rounded-full text-sm tracking-wide"
          >
            Book Consultation
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className=" pb-28 px-6 max-w-6xl mx-auto"></section>

        <div className="grid md:grid-cols-3 gap-8">
  {[
    {
      name: "Botox",
      desc: "Smooth fine lines and wrinkles.",
      image: "/images/botox.jpg",
    },
    {
      name: "Facials",
      desc: "Revitalize and refresh your skin.",
      image: "/images/facial.jpg",
    },
    {
      name: "Laser Treatments",
      desc: "Target skin concerns with precision.",
      image: "/images/laser.jpg",
    },
  ].map((service, i) => (
    <div
      key={i}
      className="relative h-[240px] rounded-2xl overflow-hidden group"
    >
      
      {/* IMAGE */}
      <img
        src={service.image}
        alt={service.name}
        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* TEXT */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
        <h3 className="text-white text-2xl font-medium mb-2 drop-shadow-lg">
          {service.name}
        </h3>
        <p className="text-gray-200 text-sm max-w-xs">
          {service.desc}
        </p>
      </div>

    </div>
  ))}
</div>

      {/* ABOUT */}
      <section className="py-28 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <img
            src="/images/spa1.jpg"
            alt="Spa"
            className="rounded-2xl w-full h-[400px] object-cover"
          />

          <div>
            <h2 className="text-4xl font-light mb-6">About Us</h2>
            <p className="text-gray-600 leading-relaxed">
              At Glow Aesthetics, we focus on delivering personalized treatments
              using the latest techniques to help you look and feel your best.
            </p>
          </div>

        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-28 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-light text-center mb-16">Client Results</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            "My skin has never looked better.",
            "Professional and calming experience.",
            "Highly recommend their treatments."
          ].map((text, i) => (
            <div key={i} className="bg-gray-100 p-8 rounded-2xl">
              <p className="text-gray-600">"{text}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* BOOKING */}
      <section id="booking" className="py-28 text-center bg-black text-white">
        <h2 className="text-4xl font-light mb-6">Book Your Visit</h2>

        <p className="mb-10 text-gray-300 max-w-xl mx-auto">
          Schedule your consultation and begin your journey to radiant skin.
        </p>

        <a
          href="https://calendly.com"
          target="_blank"
          className="bg-white text-black px-8 py-4 rounded-full"
        >
          Book Now
        </a>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-400 text-sm">
        © 2026 Clearpath Systems
      </footer>

    </main>
  );
}
