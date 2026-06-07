import { useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Facebook,
  Instagram,
  Linkedin,
  Menu,
  Phone,
  ShieldCheck,
  WalletCards,
  X,
  Youtube,
} from "lucide-react";

type Service = {
  title: string;
  image: string;
  tall?: boolean;
};

const navLinks = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Careers", "#careers"],
  ["Contact", "#contact"],
] as const;

const services: Service[] = [
  {
    title: "Road Side\nmowing",
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=85",
    tall: true,
  },
  {
    title: "Parks & Garden\nMaintenance",
    image:
      "https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Small & Wide Area Grass Slashing",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Slashing and Vegetation Clearance",
    image:
      "https://images.unsplash.com/photo-1590682680695-43b964a3ae17?auto=format&fit=crop&w=1200&q=85",
    tall: true,
  },
];

const specialties = [
  "Slashing",
  "Sport ground",
  "Weed control",
  "Litter management",
  "Road side mowing",
  "Prominent parks maintenance",
  "Mulching",
  "Pruning",
  "Small and wide area mowing",
  "Slashing and vegetation clearance",
  "Planting",
];

const benefits = [
  {
    title: "Certified Experts",
    text: "We are industry leader in safety, environmental management system certified and quality management system certified.",
    Icon: BadgeCheck,
  },
  {
    title: "Quality Services",
    text: "We tailor solutions to their specific requirements all while maintaining a strong focus on workplace safety and quality.",
    Icon: ShieldCheck,
  },
  {
    title: "Affordable Pricing",
    text: "We offer affordable pricing tailored to our clients' needs, ensuring a hassle-free experience for our customers.",
    Icon: WalletCards,
  },
];

const fieldClass =
  "w-full border-0 border-b border-ink/25 bg-transparent px-0 py-3.5 text-[15px] text-ink outline-none transition placeholder:text-ink/35 focus:border-green";

function Logo() {
  return (
    <a href="#home" aria-label="ECO Grounds Maintenance home" className="shrink-0">
      <img
        src={`${import.meta.env.BASE_URL}logo.png`}
        alt="ECO Grounds Maintenance"
        className="h-auto w-[210px] sm:w-[240px]"
      />
    </a>
  );
}

function ArrowButton({
  href,
  children,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-7 rounded-md px-5 py-4 font-heading text-[13px] font-bold transition hover:-translate-y-0.5 ${
        light ? "bg-white text-forest" : "bg-lime text-ink"
      }`}
    >
      {children}
      <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute left-3 right-3 top-3 z-50 flex min-h-[70px] items-center justify-between rounded-2xl border border-white/15 bg-[#0c1d13]/75 px-4 py-3 text-white shadow-2xl backdrop-blur-xl md:left-[4vw] md:right-[4vw] md:top-6 md:px-5 lg:grid lg:grid-cols-[auto_1fr_auto] lg:gap-8">
      <Logo />
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="grid size-11 place-items-center rounded-full border border-white/20 lg:hidden"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      <nav
        aria-label="Main navigation"
        className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-[80px] flex-col gap-6 rounded-2xl bg-forest p-7 font-semibold shadow-2xl lg:static lg:flex lg:flex-row lg:items-center lg:justify-center lg:bg-transparent lg:p-0 lg:shadow-none`}
      >
        {navLinks.map(([label, href]) => (
          <a
            key={label}
            href={href}
            onClick={() => setOpen(false)}
            className="text-sm text-white/80 transition hover:text-lime"
          >
            {label}
          </a>
        ))}
        <a
          href="tel:0480277614"
          className="grid gap-1 border-t border-white/15 pt-5 text-sm lg:hidden"
        >
          <span className="text-white/60">Call Now for a inspection:</span>
          <strong>0480 277 614</strong>
        </a>
      </nav>

      <a
        href="tel:0480277614"
        className="hidden border-l border-white/20 pl-5 lg:grid"
      >
        <span className="text-[10px] text-white/60">Call Now for a inspection:</span>
        <strong className="font-heading">0480 277 614</strong>
      </a>
    </header>
  );
}

function FeatureSection({
  title,
  text,
  image,
  reverse = false,
}: {
  title: string;
  text: string;
  image: string;
  reverse?: boolean;
}) {
  return (
    <section
      className={`relative grid min-h-[760px] overflow-hidden px-5 py-10 sm:px-[7vw] ${
        reverse ? "place-items-end" : "place-items-start"
      } items-end md:items-center`}
    >
      <img
        src={image}
        alt=""
        loading="lazy"
        className="absolute inset-0 size-full object-cover"
      />
      <div
        className={`absolute inset-0 ${
          reverse
            ? "bg-gradient-to-l from-[#07140c]/65 via-transparent to-transparent"
            : "bg-gradient-to-r from-[#07140c]/60 via-transparent to-transparent"
        }`}
      />
      <article
        className={`relative z-10 w-full max-w-[540px] p-8 shadow-2xl sm:p-12 ${
          reverse
            ? "rounded-[64px_8px_8px_8px] bg-forest text-white"
            : "rounded-[8px_64px_8px_8px] bg-cream text-ink"
        }`}
      >
        <h2 className="mb-6 text-[clamp(2.7rem,5vw,4.8rem)]">{title}</h2>
        <p className={reverse ? "text-white/70" : "text-ink/65"}>{text}</p>
        <div className="mt-8">
          {reverse ? (
            <ArrowButton href="#contact">View More</ArrowButton>
          ) : (
            <a
              href="#contact"
              className="group inline-flex items-center gap-7 rounded-md bg-ink px-5 py-4 font-heading text-[13px] font-bold text-white transition hover:-translate-y-0.5"
            >
              View More
              <ArrowUpRight className="size-4" />
            </a>
          )}
        </div>
      </article>
    </section>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <form
      id="consultation"
      onSubmit={submit}
      className="rounded-2xl bg-white p-6 text-ink shadow-2xl sm:p-10"
    >
      <h3 className="mb-3 text-2xl sm:text-3xl">Get Professional Grounds Maintenance</h3>
      <p className="mb-8 text-sm text-ink/60">
        Keep your property pristine with our tailored services. Schedule a
        consultation with our experts and discover how we can enhance your
        landscape. Contact us now!
      </p>
      <div className="grid gap-x-5 sm:grid-cols-2">
        <label className="form-label">
          First Name
          <input required className={fieldClass} type="text" placeholder="Enter text here..." />
        </label>
        <label className="form-label">
          Last Name
          <input required className={fieldClass} type="text" placeholder="Enter text here..." />
        </label>
      </div>
      <label className="form-label">
        Email
        <input required className={fieldClass} type="email" placeholder="Enter text here..." />
      </label>
      <label className="form-label">
        Phone Number
        <input required className={fieldClass} type="tel" placeholder="Enter text here..." />
      </label>
      <label className="form-label">
        Service
        <select required className={fieldClass} defaultValue="">
          <option value="" disabled>
            —Please choose an option—
          </option>
          <option>Grounds Maintenance</option>
          <option>Pest Control</option>
          <option>Road Side Mowing</option>
          <option>Vegetation Clearance</option>
        </select>
      </label>
      <label className="form-label">
        Write Your Message
        <textarea required className={fieldClass} rows={4} placeholder="Enter here..." />
      </label>
      <button
        className="mt-3 flex w-full items-center justify-center gap-5 rounded-md bg-lime px-5 py-4 font-heading text-sm font-bold text-ink transition hover:-translate-y-0.5"
        type="submit"
      >
        {submitted ? "Message ready" : "Send message"}
        {submitted ? <Check className="size-4" /> : <ArrowUpRight className="size-4" />}
      </button>
    </form>
  );
}

export default function App() {
  return (
    <div className="overflow-hidden">
      <Header />
      <main>
        <section id="home" className="relative min-h-svh overflow-hidden bg-ink text-white">
          <img
            src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=2200&q=88"
            alt=""
            className="absolute inset-0 size-full scale-[1.02] object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,18,10,.9)_0%,rgba(5,18,10,.42)_60%,rgba(5,18,10,.12)),linear-gradient(0deg,rgba(5,18,10,.55),transparent_50%)]" />
          <div className="relative z-10 w-full px-5 pb-28 pt-[25vh] sm:px-[7vw]">
            <h1 className="max-w-[1200px] text-[clamp(3.2rem,8vw,8.5rem)] uppercase leading-[.9] tracking-[-.075em]">
              Leaders in Property
              <br />
              Services &amp; Open Space
              <br />
              Management
            </h1>
            <p className="mt-7 max-w-[620px] text-base leading-relaxed text-white/75 sm:text-lg">
              Over 10 years of industry expertise providing customized
              solutions and service excellence to clients nationally
            </p>
            <div className="mt-9">
              <ArrowButton href="#contact">Request a consultation</ArrowButton>
            </div>
          </div>
          <a
            href="#services"
            aria-label="View services"
            className="absolute bottom-7 right-7 z-10 grid size-14 place-items-center rounded-full border border-white/35 text-white transition hover:bg-white hover:text-ink sm:right-[5vw]"
          >
            <ArrowDown className="size-5" />
          </a>
        </section>

        <section id="services" className="section-pad bg-cream">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr_1.1fr] lg:grid-rows-[280px_280px]">
            {services.map((service, index) => (
              <article
                key={service.title}
                className={`group relative min-h-[390px] overflow-hidden rounded-2xl lg:min-h-[280px] ${
                  service.tall ? "lg:row-span-2" : ""
                }`}
              >
                <img
                  src={service.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                <span className="absolute right-5 top-5 grid size-10 place-items-center rounded-full border border-white/50 text-xs text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="absolute bottom-6 left-6 right-6 whitespace-pre-line text-[clamp(1.45rem,2vw,2rem)] leading-tight tracking-[-.04em] text-white">
                  {service.title}
                </h2>
              </article>
            ))}
          </div>
        </section>

        <FeatureSection
          title="Grounds Maintenance"
          text="Ensure pristine large landscapes with our expert grounds maintenance services. We offer comprehensive care for parks, commercial properties, and extensive lawns. Trust our certified professionals for reliable, high-quality maintenance tailored to your needs. Contact us today for top-rated grounds maintenance services for large grounds."
          image="https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=2200&q=88"
        />

        <section className="section-pad grid gap-14 bg-[#e8eddf] lg:grid-cols-[.65fr_1.35fr] lg:gap-[8vw]">
          <div className="self-start lg:sticky lg:top-10">
            <h2>Our Speciality</h2>
            <p className="mt-6 max-w-md text-ink/60">
              See our full list of grounds keeping and maintenance services
              below and contact us directly for more information.
            </p>
          </div>
          <div className="grid sm:grid-cols-2">
            {specialties.map((specialty, index) => (
              <div
                key={specialty}
                className="flex min-h-20 items-center gap-5 border-t border-ink/15 py-5 font-heading text-[clamp(1rem,1.6vw,1.35rem)] font-semibold"
              >
                <span className="text-[11px] text-green">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {specialty}
              </div>
            ))}
          </div>
        </section>

        <FeatureSection
          title="Pest Control"
          text="At ECO Grounds Maintenance, we offer top-notch pest control services across Australia. Our eco-friendly solutions effectively eliminate pests from residential, commercial, and large outdoor areas, ensuring a safe and clean environment. Our certified professionals use advanced techniques to manage pests, providing tailored services to meet your specific needs."
          image="https://images.unsplash.com/photo-1632935190508-5f26b5e9a6c2?auto=format&fit=crop&w=2200&q=88"
          reverse
        />

        <section id="about" className="section-pad bg-cream">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <h2>Why Choose Us</h2>
            <p className="mx-auto mt-6 max-w-2xl text-ink/60">
              We believe that the power of innovation can reshape the future of
              open space management, making it more efficient, sustainable, and
              enjoyable for all.
            </p>
          </div>
          <div className="mx-auto mb-28 grid max-w-[1180px] gap-4 md:grid-cols-3">
            {benefits.map(({ title, text, Icon }) => (
              <article
                key={title}
                className="rounded-b-2xl border-t-[3px] border-green bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="grid size-12 place-items-center rounded-full bg-[#ddecbd] text-forest">
                  <Icon className="size-5" />
                </span>
                <h3 className="mb-3 mt-6 text-xl">{title}</h3>
                <p className="m-0 text-sm text-ink/60">{text}</p>
              </article>
            ))}
          </div>
          <div className="mx-auto grid max-w-[1250px] items-center gap-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-[8vw]">
            <img
              src="https://images.unsplash.com/photo-1599685315640-9ceab2f581ca?auto=format&fit=crop&w=1200&q=85"
              alt=""
              loading="lazy"
              className="min-h-[430px] size-full rounded-[8px_90px_8px_8px] object-cover lg:min-h-[590px]"
            />
            <div>
              <h2>Take the hassle out of garden maintenance</h2>
              <p className="mt-7 text-ink/60">
                We assist homeowners in saving time and effort by designing and
                upkeeping landscapes, lawns, and outdoor living areas that
                garner admiration.
              </p>
              <p className="text-ink/60">
                Our team comprises skilled maintenance professionals certified
                well-versed in effective landscape upkeep services to ensure
                the year-round health of your property
              </p>
              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-4 border-b border-current pb-1 font-bold"
              >
                Learn more about us <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </section>

        <section className="section-pad bg-[#e8eddf]">
          <h2 className="mb-14">Our work speaks for itself.</h2>
          <div className="grid gap-4 md:grid-cols-[1.2fr_.8fr] md:grid-rows-[300px_300px]">
            {[
              "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1400&q=85",
              "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=85",
              "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
            ].map((image, index) => (
              <figure
                key={image}
                className={`m-0 min-h-[340px] overflow-hidden rounded-2xl ${
                  index === 0 ? "md:row-span-2" : ""
                }`}
              >
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover transition duration-700 hover:scale-105"
                />
              </figure>
            ))}
          </div>
        </section>

        <section
          id="careers"
          className="relative grid min-h-[560px] place-items-center overflow-hidden px-5 py-20 text-center text-white"
        >
          <img
            src="https://images.unsplash.com/photo-1599685315640-9ceab2f581ca?auto=format&fit=crop&w=2200&q=85"
            alt=""
            loading="lazy"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-forest/85" />
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-[clamp(3rem,6vw,5.7rem)]">
              Are you interested in joining our team?
            </h2>
            <p className="mx-auto mb-8 mt-6 max-w-xl text-white/70">
              Over 10 years of industry expertise providing customized
              solutions and service excellence to clients nationally
            </p>
            <ArrowButton href="#contact" light>
              Apply Here
            </ArrowButton>
          </div>
        </section>

        <section
          id="contact"
          className="section-pad grid gap-14 bg-forest text-white lg:grid-cols-[.8fr_1.2fr] lg:gap-[10vw]"
        >
          <div className="pt-4">
            <h2 className="text-[clamp(3rem,6vw,5.8rem)]">
              Are you ready to transform your property?
            </h2>
            <p className="mt-7 text-white/65">
              Contact us today to request a consultation. One of our experts
              will visit your property, discuss your needs, and develop a
              customized proposal for your review
            </p>
            <div className="mt-8">
              <ArrowButton href="#consultation">Request a consultation</ArrowButton>
            </div>
            <div className="mt-8 grid border-t border-white/15 pt-5">
              <span className="mb-1 text-[11px] uppercase tracking-widest text-lime">
                Call
              </span>
              <div>
                <a href="tel:0412567999">0412 567 999</a> /{" "}
                <a href="tel:0480277614">0480 277 614</a>
              </div>
            </div>
            <div className="mt-6 grid border-t border-white/15 pt-5">
              <span className="mb-1 text-[11px] uppercase tracking-widest text-lime">
                Email
              </span>
              <a href="mailto:info@ecogmaustralia.com.au">
                info@ecogmaustralia.com.au
              </a>
            </div>
          </div>
          <ContactForm />
        </section>

        <section className="section-pad grid items-end gap-10 bg-cream lg:grid-cols-[.65fr_1.35fr]">
          <h2>Our Certifications</h2>
          <p className="max-w-2xl text-ink/60">
            We pride ourselves on delivering top-notch grounds maintenance
            services. Our team holds industry-recognized certifications,
            ensuring the highest standards of quality and professionalism.
            Explore our certifications below to see the credentials that set us.
          </p>
          <div className="grid border-t border-ink/15 lg:col-span-2 md:grid-cols-3">
            {[
              ["Prisha Facility Services", "OHSMS_page-0001 1"],
              ["Prisha Facility Services", "QMS_page-0001 1"],
              ["Certi 1", "Industry Certification"],
            ].map(([title, subtitle]) => (
              <div
                key={subtitle}
                className="grid gap-2 border-b border-ink/15 px-5 py-8 md:border-b-0 md:border-r"
              >
                <strong className="font-heading text-[clamp(1.4rem,2.5vw,2.5rem)] text-forest">
                  {title}
                </strong>
                <span className="text-ink/55">{subtitle}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-[#0c2116] px-5 pb-7 pt-20 text-white sm:px-[5vw]">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-[6vw]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm text-sm text-white/55">
              We believe that the power of innovation can reshape the future of
              open space management, making it more efficient, sustainable, and
              enjoyable for all.
            </p>
            <div className="mt-6 flex gap-4 text-white/65">
              <Facebook className="size-4" />
              <Instagram className="size-4" />
              <Linkedin className="size-4" />
              <Youtube className="size-4" />
            </div>
          </div>
          <div className="footer-column">
            <h3>Services</h3>
            <a href="#services">Grounds Maintenance</a>
            <a href="#services">Pest Control</a>
          </div>
          <div className="footer-column">
            <h3>Other Links</h3>
            <a href="#home">Home</a>
            <a href="#about">About us</a>
            <a href="#careers">Career</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-column">
            <h3>Contact Us</h3>
            <a href="mailto:info@egmaustralia.com.au">info@egmaustralia.com.au</a>
            <p>0412 567 999 | 0480 277 614</p>
            <p>
              <strong>Depot 1:</strong>
              <br />
              2/1 Dunmore Drive Truganina VIC 3029.
            </p>
            <p>
              <strong>Depot 2:</strong>
              <br />
              9/350 Lower Dandenong road Mordialloc VIC 3195
            </p>
          </div>
        </div>
        <p className="mt-14 max-w-5xl text-xs leading-relaxed text-white/45">
          In the spirit of reconciliation, ECO Ground Maintenance(EGM)
          acknowledges the traditional custodians of country throughout
          Australia and their connections to land, sea and community. We pay
          our respect to their elders past and present and extend that respect
          to all Aboriginal and Torres Strait Islander peoples today.
        </p>
        <div className="mt-6 border-t border-white/10 pt-5 text-xs text-white/40">
          Copyright © 2024 ECO Grounds Maintenance
        </div>
      </footer>
    </div>
  );
}
