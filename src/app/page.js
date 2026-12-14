
"use client";

import { useState } from "react";

const WA = "https://wa.me/YOUR_NUMBER?text=Hello%20EV%20Garage";

const services = [
  {
    no: "01",
    title: "EV Scooter Sales",
    desc: "Discover modern electric scooters for smarter everyday commuting.",
    icon: "01",
  },
  {
    no: "02",
    title: "Battery Diagnostics",
    desc: "Battery health inspection, charging support and replacement assistance.",
    icon: "02",
  },
  {
    no: "03",
    title: "Motor & Controller",
    desc: "Professional motor, controller and electrical troubleshooting.",
    icon: "03",
  },
  {
    no: "04",
    title: "Complete Maintenance",
    desc: "Regular inspections, brakes, tyres and complete scooter care.",
    icon: "04",
  },
];

const reasons = [
  ["EV SPECIALISTS", "Electric vehicle focused service solutions."],
  ["QUALITY FIRST", "Careful inspections and professional maintenance."],
  ["CUSTOMER CARE", "Transparent recommendations and helpful support."],
  ["ONE DESTINATION", "Sales, repairs and maintenance in one place."],
];

const steps = [
  ["01", "Connect With Us", "Tell us about your scooter or requirements."],
  ["02", "Vehicle Inspection", "We assess the vehicle and identify requirements."],
  ["03", "Professional Service", "Our team carries out the agreed work."],
  ["04", "Ready To Ride", "Get back on the road with confidence."],
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function WhatsApp() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M20.52 3.48A11.8 11.8 0 0 0 12.1 0C5.57 0 .26 5.3.26 11.83c0 2.08.55 4.1 1.6 5.89L.16 24l6.44-1.69a11.8 11.8 0 0 0 5.5 1.36h.01c6.53 0 11.84-5.31 11.84-11.84 0-3.16-1.23-6.13-3.43-8.35ZM12.1 21.65a9.8 9.8 0 0 1-4.99-1.37l-.36-.21-3.82 1 1.02-3.72-.24-.38a9.78 9.78 0 1 1 8.39 4.68Zm5.37-7.33c-.3-.15-1.78-.88-2.05-.98-.27-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.17.2-.35.23-.65.08-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.63-.93-2.23-.24-.58-.49-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.13 4.54.72.31 1.28.49 1.72.63.72.23 1.38.2 1.9.12.58-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.17-1.43-.07-.13-.27-.2-.57-.35Z"/>
    </svg>
  );
}

function Heading({ label, title, accent, desc, light = false }) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[4px] text-[#008F91]">
        {label}
      </p>
      <h2 className={`mt-5 text-4xl font-black leading-tight tracking-tight sm:text-5xl ${light ? "text-white" : "text-[#101820]"}`}>
        {title} <span className="text-[#008F91]">{accent}</span>
      </h2>
      {desc && (
        <p className={`mt-6 text-base leading-8 ${light ? "text-gray-400" : "text-gray-500"}`}>
          {desc}
        </p>
      )}
    </div>
  );
}

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [faq, setFaq] = useState(0);

  const faqs = [
    ["Which electric scooters do you service?", "Contact us with your scooter brand and model to confirm service availability."],
    ["Do you provide battery inspection?", "We offer battery-related enquiry and diagnostics assistance. Contact us to confirm the available service."],
    ["Can I enquire about purchasing a scooter?", "Yes. Contact our team for available models, pricing and specifications."],
    ["How can I book maintenance?", "Send us a WhatsApp message with your scooter details and service requirements."],
  ];

  return (
    <main className="overflow-hidden bg-white text-[#101820]">

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#101820] text-xl font-black text-[#00D1C1]">
              EV
            </div>
            <div>
              <p className="text-xl font-black tracking-tight">EV GARAGE<span className="text-[#008F91]">.</span></p>
              <p className="text-[9px] font-bold tracking-[3px] text-gray-400">ELECTRIC MOBILITY</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {[
              ["Home", "#home"],
              ["About", "#about"],
              ["Services", "#services"],
              ["EV Collection", "#collection"],
              ["Contact", "#contact"],
            ].map(([name, link]) => (
              <a key={name} href={link} className="text-sm font-semibold text-gray-600 transition hover:text-[#008F91]">
                {name}
              </a>
            ))}
          </nav>

          <a href={WA} className="hidden items-center gap-2 rounded-lg bg-[#101820] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#008F91] lg:flex">
            <WhatsApp /> Book A Service
          </a>

          <button onClick={() => setMenu(!menu)} className="text-2xl lg:hidden" aria-label="Toggle navigation">
            {menu ? "✕" : "☰"}
          </button>
        </div>

        {menu && (
          <div className="border-t bg-white p-6 lg:hidden">
            {[
              ["Home", "#home"],
              ["About", "#about"],
              ["Services", "#services"],
              ["EV Collection", "#collection"],
              ["Contact", "#contact"],
            ].map(([name, link]) => (
              <a key={name} href={link} onClick={() => setMenu(false)} className="block border-b border-gray-100 py-4 font-semibold">
                {name}
              </a>
            ))}
            <a href={WA} className="mt-5 flex justify-center gap-2 rounded-lg bg-[#101820] p-4 font-bold text-white">
              <WhatsApp /> WhatsApp Enquiry
            </a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="relative bg-[#101820]">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=2000&q=90"
            alt="Electric two wheeler"
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#101820] via-[#101820]/85 to-[#101820]/30"/>
        </div>

        <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-10 px-6 py-24 lg:grid-cols-2 lg:px-8">
          <div className="animate-[fadeUp_.8s_ease-out_both]">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#00D1C1]/30 bg-[#00D1C1]/10 px-5 py-2.5">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#00D1C1]"/>
              <span className="text-xs font-bold uppercase tracking-[2px] text-[#00D1C1]">The New Era Of Mobility</span>
            </div>

            <h1 className="mt-9 text-5xl font-black leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">
              MOVE
              <br/>
              BEYOND
              <br/>
              <span className="text-[#00D1C1]">PETROL.</span>
            </h1>

            <p className="mt-8 max-w-lg text-base leading-8 text-gray-300">
              Experience smarter electric mobility with modern scooters,
              professional maintenance and reliable EV care solutions.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#collection" className="rounded-lg bg-[#00D1C1] px-8 py-4 text-sm font-black text-[#101820] transition hover:bg-[#B7F34B]">
                Explore EV Scooters <Arrow/>
              </a>
              <a href="#services" className="rounded-lg border border-white/30 px-8 py-4 text-sm font-bold text-white transition hover:border-[#00D1C1] hover:text-[#00D1C1]">
                Our Services
              </a>
            </div>

            <div className="mt-16 flex flex-wrap gap-10 border-t border-white/20 pt-8">
              <div>
                <p className="text-2xl font-black text-white">SALES</p>
                <p className="mt-2 text-xs text-gray-400">Electric Scooters</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">SERVICE</p>
                <p className="mt-2 text-xs text-gray-400">Expert Maintenance</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">SUPPORT</p>
                <p className="mt-2 text-xs text-gray-400">EV Assistance</p>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="ml-auto max-w-sm rounded-2xl border border-white/15 bg-white/5 p-8 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-[3px] text-[#00D1C1]">EV TECHNOLOGY</span>
                <span className="text-2xl text-[#00D1C1]">ϟ</span>
              </div>
              <h3 className="mt-8 text-3xl font-black leading-tight text-white">
                A Smarter Way To Move.
              </h3>
              <p className="mt-5 text-sm leading-7 text-gray-400">
                Your destination for electric scooter sales, maintenance
                and complete mobility support.
              </p>
              <a href={WA} className="mt-8 inline-block border-b border-[#00D1C1] pb-2 text-sm font-bold text-[#00D1C1]">
                Talk To Our Team <Arrow/>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND STRIP */}
      <section className="bg-[#00D1C1]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-7 px-6 py-9 md:grid-cols-4 lg:px-8">
          {[
            ["EV SALES", "Explore electric mobility"],
            ["BATTERY", "Health & diagnostics"],
            ["MOTOR", "Electrical maintenance"],
            ["SERVICE", "Complete scooter care"],
          ].map(([title, desc]) => (
            <div key={title}>
              <p className="text-lg font-black text-[#101820]">{title}</p>
              <p className="mt-1 text-xs text-[#101820]/70">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1100&q=85"
            alt="Automotive service workshop"
            className="h-[440px] w-full rounded-2xl object-cover"
          />
          <div className="absolute -bottom-7 right-5 rounded-xl bg-[#101820] p-7 text-white sm:right-10">
            <p className="text-3xl font-black text-[#00D1C1]">EV</p>
            <p className="mt-2 text-xs tracking-widest">SPECIALIZED CARE</p>
          </div>
        </div>

        <div>
          <Heading
            label="ABOUT EV GARAGE"
            title="Your Electric"
            accent="Mobility Partner."
            desc="We bring electric scooter sales, maintenance and repair solutions together under one roof. Our mission is to make electric vehicle ownership simpler, more convenient and dependable."
          />
          <div className="mt-9 space-y-5">
            {[
              "Dedicated EV maintenance solutions",
              "Battery and electrical diagnostics",
              "Customer-focused service approach",
              "Complete electric scooter assistance",
            ].map(item => (
              <div key={item} className="flex items-center gap-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#00D1C1]/20 font-black text-[#008F91]">✓</span>
                <span className="text-sm font-semibold text-gray-700">{item}</span>
              </div>
            ))}
          </div>
          <a href="#contact" className="mt-10 inline-block rounded-lg bg-[#101820] px-7 py-4 text-sm font-bold text-white hover:bg-[#008F91]">
            Get In Touch <Arrow/>
          </a>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-[#F1F5F6] py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <Heading
              label="WHAT WE OFFER"
              title="Everything Your EV"
              accent="Needs."
              desc="From electric scooter purchase enquiries to battery inspection and regular maintenance."
            />
            <a href="#contact" className="text-sm font-bold text-[#008F91]">
              VIEW ALL SERVICES <Arrow/>
            </a>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(item => (
              <div key={item.no} className="group rounded-xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#00BDB5] hover:shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-black text-[#00BDB5]/20">{item.icon}</span>
                  <span className="text-xs font-bold text-gray-400">{item.no}</span>
                </div>
                <h3 className="mt-9 text-xl font-black">{item.title}</h3>
                <p className="mt-4 min-h-20 text-sm leading-7 text-gray-500">{item.desc}</p>
                <a href={WA} className="mt-7 inline-block text-sm font-bold text-[#008F91]">
                  Enquire Now <Arrow/>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EV TECHNOLOGY */}
      <section className="bg-[#101820] py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Heading
              light
              label="THE EV ADVANTAGE"
              title="Engineered For"
              accent="Electric Living."
              desc="Electric mobility combines modern technology with a smarter approach to everyday transportation. We help customers understand and maintain the key systems behind their electric scooters."
            />
            <div className="mt-10 space-y-7">
              {[
                ["01", "Battery Technology", "Battery performance, charging and health."],
                ["02", "Electric Motor", "Motor systems and performance diagnostics."],
                ["03", "Smart Electronics", "Controller and electrical system inspection."],
              ].map(([num, title, desc]) => (
                <div key={num} className="flex gap-5 border-b border-white/10 pb-6">
                  <span className="font-black text-[#00D1C1]">{num}</span>
                  <div>
                    <h3 className="font-bold text-white">{title}</h3>
                    <p className="mt-2 text-sm text-gray-400">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1000&q=85"
              alt="Electric vehicle battery technology"
              className="h-[450px] w-full rounded-2xl object-cover"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/10 bg-[#101820]/90 p-6 backdrop-blur-md">
              <p className="text-xs font-bold tracking-[3px] text-[#00D1C1]">ELECTRIC INNOVATION</p>
              <p className="mt-2 text-xl font-black text-white">Powering The Next Generation.</p>
            </div>
          </div>
        </div>
      </section>

      {/* COLLECTION */}
      <section id="collection" className="py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Heading
            label="OUR EV COLLECTION"
            title="Discover Electric"
            accent="Possibilities."
            desc="Looking for your next electric scooter? Explore available models and contact our team for specifications and pricing."
          />

          <div className="mt-14 grid gap-7 md:grid-cols-2">
            <div className="group relative min-h-[400px] overflow-hidden rounded-2xl bg-[#101820]">
              <img
                src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=1100&q=85"
                alt="Electric scooter"
                className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101820] via-transparent to-transparent"/>
              <div className="absolute bottom-0 p-8 sm:p-10">
                <span className="text-xs font-bold tracking-[3px] text-[#00D1C1]">01 / ELECTRIC TWO WHEELERS</span>
                <h3 className="mt-4 text-3xl font-black text-white">Electric Scooters</h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-gray-300">Discover smarter everyday commuting with electric mobility.</p>
                <a href={WA} className="mt-7 inline-block rounded-lg bg-[#00D1C1] px-6 py-3 font-bold text-[#101820]">Explore Models <Arrow/></a>
              </div>
            </div>

            <div className="group relative min-h-[400px] overflow-hidden rounded-2xl bg-[#101820]">
              <img
                src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1100&q=85"
                alt="EV maintenance workshop"
                className="absolute inset-0 h-full w-full object-cover opacity-60 transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101820] via-transparent to-transparent"/>
              <div className="absolute bottom-0 p-8 sm:p-10">
                <span className="text-xs font-bold tracking-[3px] text-[#00D1C1]">02 / ELECTRIC VEHICLE CARE</span>
                <h3 className="mt-4 text-3xl font-black text-white">EV Service & Care</h3>
                <p className="mt-3 max-w-sm text-sm leading-7 text-gray-300">Keep your electric scooter ready for everyday journeys.</p>
                <a href={WA} className="mt-7 inline-block rounded-lg bg-[#00D1C1] px-6 py-3 font-bold text-[#101820]">Book Service <Arrow/></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-[#F1F5F6] py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Heading
              label="WHY EV GARAGE"
              title="Better Care."
              accent="Better Mobility."
              desc="We focus on bringing convenience, technical attention and a customer-first approach to electric vehicle ownership."
            />
            <a href={WA} className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#101820] px-7 py-4 text-sm font-bold text-white hover:bg-[#008F91]">
              <WhatsApp/> Connect With Us
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map(([title, desc], i) => (
              <div key={title} className="rounded-xl bg-white p-7 transition hover:shadow-lg">
                <span className="text-sm font-black text-[#008F91]">0{i+1}</span>
                <h3 className="mt-6 text-lg font-black">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Heading
            label="HOW IT WORKS"
            title="Your Service Journey."
            accent="Made Simple."
            desc="A straightforward process to get your electric scooter the attention it needs."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([num, title, desc]) => (
              <div key={num} className="rounded-xl border border-gray-200 p-7 transition hover:border-[#00BDB5] hover:shadow-lg">
                <span className="text-5xl font-black text-[#00BDB5]/25">{num}</span>
                <h3 className="mt-7 text-xl font-black">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#101820] px-6 py-24 text-center">
        <p className="text-xs font-bold tracking-[4px] text-[#00D1C1]">YOUR ELECTRIC JOURNEY STARTS HERE</p>
        <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-black leading-tight text-white sm:text-6xl">
          READY TO MAKE THE <span className="text-[#00D1C1]">ELECTRIC MOVE?</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-gray-400">
          Connect with EV Garage for scooter enquiries, maintenance and electric mobility assistance.
        </p>
        <a href={WA} className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#00D1C1] px-8 py-4 font-black text-[#101820] transition hover:bg-[#B7F34B]">
          <WhatsApp/> Talk To Our Team <Arrow/>
        </a>
      </section>

      {/* FAQ */}
      <section className="bg-[#F1F5F6] py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-8">
          <Heading
            label="HELP CENTER"
            title="Frequently Asked"
            accent="Questions."
            desc="Find answers to common questions about our electric scooter services and support."
          />

          <div className="space-y-3">
            {faqs.map(([q, a], i) => (
              <div key={q} className="rounded-lg border border-gray-200 bg-white">
                <button onClick={() => setFaq(faq === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left">
                  <span className="text-sm font-bold">{q}</span>
                  <span className="text-2xl font-light text-[#008F91]">{faq === i ? "−" : "+"}</span>
                </button>
                {faq === i && <p className="px-5 pb-5 text-sm leading-7 text-gray-500">{a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-white py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <Heading
              label="CONTACT EV GARAGE"
              title="Let's Talk"
              accent="Electric."
              desc="Looking for a new scooter or need assistance with maintenance? Our team is ready to hear from you."
            />

            <div className="mt-12 space-y-8">
              {[
                ["WhatsApp", "Connect with our team", "WA"],
                ["Email", "your-email@example.com", "✉"],
                ["Location", "Your City, Your Address", "⌖"],
              ].map(([title, value, icon]) => (
                <div key={title} className="flex items-center gap-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#00D1C1]/15 text-xl text-[#008F91]">
                    {icon === "WA" ? <WhatsApp/> : icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-gray-400">{title}</p>
                    <p className="mt-2 text-sm font-bold">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#F1F5F6] p-7 sm:p-10">
            <h3 className="text-2xl font-black">Send An Enquiry</h3>
            <p className="mt-3 text-sm text-gray-500">Share your requirements with our team.</p>

            <form
              className="mt-8 space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const message = `Hello EV Garage!\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nRequirement: ${data.get("service")}\nMessage: ${data.get("message")}`;
                window.open(`${WA.split("?")[0]}?text=${encodeURIComponent(message)}`, "_blank");
              }}
            >
              <input name="name" required placeholder="Your Full Name" className="w-full rounded-lg border border-gray-200 bg-white px-5 py-4 text-sm outline-none focus:border-[#008F91]"/>
              <input name="phone" required type="tel" placeholder="Phone Number" className="w-full rounded-lg border border-gray-200 bg-white px-5 py-4 text-sm outline-none focus:border-[#008F91]"/>
              <select name="service" className="w-full rounded-lg border border-gray-200 bg-white px-5 py-4 text-sm outline-none focus:border-[#008F91]">
                <option>EV Scooter Purchase</option>
                <option>Battery Diagnostics</option>
                <option>Motor Repair</option>
                <option>General Maintenance</option>
                <option>Other Enquiry</option>
              </select>
              <textarea name="message" rows="4" placeholder="Tell us more about your requirements..." className="w-full resize-none rounded-lg border border-gray-200 bg-white px-5 py-4 text-sm outline-none focus:border-[#008F91]"/>
              <button className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#101820] px-6 py-4 font-bold text-white transition hover:bg-[#008F91]">
                <WhatsApp/> Send Enquiry <Arrow/>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#101820] text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div>
            <p className="text-2xl font-black">EV GARAGE<span className="text-[#00D1C1]">.</span></p>
            <p className="mt-5 text-sm leading-8 text-gray-400">
              Driving the future of electric mobility through scooter sales, maintenance and EV care.
            </p>
          </div>

          <div>
            <h4 className="font-bold">Explore</h4>
            <div className="mt-6 space-y-4 text-sm text-gray-400">
              <a href="#home" className="block hover:text-[#00D1C1]">Home</a>
              <a href="#about" className="block hover:text-[#00D1C1]">About Us</a>
              <a href="#services" className="block hover:text-[#00D1C1]">Our Services</a>
              <a href="#collection" className="block hover:text-[#00D1C1]">EV Collection</a>
            </div>
          </div>

          <div>
            <h4 className="font-bold">Our Services</h4>
            <div className="mt-6 space-y-4 text-sm text-gray-400">
              <p>EV Scooter Sales</p>
              <p>Battery Diagnostics</p>
              <p>Motor Maintenance</p>
              <p>General Servicing</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold">Follow Our Journey</h4>
            <div className="mt-6 flex flex-wrap gap-3">
              {["Instagram", "Facebook", "YouTube", "LinkedIn"].map(s => (
                <a key={s} href="#" className="rounded-md border border-white/15 px-3 py-2 text-xs text-gray-300 transition hover:border-[#00D1C1] hover:text-[#00D1C1]">{s}</a>
              ))}
            </div>
            <a href={WA} className="mt-7 flex items-center gap-3 text-sm font-bold text-[#00D1C1]">
              <WhatsApp/> WhatsApp Us
            </a>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-6 text-xs text-gray-500 sm:flex-row lg:px-8">
            <p>© {new Date().getFullYear()} EV Garage. All Rights Reserved.</p>
            <p>Powered By Electric Mobility.</p>
          </div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}
      <a href={WA} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110">
        <WhatsApp/>
      </a>

      <style jsx global>{`
        html { scroll-behavior: smooth; scroll-padding-top: 85px; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </main>
  );
}
