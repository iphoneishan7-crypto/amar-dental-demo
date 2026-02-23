/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */


import {
    Phone, 
    Mail, 
    MapPin, 
    ChevronRight, 
    Stethoscope, 
    HeartPulse, 
    Bone, 
    Sparkles, 
    Scissors, 
    Baby,
    Award,
    ThumbsUp,
    Smile,
    Clock
} from 'lucide-react';

const services = [
  { name: 'Root Canal Treatment', icon: <HeartPulse size={32} className="text-cyan-500" /> },
  { name: 'Dental Implants', icon: <Bone size={32} className="text-cyan-500" /> },
  { name: 'Braces & Aligners', icon: <Smile size={32} className="text-cyan-500" /> },
  { name: 'Teeth Whitening', icon: <Sparkles size={32} className="text-cyan-500" /> },
  { name: 'Tooth Extraction', icon: <Scissors size={32} className="text-cyan-500" /> },
  { name: 'Kids Dentistry', icon: <Baby size={32} className="text-cyan-500" /> },
];

const whyChooseUsItems = [
    { title: 'Modern Equipment', icon: <Stethoscope size={32} className="text-cyan-500" /> },
    { title: 'Affordable Pricing', icon: <ThumbsUp size={32} className="text-cyan-500" /> },
    { title: 'Friendly Staff', icon: <Smile size={32} className="text-cyan-500" /> },
    { title: 'Emergency Support', icon: <Clock size={32} className="text-cyan-500" /> },
];

const testimonials = [
    {
        quote: "The best dental care I have ever experienced! Professional, courteous, and friendly staff made me feel like family... would highly recommend to anyone seeking quality dental care.",
        name: "Rohan Sharma",
        title: "Satisfied Patient"
    },
    {
        quote: "Dr. Amar and his team are extremely knowledgeable and made my dental implant procedure seamless and pain-free. The clinic is hygienic and uses modern equipment.",
        name: "Priya Singh",
        title: "Happy Customer"
    },
    {
        quote: "I was very anxious about getting braces, but the team at Amar Dental Clinic was so supportive and explained everything clearly. My smile has never been better!",
        name: "Anjali Mehta",
        title: "Confident Smile"
    }
];

export default function App() {
  return (
    <div className="bg-slate-50">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold text-cyan-600">Amar Dental Clinic</a>
        <nav className="hidden md:flex space-x-8">
          <a href="#about" className="text-slate-600 hover:text-cyan-500 transition-colors">About</a>
          <a href="#services" className="text-slate-600 hover:text-cyan-500 transition-colors">Services</a>
          <a href="#contact" className="text-slate-600 hover:text-cyan-500 transition-colors">Contact</a>
        </nav>
        <a href="#contact" className="hidden md:block bg-cyan-500 text-white px-6 py-2 rounded-full hover:bg-cyan-600 transition-all shadow hover:shadow-lg">Contact Us</a>
      </div>
    </header>
  );
}

function AnimatedBackground() {
  return (
    <div className="background-container" aria-hidden="true">
      <div className="circle c1"></div>
      <div className="circle c2"></div>
      <div className="circle c3"></div>
      <div className="circle c4"></div>
    </div>
  );
}

function HeroSection() {
  return (
    <section id="home" className="relative bg-cyan-50 py-24 md:py-32 overflow-hidden">
      <AnimatedBackground />
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-800 mb-4 leading-tight">Amar Dental Clinic</h1>
        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto">Complete Dental Care with Advanced Technology</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="tel:+910000000000" className="bg-cyan-500 text-white px-8 py-3 rounded-full hover:bg-cyan-600 transition-all shadow hover:shadow-lg transform hover:scale-105">Call Now</a>
          <a href="https://wa.me/910000000000" className="bg-green-500 text-white px-8 py-3 rounded-full hover:bg-green-600 transition-all shadow hover:shadow-lg transform hover:scale-105">WhatsApp</a>
          <a href="#contact" className="bg-slate-700 text-white px-8 py-3 rounded-full hover:bg-slate-800 transition-all shadow hover:shadow-lg transform hover:scale-105">Contact Us</a>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">About Our Clinic</h2>
            <p className="text-slate-500 mt-2">Your Smile, Our Priority</p>
        </div>
        <div className="flex flex-wrap items-center -mx-4">
          <div className="w-full md:w-1/2 px-4">
            <img src="https://picsum.photos/seed/dental-clinic/600/400" alt="Amar Dental Clinic Interior" className="rounded-2xl shadow-xl" referrerPolicy="no-referrer" />
          </div>
          <div className="w-full md:w-1/2 px-4 mt-8 md:mt-0 pl-8 md:pl-12">
            <ul className="space-y-6 text-slate-600 text-lg">
              <li className="flex items-start"><Award className="text-cyan-500 mt-1 mr-4 flex-shrink-0" /> 10+ years of trusted dental care</li>
              <li className="flex items-start"><ThumbsUp className="text-cyan-500 mt-1 mr-4 flex-shrink-0" /> Experienced and certified dental professionals</li>
              <li className="flex items-start"><HeartPulse className="text-cyan-500 mt-1 mr-4 flex-shrink-0" /> Focus on hygiene and painless treatment</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-slate-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Our Services</h2>
            <p className="text-slate-500 mt-2">Comprehensive care for a healthy smile</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(service => (
            <div key={service.name} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow text-center transform hover:-translate-y-2">
              <div className="inline-block bg-cyan-100 p-4 rounded-full mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-slate-700">{service.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  return (
    <section id="why-us" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Why Choose Us?</h2>
            <p className="text-slate-500 mt-2">Your trust is our greatest achievement</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {whyChooseUsItems.map(item => (
            <div key={item.title} className="bg-white p-8 rounded-xl shadow-md">
              <div className="inline-block bg-cyan-100 p-4 rounded-full mb-4">{item.icon}</div>
              <h3 className="text-xl font-semibold text-slate-700">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
    return (
        <section id="testimonials" className="py-24 bg-cyan-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold">What Our Patients Say</h2>
                    <p className="text-slate-500 mt-2">Real stories from our happy patients</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-white p-8 rounded-xl shadow-lg transform hover:scale-105 transition-transform">
                            <p className="text-slate-600 mb-6 italic">"{testimonial.quote}"</p>
                            <div className="text-right">
                                <p className="font-bold text-cyan-600">- {testimonial.name}</p>
                                <p className="text-sm text-slate-500">{testimonial.title}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function LocationSection() {
  return (
    <section id="location" className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Our Location</h2>
            <p className="text-slate-500 mt-2">Visit us in Uttam Nagar, Delhi</p>
        </div>
        <div className="flex flex-wrap items-center -mx-4">
          <div className="w-full lg:w-1/2 px-4 mb-8 lg:mb-0">
            <div className="h-96 rounded-2xl shadow-xl overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112061.1215160813!2d77.0087450379986!3d28.63245897106363!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d04d9a5a72d0f%3A0x35579731f8228f4!2sUttam%20Nagar%2C%20Delhi!5e0!3m2!1sen!2sin!4v1678886426888!5m2!1sen!2sin"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>
          <div className="w-full lg:w-1/2 px-4 flex flex-col justify-center pl-8 md:pl-16">
            <p className="flex items-center text-lg text-slate-700 mb-6"><MapPin className="mr-4 text-cyan-500"/> Uttam Nagar, Delhi</p>
            <p className="flex items-center text-lg text-slate-700 mb-6"><Phone className="mr-4 text-cyan-500"/> +91-9876543210</p>
            <a href="https://wa.me/919876543210" className="inline-flex items-center text-lg text-green-600 hover:text-green-700 font-semibold"><img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-6 h-6 mr-3"/> Click to chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-slate-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Contact Us</h2>
            <p className="text-slate-500 mt-2">We're ready to help you</p>
        </div>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <MapPin className="mx-auto text-cyan-500 mb-4" size={40}/>
            <h3 className="text-xl font-semibold text-slate-800">Uttam Nagar, Delhi</h3>
            <a href="#location" className="text-cyan-600 font-semibold hover:underline mt-2 inline-block">( Visit Now )</a>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <Phone className="mx-auto text-cyan-500 mb-4" size={40}/>
            <h3 className="text-xl font-semibold text-slate-800">+91-9876543210</h3>
            <a href="tel:+919876543210" className="text-cyan-600 font-semibold hover:underline mt-2 inline-block">( Call Now )</a>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-10 h-10 mx-auto mb-4"/>
            <h3 className="text-xl font-semibold text-slate-800">WhatsApp</h3>
            <a href="https://wa.me/919876543210" className="text-cyan-600 font-semibold hover:underline mt-2 inline-block">( Chat Now )</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-800 text-slate-300 py-12">
      <div className="container mx-auto px-6 text-center">
        <p>&copy; {new Date().getFullYear()} Amar Dental Clinic. All Rights Reserved.</p>
        <div className="flex justify-center space-x-8 mt-6">
          <a href="tel:+910000000000" className="hover:text-cyan-400 transition-colors">Phone</a>
          <a href="https://wa.me/910000000000" className="hover:text-cyan-400 transition-colors">WhatsApp</a>
          <a href="#location" className="hover:text-cyan-400 transition-colors">Location</a>
        </div>
      </div>
    </footer>
  );
}
