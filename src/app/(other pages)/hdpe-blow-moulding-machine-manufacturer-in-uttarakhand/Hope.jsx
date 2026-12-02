import Image from "next/image";
import Link from "next/link";

const PHONE_HREF = "tel:+919871580960";
const WHATSAPP_HREF = "https://wa.me/919871580960";

const sampleSpecs = [
  ["Blowing Capacity", "50 ml"],
  ["Screw Diameter", "25 mm"],
  ["Max. Plasticizing Capacity", "15 Kg/Hr"],
  ["Production Capacity", "150 BPH"],
  ["Country of Origin", "Made in India"],
];

const fullRange = [
  ["Capacity Range", "100ml to 10 litres"],
  ["Head Types", "Single Head, Double Head, Triple Head"],
  ["Stage Types", "Single Stage, Double Stage, Accumulator Head"],
  ["Materials Processed", "HDPE, PP and other common plastics"],
  ["Key Feature", "Auto De-Flashing system"],
  ["Manufacturing Location", "Bawana Industrial Area, Delhi (in-house)"],
  ["Areas Served", "Uttarakhand, including Haridwar, Rudrapur and Dehradun"],
];

const whyChoose = [
  [
    "Built specifically for HDPE:",
    "Our settings are tuned to how HDPE melts and cools, which keeps wall thickness even and consistent.",
  ],
  [
    "25+ years of experience:",
    "We have been manufacturing blow moulding machines since 2000.",
  ],
  [
    "100% in-house manufacturing:",
    "Every machine is designed, built and tested at our own facility. We do not resell equipment made by others.",
  ],
  [
    "Fast support from nearby Delhi:",
    "Uttarakhand is a short road journey from our factory, so installation and repairs do not take weeks to arrange.",
  ],
  [
    "Verified track record:",
    "Our IndiaMART GST TrustSEAL profile has been active for over 15 years, with a 4.6-star rating from real client reviews.",
  ],
  [
    "Auto De-Flashing:",
    "Extra plastic is removed automatically during the cycle, so there is no manual trimming.",
  ],
  [
    "Customised machines:",
    "Machines and moulds are set up around your exact container design.",
  ],
];

const hdpeBenefits = [
  "✅ Resists chemicals, oils and detergents",
  "✅ Handles rough use without cracking easily",
  "✅ Stays strong even in outdoor storage",
  "✅ Is safe for food and liquid packaging",
];

const howItWorks = [
  ["Melting:", "HDPE granules are melted inside the machine."],
  [
    "Parison formation:",
    "The melted plastic is pushed out as a hollow tube called a parison.",
  ],
  [
    "Moulding:",
    "The tube is placed inside a mould shaped like your final container.",
  ],
  ["Blowing:", "Air is blown in, pushing the plastic against the mould walls."],
  [
    "Cooling and ejection:",
    "The plastic cools, the mould opens and the finished container comes out.",
  ],
];

const machineRange = [
  ["Single Head", "Smaller businesses and lower output needs"],
  ["Double Head", "Higher output for growing production"],
  ["Triple Head", "Large-scale, high-volume production"],
  ["Single Stage", "A simple, continuous moulding process"],
  ["Double Stage", "Two-step process for better control"],
  [
    "Accumulator Head",
    "Large containers (5 litres and above) with more even wall thickness",
  ],
];

const popularModels = [
  [
    "1 Litre Single Head Single Stage Machine with V-Strip",
    "/products/faith-1-liter-single-head-single-stage-blow-molding-machine-with-v-strip/",
  ],
  [
    "5 Litre Single Head Single Stage Machine",
    "/products/5-liter-single-head-single-stage-blow-molding-machine/",
  ],
  [
    "250ml Double Stage Triple Head Machine",
    "/products/250ml-double-stage-triple-head-blow-molding-machine/",
  ],
  [
    "1 Litre Triple Head Double Stage with Auto De-Flashing",
    "/products/2ltr-triple-head-double-station-with-auto-de-flashing-system/",
  ],
  [
    "Accumulator Blow Moulding Machine",
    "/products/accumulator-blow-moulding-machine-manufacturer/",
  ],
];

const industries = [
  [
    "Pharmaceutical packaging:",
    "a major need in Haridwar's SIDCUL industrial area, where HDPE and PP containers are common.",
  ],
  [
    "Chemical and detergent packaging:",
    "chemical resistance matters most here.",
  ],
  [
    "Edible oil and lubricant bottling:",
    "containers that must stay leak-proof.",
  ],
  ["Water and beverage containers:", "for outdoor storage and daily use."],
  ["Cosmetic packaging:", "where consistent quality is important."],
];

const serviceAreas = [
  [
    "Haridwar (SIDCUL):",
    "We provide manufacturing, delivery and after-sales support directly to businesses in the SIDCUL industrial area and beyond.",
  ],
  [
    "Rudrapur and Dehradun:",
    "We supply and support industrial units here too, with the same direct factory dealing.",
  ],
];

const buyerChecks = [
  [
    "Do they build the machine themselves?",
    "A real manufacturer can explain exactly how the machine handles HDPE.",
  ],
  [
    "Can they adjust it for your container design?",
    "Customisation is only possible if they control the build.",
  ],
  [
    "Who supports it after you buy?",
    "A genuine manufacturer stands behind the machine they made.",
  ],
];

const orderSteps = [
  [
    "Share your requirement:",
    "Tell us your container size, material and daily output.",
  ],
  [
    "Get a recommendation and quote:",
    "We suggest the right machine and send you a clear quotation.",
  ],
  [
    "Manufacturing and testing:",
    "Your machine is built and quality-checked at our Delhi facility.",
  ],
  [
    "Delivery and installation:",
    "We deliver to your unit in Uttarakhand and set up the machine at your site.",
  ],
];

const faqs = [
  [
    "Q1. Is Faith Engineering Works an HDPE blow moulding machine manufacturer for Uttarakhand?",
    "Yes. We manufacture HDPE-calibrated machines in-house in Delhi and support businesses across Uttarakhand, including Haridwar, Rudrapur and Dehradun.",
  ],
  [
    "Q2. What is HDPE and why is it used for blow moulded containers?",
    "HDPE stands for High-Density Polyethylene. It is used because it resists chemicals, survives rough handling and stays strong even in outdoor storage.",
  ],
  [
    "Q3. Do you serve Haridwar and the SIDCUL industrial area?",
    "Yes. We provide manufacturing, delivery and after-sales support directly to businesses in the SIDCUL industrial area and beyond.",
  ],
  [
    "Q4. What container sizes can your machines produce?",
    "Our machines make containers from 100ml to 10 litres, from small pharma and cosmetic bottles to large industrial containers.",
  ],
  [
    "Q5. What is the difference between Single, Double and Triple Head machines?",
    "A Single Head machine makes one container per cycle, a Double Head makes two and a Triple Head makes three. More heads mean higher output for larger production needs.",
  ],
  [
    "Q6. Why does distance from Delhi matter for buyers in Uttarakhand?",
    "Uttarakhand is a short road journey from Delhi, which means faster installation scheduling, quicker repair response and shorter delivery time for spare parts.",
  ],
  [
    "Q7. Can you customise a machine for my container?",
    "Yes. Machines and moulds are set up based on your container's size, shape and material. Share your sample or drawing and we will suggest the best setup.",
  ],
  [
    "Q8. How can I get the price of an HDPE blow moulding machine, and can I verify your track record?",
    "Call us on +91 98715 80960 or send an enquiry for a detailed quote. Price depends on machine size, heads, stage type and features like Auto De-Flashing. You can also check our IndiaMART GST TrustSEAL profile, active for over 15 years with a 4.6-star rating from real client reviews.",
  ],
];

const h2Class =
  "text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-gray-900 leading-snug";
const h3Class = "text-xl font-bold text-gray-900 sm:text-2xl";
const ctaClass =
  "inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#850019] to-[#D20B19] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:shadow-md sm:text-base";
const linkClass = "font-bold text-[#d90429] hover:underline";

function PointList({ items, ordered = false }) {
  const ListTag = ordered ? "ol" : "ul";
  return (
    <ListTag
      className={`space-y-3 pl-6 text-gray-700 ${ordered ? "list-decimal" : "list-disc"}`}
    >
      {items.map(([title, desc]) => (
        <li key={title}>
          <strong className="text-gray-900">{title}</strong> {desc}
        </li>
      ))}
    </ListTag>
  );
}

function TwoColumnTable({ headings, rows }) {
  return (
    <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-left">
        <thead className="bg-gradient-to-r from-[#850019] to-[#B00020] text-white">
          <tr>
            {headings.map((heading) => (
              <th key={heading} className="w-1/2 px-4 py-3 font-semibold">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, value]) => (
            <tr
              key={label}
              className="border-b border-gray-200 last:border-b-0"
            >
              <td className="w-1/2 px-4 py-3 font-semibold text-gray-800">
                {label}
              </td>
              <td className="w-1/2 px-4 py-3 text-gray-700">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function HDPEBlowMoldingMachineUttarakhand() {
  return (
    <main className="min-h-screen bg-[#fafafa] pb-24 font-sans text-[16px] leading-relaxed text-[#1c1c1c] lg:text-[18px]">
      <div className="mx-auto max-w-6xl space-y-14 px-4 pt-8 sm:px-6 lg:space-y-20 lg:px-8 lg:pt-12">
        {/* Hero */}
        <section className="space-y-8 lg:space-y-10">
          <h1 className="w-full font-serif text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-[42px]">
            HDPE Blow Moulding Machine Manufacturer in Uttarakhand: Built for
            HDPE, Backed by Real Support
          </h1>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-gray-700">
                Making pharma bottles, chemical containers or lubricant packs in
                Uttarakhand? You need a machine that is tuned for HDPE, not one
                loosely adjusted from a generic plastic setup.
              </p>
              <p className="text-gray-700">
                Faith Engineering Works is a trusted{" "}
                <Link href="/contact-us" className={linkClass}>
                  HDPE blow moulding machine manufacturer in Uttarakhand
                </Link>
                , supplying and supporting businesses in Haridwar, Rudrapur,
                Dehradun and across the state. We have been building every
                machine in-house since 2000 at our Bawana Industrial Area
                facility in Delhi, a short road journey from Uttarakhand.
              </p>
              <p className="text-gray-700">
                Our machines produce containers from 100ml to 10 litres, with
                Single, Double and Triple Head options and Auto De-Flashing for
                a clean finish. Each machine is configured around your
                container, not sold as a fixed standard model.
              </p>
              <p className="flex flex-wrap gap-x-3 gap-y-2 font-semibold text-gray-800">
                <Link href="/contact-us" className={linkClass}>
                  👉 Get a Free Quote
                </Link>
                <span aria-hidden="true">|</span>
                <a href={PHONE_HREF} className={linkClass}>
                  📞 Call +91 98715 80960
                </a>
                <span aria-hidden="true">|</span>
                <a
                  href={WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  💬 WhatsApp Us Now
                </a>
              </p>
            </div>

            {/* Machine Image */}
            <div className="flex items-center justify-center rounded-2xl bg-[#fdeee4]/60 p-4 shadow-inner sm:p-6 lg:col-span-6">
              <div className="relative h-[320px] w-full sm:h-[420px] lg:h-[480px]">
                <Image
                  src="/products/hopp.webp"
                  alt="HDPE Blow Moulding Machine Manufacturer in Uttarakhand"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Technical Specifications */}
        <section className="space-y-5">
          <h2 className={h2Class}>Technical Specifications</h2>
          <h3 className={h3Class}>Sample Model:</h3>
          <TwoColumnTable
            headings={["Specification", "Details"]}
            rows={sampleSpecs}
          />
          <h3 className={h3Class}>Our Full Range:</h3>
          <TwoColumnTable
            headings={["Specification", "Details"]}
            rows={fullRange}
          />
          <p className="text-gray-700">
            Need a different capacity or output? We customise machines as per
            your requirement.{" "}
            <Link href="/contact-us" className={linkClass}>
              Share your container size →
            </Link>
          </p>
        </section>

        {/* Why Choose */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Why Uttarakhand Businesses Choose Faith Engineering Works
          </h2>
          <PointList items={whyChoose} />
          <Link href="/contact-us" className={ctaClass}>
            👉 Request Your Custom Quote
          </Link>
        </section>

        {/* Manufacturer vs Trader */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Real Manufacturer vs. Trader: What to Check Before You Buy
          </h2>
          <p className="text-gray-700">
            An{" "}
            <strong className="text-gray-900">
              HDPE blow moulding machine manufacturer
            </strong>{" "}
            designs, builds and tests machines specifically for making HDPE
            containers. A trader simply sells a generic plastic machine and
            calls it suitable for HDPE.
          </p>
          <p className="text-gray-700">
            The difference matters because HDPE melts and cools differently from
            other plastics, so the machine's settings must be tuned for it.
            Before you buy, ask:
          </p>
          <PointList items={buyerChecks} />
          <p className="font-semibold text-gray-900">
            ✅ Faith Engineering Works answers yes to all three. You are welcome
            to visit our factory in Delhi.
          </p>
        </section>

        {/* What Is HDPE */}
        <section className="space-y-5">
          <h2 className={h2Class}>What Is HDPE and Why Is It Popular?</h2>
          <p className="text-gray-700">
            HDPE (High-Density Polyethylene) is a strong, chemical-resistant
            plastic used for bottles, drums and containers. It is popular
            because it:
          </p>
          <ul className="space-y-2 text-gray-700">
            {hdpeBenefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
          <p className="text-gray-700">
            This makes HDPE the top choice for chemical bottles, lubricant
            containers and industrial drums.
          </p>
        </section>

        {/* How It Works */}
        <section className="space-y-5">
          <h2 className={h2Class}>How an HDPE Blow Moulding Machine Works</h2>
          <PointList items={howItWorks} ordered />
          <p className="text-gray-700">
            Each cycle takes only a few seconds, so one machine can make
            hundreds of containers every hour.
          </p>
        </section>

        {/* Machine Range */}
        <section className="space-y-5">
          <h2 className={h2Class}>Our Blow Moulding Machine Range</h2>
          <TwoColumnTable
            headings={["Configuration", "Best For"]}
            rows={machineRange}
          />
          <div className="space-y-3">
            <p className="font-bold text-gray-900">Popular models:</p>
            <ul className="list-disc space-y-2 pl-6 text-gray-700">
              {popularModels.map(([name, href]) => (
                <li key={name}>
                  <Link href={href} className={linkClass}>
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link href="/products" className={ctaClass}>
            👉 View All Machines
          </Link>
        </section>

        {/* Industries */}
        <section className="space-y-5">
          <h2 className={h2Class}>Industries We Serve in Uttarakhand</h2>
          <PointList items={industries} />
          <p className="text-gray-700">
            Tell us what you want to manufacture, and we will help you choose
            the{" "}
            <Link href="/products" className={linkClass}>
              right machine
            </Link>
            , mould and capacity before you invest.
          </p>
        </section>

        {/* Service Areas */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Serving Haridwar, Rudrapur, Dehradun & All of Uttarakhand
          </h2>
          <PointList items={serviceAreas} />
          <p className="text-gray-700">
            Because our factory is in Delhi, you get quicker delivery,
            installation scheduling and spare parts dispatch than from a
            manufacturer based much further away.
          </p>
          <Link href="/contact-us" className={ctaClass}>
            👉 Plan a Factory Visit or Get a Quote
          </Link>
        </section>

        {/* How to Order */}
        <section className="space-y-5">
          <h2 className={h2Class}>How to Order: 4 Simple Steps</h2>
          <PointList items={orderSteps} ordered />
          <Link href="/contact-us" className={ctaClass}>
            👉 Start with a Free Consultation
          </Link>
        </section>

        {/* FAQs */}
        <section className="space-y-5">
          <h2 className={h2Class}>Frequently Asked Questions (FAQs)</h2>
          <div className="space-y-4">
            {faqs.map(([question, answer]) => (
              <div
                key={question}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <h3 className="font-bold text-gray-900">{question}</h3>
                <p className="mt-2 text-gray-700">{answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="space-y-5 rounded-2xl bg-gradient-to-r from-[#7D1A2A] via-[#8A1B2C] to-[#AE2720] p-6 text-white sm:p-10">
          <h2 className="font-serif text-2xl font-bold leading-snug sm:text-3xl lg:text-4xl">
            Ready to Start or Expand Your HDPE Container Production in
            Uttarakhand?
          </h2>
          <p className="text-white/90">
            Talk to our team today. Share your container size and production
            target, and we will recommend the machine that actually fits.
          </p>
          <ul className="space-y-2 font-semibold">
            <li>
              📞 Call:{" "}
              <a
                href={PHONE_HREF}
                className="underline-offset-4 hover:underline"
              >
                +91 98715 80960
              </a>
            </li>
            <li>
              💬 WhatsApp:{" "}
              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                Chat Now
              </a>
            </li>
            <li>
              ✉️ Email:{" "}
              <a
                href="mailto:faithengineering4@gmail.com"
                className="underline-offset-4 hover:underline"
              >
                faithengineering4@gmail.com
              </a>
            </li>
          </ul>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#850019] shadow-sm transition hover:bg-[#F8D5C5] sm:text-base"
          >
            👉 Get Your Free Quote Now
          </Link>
          <p className="text-sm text-white/85">
            Faith Engineering Works, Unit I: G-129, Sec.1, DSIIDC, Bawana
            Industrial Area, New Delhi-110039
          </p>
        </section>
      </div>
    </main>
  );
}
