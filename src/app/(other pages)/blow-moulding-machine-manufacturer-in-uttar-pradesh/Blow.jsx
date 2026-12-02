import Image from "next/image";
import Link from "next/link";

const PHONE_HREF = "tel:+919871580960";
const WHATSAPP_HREF = "https://wa.me/919871580960";

const specs = [
  ["Blowing Capacity", "1 Ltr"],
  ["Screw Diameter", "55 mm"],
  ["Max. Plasticizing Capacity", "30 Kg/Hr"],
  ["Dry Cycle / Min", "20"],
  ["Blowing Pressure", "0.8 MPa"],
  ["Heating Zones", "5"],
  ["Mould Opening Stroke", "200 mm"],
  ["Max. Container Diameter", "125 mm"],
  ["Country of Origin", "Made in India"],
];

const delhiAdvantages = [
  [
    "🚚 Faster delivery:",
    "A shorter distance means less time between your order and installation.",
  ],
  [
    "🔧 Quicker installation support:",
    "Our team can reach your unit in Noida, Meerut or nearby UP locations without long-distance delays.",
  ],
  [
    "⚡ Faster response for repairs and spare parts:",
    "When a machine stops, every hour costs you production. A nearby manufacturer can respond much sooner than one located across the country.",
  ],
  [
    "🤝 Visit the factory:",
    "You can see your machine being built and tested before dispatch.",
  ],
];

const whyChoose = [
  [
    "25+ years of experience:",
    "We have been manufacturing blow moulding machines since 2000.",
  ],
  [
    "Direct factory dealing:",
    "There are no middlemen between you and the people who built your machine.",
  ],
  [
    "100% in-house manufacturing:",
    "We design, build and test every machine ourselves.",
  ],
  [
    "Customised machines:",
    "We configure the machine for your container size, shape and production volume.",
  ],
  [
    "Quality checks at every stage:",
    "Your machine performs reliably from day one.",
  ],
  [
    "Auto De-Flashing technology:",
    "You get clean containers without manual trimming, which saves labour and time.",
  ],
];

const machineRange = [
  ["Single Head", "Startups and low to medium production"],
  ["Double Head", "Higher output with a balanced investment"],
  ["Triple Head", "High-volume, large-scale production"],
  ["Single Stage / Double Stage", "Choice of process based on your product"],
  ["Accumulator Head", "Larger containers, jerry cans and drums"],
  ["Auto De-Flashing", "Clean finish with lower manual labour"],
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

const serviceAreas = [
  [
    "Blow Moulding Machine Manufacturer in Noida:",
    "We help packaging and FMCG businesses in Noida set up production quickly, backed by our short distance from the city.",
  ],
  [
    "Blow Moulding Machine Manufacturer in Meerut:",
    "Meerut businesses get the same direct installation and after-sales support from our Delhi facility.",
  ],
  [
    "Ghaziabad and the rest of UP:",
    "We supply and support industrial units across western UP and the wider state.",
  ],
];

const industries = [
  "Packaging and FMCG",
  "Edible oil and lubricant bottling",
  "Chemical, phenyl and detergent packaging",
  "Water and beverage containers",
  "Jerry cans and industrial containers",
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
    "We deliver to your unit in UP and set up the machine with operator guidance.",
  ],
];

const faqs = [
  [
    "Q1. Is Faith Engineering Works a blow moulding machine manufacturer in Noida and Meerut?",
    "We are based in Delhi and supply and support machines directly to businesses in Noida, Meerut, Ghaziabad and across Uttar Pradesh. Being so close to western UP means you deal directly with the manufacturer.",
  ],
  [
    "Q2. Why should I choose a Delhi-based manufacturer if my business is in UP?",
    "Delhi's closeness to Noida, Ghaziabad and Meerut means faster delivery, quicker installation support and shorter response times for repairs and spare parts, compared to manufacturers located far away.",
  ],
  [
    "Q3. What container sizes can your machines make?",
    "Our machines produce containers from 100ml to 10 litres, from small cosmetic and pharma bottles to jerry cans and larger industrial containers.",
  ],
  [
    "Q4. Can you customise a machine for my container design?",
    "Yes. We configure the machine and mould according to your container size, shape and production volume. Share your sample or drawing and we will suggest the best setup.",
  ],
  [
    "Q5. What support do you provide after installation?",
    "We provide direct installation support, operator guidance and spare parts availability, backed by our Delhi facility being close by.",
  ],
  [
    "Q6. Which plastic materials can your machines process?",
    "Our machines process HDPE, PP and other commonly used plastics for bottles, jerry cans and industrial containers.",
  ],
  [
    "Q7. Which industries in Uttar Pradesh use your machines?",
    "Our machines are used in packaging and FMCG, edible oil and lubricant bottling, chemical and detergent packaging, and water and beverage container manufacturing.",
  ],
  [
    "Q8. How can I get the price of a blow moulding machine?",
    "Price depends on machine size, number of heads, stage type and features like Auto De-Flashing. Call us on +91 98715 80960 or send an enquiry and we will share a detailed quote.",
  ],
];

const h2Class =
  "text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-gray-900 leading-snug";
const ctaClass =
  "inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#850019] to-[#D20B19] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:shadow-md sm:text-base";
const linkClass = "font-bold text-[#d90429] hover:underline";
const tableClass =
  "overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm";

// `plain` drops the bullet for items that already start with an emoji.
function PointList({ items, ordered = false, plain = false }) {
  const ListTag = ordered ? "ol" : "ul";
  const listStyle = ordered
    ? "list-decimal pl-6"
    : plain
      ? "list-none"
      : "list-disc pl-6";
  return (
    <ListTag className={`space-y-3 text-gray-700 ${listStyle}`}>
      {items.map(([title, desc]) => (
        <li key={title}>
          <strong className="text-gray-900">{title}</strong> {desc}
        </li>
      ))}
    </ListTag>
  );
}

export default function BlowMouldingMachineManufacturerInUttarPradesh() {
  return (
    <main className="min-h-screen bg-[#fafafa] pb-24 font-sans text-[16px] leading-relaxed text-[#1c1c1c] lg:text-[18px]">
      <div className="mx-auto max-w-6xl space-y-14 px-4 pt-8 sm:px-6 lg:space-y-20 lg:px-8 lg:pt-12">
        {/* Hero */}
        <section className="space-y-8 lg:space-y-10">
          <h1 className="w-full font-serif text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-[42px]">
            Blow Moulding Machine Manufacturer in Uttar Pradesh: Direct from
            Delhi, Delivered Fast
          </h1>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-gray-700">
                Setting up or expanding plastic container production in Uttar
                Pradesh? The machine matters, but so does how quickly you get it
                and how fast help arrives when you need it.
              </p>
              <p className="text-gray-700">
                Faith Engineering Works is a trusted{" "}
                <Link href="/contact-us" className={linkClass}>
                  blow moulding machine manufacturer in Uttar Pradesh
                </Link>
                , supplying businesses in Noida, Ghaziabad, Meerut and across
                the state. We have been building machines in-house since 2000 at
                our Bawana Industrial Area facility in Delhi, just next to
                western UP.
              </p>
              <p className="text-gray-700">
                Our machines make bottles, jerry cans and containers from 100ml
                to 10 litres, with{" "}
                <strong className="text-gray-900">
                  Single, Double and Triple Head options
                </strong>{" "}
                and Auto De-Flashing for a clean finish. Every machine is
                configured for your product, not sold as a fixed standard model.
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
                  src="/other/b1.webp"
                  alt="Blow Moulding Machine Manufacturer in Uttar Pradesh"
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
          <h2 className={h2Class}>Technical Specifications (Sample Model)</h2>
          <div className={tableClass}>
            <table className="w-full border-collapse text-left">
              <thead className="bg-gradient-to-r from-[#850019] to-[#B00020] text-white">
                <tr>
                  <th className="w-1/2 px-4 py-3 font-semibold">
                    Specification
                  </th>
                  <th className="w-1/2 px-4 py-3 font-semibold">Details</th>
                </tr>
              </thead>
              <tbody>
                {specs.map(([label, value]) => (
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
          <p className="text-gray-700">
            Need different specifications? We customise machines as per your
            requirement.{" "}
            <Link href="/contact-us" className={linkClass}>
              Share your container size →
            </Link>
          </p>
        </section>

        {/* Delhi Advantage */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Why a Delhi-Based Manufacturer Is an Advantage for UP Buyers
          </h2>
          <p className="text-gray-700">
            Noida and Ghaziabad sit right next to Delhi, and Meerut is not far
            behind. For UP businesses, this closeness gives you real benefits:
          </p>
          <PointList items={delhiAdvantages} plain />
          <Link href="/contact-us" className={ctaClass}>
            👉 Plan a Factory Visit or Get a Quote
          </Link>
        </section>

        {/* Why Choose */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Why UP Businesses Choose Faith Engineering Works
          </h2>
          <PointList items={whyChoose} />
        </section>

        {/* Machine Range */}
        <section className="space-y-5">
          <h2 className={h2Class}>Our Blow Moulding Machine Range</h2>
          <div className={tableClass}>
            <table className="w-full border-collapse text-left">
              <thead className="bg-gradient-to-r from-[#850019] to-[#B00020] text-white">
                <tr>
                  <th className="w-1/2 px-4 py-3 font-semibold">
                    Configuration
                  </th>
                  <th className="w-1/2 px-4 py-3 font-semibold">Best For</th>
                </tr>
              </thead>
              <tbody>
                {machineRange.map(([config, bestFor]) => (
                  <tr
                    key={config}
                    className="border-b border-gray-200 last:border-b-0"
                  >
                    <td className="w-1/2 px-4 py-3 font-semibold text-gray-800">
                      {config}
                    </td>
                    <td className="w-1/2 px-4 py-3 text-gray-700">{bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-700">
            <strong className="text-gray-900">Capacity range:</strong> 100ml to
            10 litres
            <br />
            <strong className="text-gray-900">Materials:</strong> HDPE, PP and
            other commonly processed plastics
          </p>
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

        {/* Service Areas & Industries */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Serving Noida, Meerut, Ghaziabad & All of Uttar Pradesh
          </h2>
          <PointList items={serviceAreas} />
          <p className="font-bold text-gray-900">Industries we serve:</p>
          <ul className="list-disc space-y-2 pl-6 text-gray-700">
            {industries.map((industry) => (
              <li key={industry}>{industry}</li>
            ))}
          </ul>
          <p className="text-gray-700">
            Tell us what you want to manufacture, and we will help you choose
            the{" "}
            <Link href="/products" className={linkClass}>
              right machine
            </Link>
            , mould and capacity before you invest.
          </p>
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
          <h2 className={h2Class}>Frequently Asked Questions</h2>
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
            Ready to Start or Expand Your Plastic Container Production in Uttar
            Pradesh?
          </h2>
          <p className="text-white/90">
            Talk to our team today. Share your container size and production
            target, and we will recommend the right machine with a clear
            quotation.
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
