"use client";

import { motion, AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import {
  ArrowRight,
  Award,
  CalendarDays,
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Globe,
  Mail,
  MapPin,
  Menu,
  MessageSquareText,
  Phone,
  Scissors,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Video,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const navItems = [
  "Home",
  "Services",
  "Gallery",
  "Our Barbers",
  "Pricing",
  "Reviews",
];

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "5000+", label: "Happy Clients" },
  { value: "20+", label: "Professional Barbers" },
  { value: "Award", label: "Winning Service" },
];

const services = [
  {
    title: "Classic Haircut",
    price: "$42",
    duration: "45 mins",
    image:
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Skin Fade",
    price: "$55",
    duration: "60 mins",
    image:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Buzz Cut",
    price: "$30",
    duration: "30 mins",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Beard Trim",
    price: "$26",
    duration: "25 mins",
    image:
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Royal Shave",
    price: "$38",
    duration: "40 mins",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Hair Coloring",
    price: "$65",
    duration: "75 mins",
    image:
      "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Facial",
    price: "$48",
    duration: "50 mins",
    image:
      "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Head Massage",
    price: "$35",
    duration: "35 mins",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988c197d8?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Kids Haircut",
    price: "$28",
    duration: "30 mins",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Premium Grooming Package",
    price: "$110",
    duration: "90 mins",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
  },
];

const reasons = [
  { icon: Scissors, title: "Certified Barbers", text: "Master-level precision with an editorial eye for balance and shape." },
  { icon: Sparkles, title: "Premium Products", text: "Luxury grooming essentials chosen for performance, skin health, and finish." },
  { icon: ShieldCheck, title: "Hygiene First", text: "Sanitized tools, clean stations, and elevated comfort at every visit." },
  { icon: Users, title: "Personal Consultation", text: "Every service is tailored to your lifestyle, head shape, and routines." },
  { icon: Award, title: "Luxury Interior", text: "A private, calming lounge designed to make every appointment feel elevated." },
  { icon: CalendarDays, title: "Modern Equipment", text: "Precision cutting and finishing tools for cleaner lines and sharper details." },
];

const barbers = [
  {
    name: "Dorian Vale",
    title: "Master Barber",
    experience: "12 years",
    specialty: "Skin fades & tailored cuts",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Marcus Hale",
    title: "Beard Specialist",
    experience: "9 years",
    specialty: "Beard sculpting & grooming",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Ethan Ross",
    title: "Style Consultant",
    experience: "8 years",
    specialty: "Modern textures & finishing",
    image:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=900&q=80",
  },
];

const gallery = [
  { category: "Haircut", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80" },
  { category: "Fade", image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80" },
  { category: "Beard", image: "https://images.unsplash.com/photo-1517841905240-472988c197d8?auto=format&fit=crop&w=900&q=80" },
  { category: "Transformation", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80" },
  { category: "Haircut", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80" },
  { category: "Fade", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80" },
  { category: "Transformation", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80" },
  { category: "Beard", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80" },
  { category: "Haircut", image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80" },
];

const testimonials = [
  {
    name: "Aiden Brooks",
    review:
      "The attention to detail is exceptional. My cut feels tailored, refined, and sharper than anything I’ve had before.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Noah Turner",
    review:
      "From the lounge to the finish, this is luxury grooming done right. Every appointment feels personal and premium.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Liam Carter",
    review:
      "The beard shaping and fade were immaculate. D2 MEN'S SALON is the standard for modern men’s grooming in the city.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
  },
];

const plans = [
  { name: "Basic", price: "$99", description: "Essential grooming for a polished weekly routine.", features: ["Classic cut", "Beard tidy", "Scalp wash"], featured: false },
  { name: "Premium", price: "$179", description: "Signature grooming with elevated detailing and care.", features: ["Premium cut", "Beard sculpt", "Luxury facial"], featured: true },
  { name: "VIP", price: "$249", description: "A concierge-level experience with personal styling support.", features: ["VIP haircut", "Priority booking", "Monthly consult"], featured: false },
  { name: "Membership", price: "$399", description: "Ongoing grooming continuity and member-only privileges.", features: ["Monthly service", "Exclusive perks", "Priority access"], featured: false },
];

const faqItems = [
  { question: "Do I need an appointment for a haircut?", answer: "Appointments are strongly recommended to ensure your preferred barber and time slot are available. Walk-ins are accommodated when possible." },
  { question: "What products do you use?", answer: "We use premium professional products from leading grooming brands chosen for performance, skin safety, and a refined finish." },
  { question: "Can I book a grooming package for a special occasion?", answer: "Absolutely. We offer premium packages for events, weddings, and personal image planning with tailored styling guidance." },
  { question: "Do you offer beard and facial services?", answer: "Yes, our studio includes beard sculpting, hot towel shaves, facial treatments, and product-based skin care rituals." },
];

const bookingSchema = z.object({
  barber: z.string().min(1, "Please select a barber"),
  service: z.string().min(1, "Please choose a service"),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
  name: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(7, "Please enter a valid phone number"),
});

type BookingForm = z.infer<typeof bookingSchema>;

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [navSolid, setNavSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });

  const filteredGallery = useMemo(() => {
    if (activeCategory === "All") return gallery;
    return gallery.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
  });

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const animationFrame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrame);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setNavSolid(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      setCursorPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  const onSubmit = (data: BookingForm) => {
    console.log("Booking request submitted:", data);
    reset();
  };

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative overflow-x-hidden bg-[#0D0D0D] text-white">
      <div
        className="cursor-ring"
        style={{ transform: `translate(${cursorPosition.x}px, ${cursorPosition.y}px)` }}
      />

      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0D0D0D]"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/20 border-t-[#d4af37]" />
              <p className="font-display text-2xl tracking-[0.3em] text-white/80">D2 MEN'S SALON</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="relative h-screen">
        <nav
          className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
            navSolid ? "bg-[#0d0d0d]/90 shadow-[0_12px_32px_rgba(0,0,0,0.4)] backdrop-blur-lg" : "bg-transparent"
          }`}
        >
          <div className="section-shell flex items-center justify-between py-4">
            <a href="#home" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af37]/40 bg-white/5 font-display text-sm tracking-[0.18em] text-[#d4af37]">
                D2
              </div>
              <div>
                <div className="font-display text-xl tracking-[0.2em]">D2 MEN'S SALON</div>
              </div>
            </a>

            <div className="hidden items-center gap-7 md:flex">
              {navItems.map((item) => (
                <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, "-")}`} className="nav-link text-sm uppercase tracking-[0.18em]">
                  {item}
                </a>
              ))}
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <a href="#booking" className="gold-btn text-sm uppercase tracking-[0.18em]">
                Book Now
              </a>
            </div>

            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 md:hidden"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Open menu"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          {menuOpen && (
            <div className="section-shell pb-6 md:hidden">
              <div className="glass-card rounded-2xl border p-4">
                <div className="flex flex-col gap-3">
                  {navItems.map((item) => (
                    <a
                      key={item}
                      href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-sm uppercase tracking-[0.18em] text-white/80"
                      onClick={() => setMenuOpen(false)}
                    >
                      {item}
                    </a>
                  ))}
                  <a href="#booking" className="gold-btn mt-2 text-sm uppercase tracking-[0.18em]">
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          )}
        </nav>

        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1600&q=80"
        >
          <source src="https://videos.pexels.com/video-files/6522503/6522503-hd_1920_1080.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.1),rgba(0,0,0,0.72))]" />
        <div className="absolute inset-0 bg-black/40" />

        <div id="home" className="section-shell relative z-10 flex h-full items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="max-w-3xl pt-24"
          >
            <span className="eyebrow">Refined grooming studio</span>
            <h1 className="mt-6 font-display text-5xl leading-[0.96] text-white md:text-7xl xl:text-[5.5rem]">
              D2 MEN'S SALON,
              <span className="gold-text block">Precision With Presence.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base text-white/75 md:text-lg">
              Precision barbering for modern men — blending craftsmanship, luxury detail, and a quietly confident aesthetic.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href="#booking" className="gold-btn uppercase tracking-[0.18em] text-xs">
                Book Appointment
              </a>
              <a href="#services" className="btn-secondary uppercase tracking-[0.18em] text-xs">
                View Services
              </a>
            </div>
            <div className="mt-8 flex items-center gap-5 text-sm text-white/70">
              <span className="inline-flex items-center gap-2"><Star className="h-4 w-4 fill-[#d4af37] text-[#d4af37]" /> 4.9 Rated Studio</span>
              <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4 text-[#d4af37]" /> Open Tue-Sun</span>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/80">
          <div className="flex flex-col items-center gap-3 text-[0.65rem] uppercase tracking-[0.32em] text-white/70">
            Scroll
            <span className="flex h-12 w-7 items-start justify-center rounded-full border border-white/30">
              <span className="mt-2 h-3 w-1.5 animate-bounce rounded-full bg-[#d4af37]" />
            </span>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <section id="about" className="pt-28 pb-20">
          <div className="section-shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#131313]">
              <Image
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1200&q=80"
                alt="Barber adjusting a client’s haircut"
                width={900}
                height={1100}
                className="h-[620px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3 text-sm text-white/80">
                  <span>Luxury grooming lounge</span>
                  <span className="gold-text">Since 2014</span>
                </div>
              </div>
            </div>

            <div>
              <span className="eyebrow">Our story</span>
              <h2 className="section-title mt-5 text-4xl md:text-5xl">
                Elevated grooming for a sharper lifestyle.
              </h2>
              <p className="mt-6 max-w-xl text-lg text-white/70">
                D2 MEN'S SALON was created for men who value confidence, detail, and a refined routine. We blend modern barber artistry with timeless grooming rituals to create a signature experience that feels as premium as it looks.
              </p>
              <p className="mt-4 max-w-xl text-base text-white/60">
                From precision fades to luxury shaves and beard architecture, every service is designed around personal style, comfort, and lasting confidence.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {stats.map((stat) => (
                  <div key={stat.label} className="glass-card rounded-2xl border p-5">
                    <div className="font-display text-3xl text-[#d4af37]">{stat.value}</div>
                    <div className="mt-2 text-sm uppercase tracking-[0.18em] text-white/65">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="pb-20 pt-8">
          <div className="section-shell">
            <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="eyebrow">Our services</span>
                <h2 className="section-title mt-4 text-4xl md:text-5xl">Tailored care for every detail.</h2>
              </div>
              <a href="#booking" className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.18em] text-[#d4af37]">
                Book a consultation <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {services.map((service) => (
                <motion.article
                  key={service.title}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="group overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#101010]"
                >
                  <div className="relative overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={800}
                      height={600}
                      className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-full border border-white/10 bg-black/25 px-3 py-2 text-xs uppercase tracking-[0.18em] text-white/70 backdrop-blur-md">
                      <span>{service.duration}</span>
                      <span className="gold-text">{service.price}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 p-5">
                    <div>
                      <h3 className="font-display text-2xl">{service.title}</h3>
                    </div>
                    <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#d4af37] transition hover:border-[#d4af37]/60 hover:bg-[#d4af37]/10">
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="why-choose-us" className="pb-20 pt-8">
          <div className="section-shell">
            <div className="mb-12 text-center md:text-left">
              <span className="eyebrow">Why choose us</span>
              <h2 className="section-title mt-4 text-4xl md:text-5xl">Luxury standards at every step.</h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {reasons.map(({ icon: Icon, title, text }) => (
                <div key={title} className="glass-card rounded-[1.5rem] border p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-2xl">{title}</h3>
                  <p className="mt-3 text-base text-white/65">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="our-barbers" className="pb-20 pt-8">
          <div className="section-shell">
            <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="eyebrow">Our barbers</span>
                <h2 className="section-title mt-4 text-4xl md:text-5xl">Masters behind the craft.</h2>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {barbers.map((barber) => (
                <motion.div
                  key={barber.name}
                  whileHover={{ y: -10 }}
                  className="overflow-hidden rounded-[1.8rem] border border-white/10 bg-[#131313]"
                >
                  <div className="relative">
                    <Image
                      src={barber.image}
                      alt={barber.name}
                      width={900}
                      height={1100}
                      className="h-[430px] w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-3xl">{barber.name}</h3>
                        <p className="mt-1 text-sm uppercase tracking-[0.18em] text-[#d4af37]">{barber.title}</p>
                      </div>
                    </div>

                    <div className="mt-5 space-y-2 text-sm text-white/65">
                      <p><span className="text-white">Experience:</span> {barber.experience}</p>
                      <p><span className="text-white">Specialization:</span> {barber.specialty}</p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-white/70">
                        <Camera className="h-4 w-4" />
                        <Globe className="h-4 w-4" />
                        <Video className="h-4 w-4" />
                      </div>
                      <a href="#booking" className="gold-btn text-[0.65rem] uppercase tracking-[0.14em]">
                        Book this Barber
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="pb-20 pt-8">
          <div className="section-shell">
            <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="eyebrow">Signature work</span>
                <h2 className="section-title mt-4 text-4xl md:text-5xl">Before & after transformations.</h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  "All",
                  "Haircut",
                  "Fade",
                  "Beard",
                  "Transformation",
                ].map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.18em] transition ${
                      activeCategory === category
                        ? "border-[#d4af37] bg-[#d4af37]/10 text-[#d4af37]"
                        : "border-white/10 bg-transparent text-white/70 hover:border-white/20"
                    }`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="masonry-grid">
              {filteredGallery.map((item, index) => (
                <button
                  key={`${item.category}-${index}`}
                  type="button"
                  className="masonry-item cursor-pointer"
                  onClick={() => setLightboxImage(item.image)}
                >
                  <Image
                    src={item.image}
                    alt={item.category}
                    width={900}
                    height={1200}
                    className="min-h-[220px] w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="pb-20 pt-8">
          <div className="section-shell">
            <div className="mb-12 text-center">
              <span className="eyebrow">Reviews</span>
              <h2 className="section-title mt-4 text-4xl md:text-5xl">Clients keep coming back.</h2>
            </div>

            <div className="glass-card relative overflow-hidden rounded-[2rem] border p-6 md:p-10">
              <div className="mx-auto max-w-3xl text-center">
                <div className="mb-5 flex justify-center gap-1 text-[#d4af37]">
                  {Array.from({ length: testimonials[testimonialIndex].rating }).map((_, idx) => (
                    <Star key={idx} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <p className="font-display text-2xl leading-relaxed md:text-4xl">
                  “{testimonials[testimonialIndex].review}”
                </p>
                <div className="mt-7 flex items-center justify-center gap-4">
                  <Image
                    src={testimonials[testimonialIndex].avatar}
                    alt={testimonials[testimonialIndex].name}
                    width={64}
                    height={64}
                    className="h-16 w-16 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <div className="font-display text-2xl">{testimonials[testimonialIndex].name}</div>
                    <div className="text-sm uppercase tracking-[0.18em] text-white/55">Google Review</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={prevTestimonial}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:border-[#d4af37]/60 hover:text-[#d4af37]"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={nextTestimonial}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:border-[#d4af37]/60 hover:text-[#d4af37]"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="pb-20 pt-8">
          <div className="section-shell">
            <div className="mb-12 text-center">
              <span className="eyebrow">Pricing</span>
              <h2 className="section-title mt-4 text-4xl md:text-5xl">Plans for every grooming standard.</h2>
            </div>

            <div className="grid gap-5 lg:grid-cols-4">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`rounded-[1.8rem] border p-6 ${
                    plan.featured
                      ? "border-[#d4af37] bg-[#d4af37]/8 shadow-[0_24px_60px_rgba(212,175,55,0.14)]"
                      : "border-white/10 bg-[#101010]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-3xl">{plan.name}</h3>
                    {plan.featured && (
                      <span className="rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-2 py-1 text-[0.6rem] uppercase tracking-[0.2em] text-[#d4af37]">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <div className="mt-6 flex items-end gap-2">
                    <span className="font-display text-5xl text-white">{plan.price}</span>
                    <span className="pb-2 text-sm uppercase tracking-[0.18em] text-white/55">/ month</span>
                  </div>
                  <p className="mt-4 text-base text-white/65">{plan.description}</p>
                  <div className="mt-6 space-y-3">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3 text-sm text-white/75">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#d4af37]/10 text-[#d4af37]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        {feature}
                      </div>
                    ))}
                  </div>
                  <a href="#booking" className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm uppercase tracking-[0.18em] ${ plan.featured ? "gold-btn" : "btn-secondary"}`}>
                    Choose Plan
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="booking" className="pb-20 pt-8">
          <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2rem] border border-white/10 bg-[#101010] p-7 md:p-8">
              <span className="eyebrow">Reserve</span>
              <h2 className="section-title mt-4 text-4xl md:text-5xl">Book your chair in style.</h2>
              <p className="mt-5 text-base text-white/65">
                Secure a premium appointment with your preferred barber and service package.
              </p>
              <div className="mt-8 space-y-4 text-white/75">
                <div className="flex items-center gap-3"><MapPin className="h-5 w-5 text-[#d4af37]" /> 22 King Street, Mayfair, London</div>
                <div className="flex items-center gap-3"><Phone className="h-5 w-5 text-[#d4af37]" /> +44 20 5555 0199</div>
                <div className="flex items-center gap-3"><Mail className="h-5 w-5 text-[#d4af37]" /> hello@d2menssalon.com</div>
                <div className="flex items-center gap-3"><Clock3 className="h-5 w-5 text-[#d4af37]" /> Tue – Sun: 9:00 AM – 8:00 PM</div>
              </div>
            </div>

            <div className="glass-card rounded-[2rem] border p-6 md:p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm uppercase tracking-[0.18em] text-white/60">Select Barber</label>
                    <select className="booking-select" {...register("barber")} aria-invalid={Boolean(errors.barber)}>
                      <option value="">Choose</option>
                      <option value="Dorian Vale">Dorian Vale</option>
                      <option value="Marcus Hale">Marcus Hale</option>
                      <option value="Ethan Ross">Ethan Ross</option>
                    </select>
                    {errors.barber && <p className="form-error">{errors.barber.message}</p>}
                  </div>

                  <div>
                    <label className="mb-2 block text-sm uppercase tracking-[0.18em] text-white/60">Select Service</label>
                    <select className="booking-select" {...register("service")} aria-invalid={Boolean(errors.service)}>
                      <option value="">Choose</option>
                      <option value="Classic Haircut">Classic Haircut</option>
                      <option value="Skin Fade">Skin Fade</option>
                      <option value="Royal Shave">Royal Shave</option>
                      <option value="Premium Grooming">Premium Grooming</option>
                    </select>
                    {errors.service && <p className="form-error">{errors.service.message}</p>}
                  </div>

                  <div>
                    <label className="mb-2 block text-sm uppercase tracking-[0.18em] text-white/60">Date</label>
                    <input type="date" className="booking-input" {...register("date")} aria-invalid={Boolean(errors.date)} />
                    {errors.date && <p className="form-error">{errors.date.message}</p>}
                  </div>

                  <div>
                    <label className="mb-2 block text-sm uppercase tracking-[0.18em] text-white/60">Time</label>
                    <select className="booking-select" {...register("time")} aria-invalid={Boolean(errors.time)}>
                      <option value="">Choose</option>
                      <option value="09:00">09:00</option>
                      <option value="11:30">11:30</option>
                      <option value="14:00">14:00</option>
                      <option value="17:30">17:30</option>
                    </select>
                    {errors.time && <p className="form-error">{errors.time.message}</p>}
                  </div>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm uppercase tracking-[0.18em] text-white/60">Customer Name</label>
                    <input type="text" className="booking-input" placeholder="Your name" {...register("name")} aria-invalid={Boolean(errors.name)} />
                    {errors.name && <p className="form-error">{errors.name.message}</p>}
                  </div>

                  <div>
                    <label className="mb-2 block text-sm uppercase tracking-[0.18em] text-white/60">Phone Number</label>
                    <input type="tel" className="booking-input" placeholder="Your number" {...register("phone")} aria-invalid={Boolean(errors.phone)} />
                    {errors.phone && <p className="form-error">{errors.phone.message}</p>}
                  </div>
                </div>

                <div className="flex flex-col gap-4 pt-2 sm:flex-row">
                  <button type="submit" className="gold-btn uppercase tracking-[0.18em] text-xs">
                    Confirm Appointment
                  </button>
                  {isSubmitSuccessful && (
                    <div className="flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-4 text-sm text-[#d4af37]">
                      <Check className="h-4 w-4" /> Request sent
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>

        <section id="faq" className="pb-20 pt-8">
          <div className="section-shell max-w-4xl">
            <div className="mb-8 text-center">
              <span className="eyebrow">FAQ</span>
              <h2 className="section-title mt-4 text-4xl md:text-5xl">Questions, answered clearly.</h2>
            </div>

            <div className="space-y-4">
              {faqItems.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={item.question} className="glass-card overflow-hidden rounded-[1.3rem] border">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-5 px-5 py-4 text-left md:px-6"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span className="font-display text-xl md:text-2xl">{item.question}</span>
                      <ChevronDown className={`h-5 w-5 transition ${isOpen ? "rotate-180 text-[#d4af37]" : "text-white/60"}`} />
                    </button>
                    <div className={`faq-panel px-5 md:px-6 ${isOpen ? "max-h-64 pb-5" : "max-h-0 pb-0"}`}>
                      <p className="text-white/70">{item.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="pb-20 pt-8">
          <div className="section-shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#101010]">
              <iframe
                title="D2 MEN'S SALON Studio map"
                src="https://www.google.com/maps?q=Mayfair%20London&output=embed"
                className="h-[420px] w-full border-0 grayscale"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="glass-card rounded-[2rem] border p-7 md:p-8">
              <span className="eyebrow">Contact</span>
              <h2 className="section-title mt-4 text-4xl md:text-5xl">Let’s shape your next look.</h2>
              <div className="mt-6 space-y-5 text-white/70">
                <div className="flex items-center gap-3"><Phone className="h-5 w-5 text-[#d4af37]" /> +44 20 5555 0199</div>
                <div className="flex items-center gap-3"><MessageSquareText className="h-5 w-5 text-[#d4af37]" /> WhatsApp Concierge</div>
                <div className="flex items-center gap-3"><Mail className="h-5 w-5 text-[#d4af37]" /> hello@d2menssalon.com</div>
                <div className="flex items-center gap-3"><MapPin className="h-5 w-5 text-[#d4af37]" /> 22 King Street, Mayfair</div>
              </div>

              <div className="mt-8 flex gap-4 text-white/70">
                <a href="#" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 hover:border-[#d4af37]/60 hover:text-[#d4af37]">
                  <Camera className="h-4 w-4" />
                </a>
                <a href="#" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 hover:border-[#d4af37]/60 hover:text-[#d4af37]">
                  <Globe className="h-4 w-4" />
                </a>
                <a href="#" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 hover:border-[#d4af37]/60 hover:text-[#d4af37]">
                  <Video className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10">
        <div className="section-shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/40 bg-white/5 font-display text-sm tracking-[0.16em] text-[#d4af37]">MC</div>
              <div className="font-display text-2xl tracking-[0.16em]">D2 MEN'S SALON</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-5 text-sm uppercase tracking-[0.18em] text-white/60">
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#gallery">Gallery</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="text-sm text-white/55">© 2026 D2 MEN'S SALON. All rights reserved.</div>
        </div>
      </footer>

      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 p-5"
            onClick={() => setLightboxImage(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="relative max-w-5xl overflow-hidden rounded-[1.5rem] border border-white/10"
            >
              <Image src={lightboxImage} alt="Gallery preview" width={1400} height={1000} className="max-h-[82vh] w-auto object-cover" />
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white backdrop-blur-md"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
