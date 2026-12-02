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

const whyChoose = [
  [
    "25+ years of manufacturing experience:",
    "We have been building machines since 2000.",
  ],
  [
    "100% in-house manufacturing:",
    "You deal directly with the team that builds your machine. No middlemen, no reselling.",
  ],
  [
    "Customised machines:",
    "We configure the machine for your container size, shape and production volume.",
  ],
  [
    "Quality checks at every stage:",
    "Every machine is tested before dispatch, so it performs reliably from day one.",
  ],
  [
    "Pan-India and global supply experience:",
    "Shipping to Hyderabad and the rest of Telangana is a routine part of our work.",
  ],
  [
    "Auto De-Flashing technology:",
    "You get clean, finished containers without manual trimming, which saves labour and time.",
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
    "Accumulator Blow Moulding Machine",
    "/products/accumulator-blow-moulding-machine-manufacturer/",
  ],
  [
    "High-Speed Blow Moulding Machine",
    "/products/high-speed-blow-molding-machine/",
  ],
];

const industries = [
  "Edible oil and lubricant packaging",
  "Chemical, phenyl and detergent bottles",
  "Cosmetics, personal care and pharma bottles",
  "Water and beverage containers",
  "Jerry cans and industrial containers",
];

const supportPoints = [
  [
    "Safe delivery:",
    "We dispatch machines through trusted freight and logistics networks to Hyderabad and all districts of Telangana.",
  ],
  [
    "Planned installation:",
    "Our engineers visit your facility for installation and commissioning. The schedule is fixed in advance.",
  ],
  [
    "Quick support:",
    "Most issues are solved over a call or video with our engineering team. For hands-on problems, we arrange a site visit.",
  ],
  [
    "Spare parts:",
    "We build the machines ourselves, so we know exactly which parts you need and dispatch them quickly.",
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
    "We deliver to Telangana and set up your machine at your site.",
  ],
];

const faqs = [
  [
    "Q1. Is Faith Engineering Works a blow moulding machine manufacturer for Telangana and Hyderabad?",
    "Yes. We manufacture machines in-house in Delhi and supply them to businesses across Telangana, including Hyderabad. Delivery, installation and after-sales support are handled by our own team.",
  ],
  [
    "Q2. Do you provide support in Hyderabad even though your factory is in Delhi?",
    "Yes. We offer remote diagnosis over call or video, on-site visits for installation and repairs, and direct dispatch of spare parts. Distance does not reduce the support you get.",
  ],
  [
    "Q3. What container sizes can your machines make?",
    "Our machines produce containers from 100ml to 10 litres, from small cosmetic and pharma bottles to jerry cans and larger industrial containers.",
  ],
  [
    "Q4. Can you customise a machine for my container design?",
    "Yes. We configure the machine and mould according to your container size, shape and production volume. Send us your sample or drawing and we will suggest the best setup.",
  ],
  [
    "Q5. Which plastic materials can your machines process?",
    "Our machines process HDPE, PP and other commonly used plastics for bottles, jerry cans and industrial containers.",
  ],
  [
    "Q6. How is the machine delivered from Delhi to Telangana?",
    "We use the same freight and logistics networks we use for pan-India and international shipping. Delivery and installation are scheduled in advance, so you know the timeline.",
  ],
  [
    "Q7. What is the difference between Single, Double and Triple Head machines?",
    "The number of heads decides how many containers are produced in each cycle. Single Head suits startups and smaller runs. Double and Triple Head give higher output for larger production. We help you choose based on your target volume and budget.",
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

export default function BlowMouldingMachineManufacturerInTelangana() {
  return (
    <main className="min-h-screen bg-[#fafafa] pb-24 font-sans text-[16px] leading-relaxed text-[#1c1c1c] lg:text-[18px]">
      <div className="mx-auto max-w-6xl space-y-14 px-4 pt-8 sm:px-6 lg:space-y-20 lg:px-8 lg:pt-12">
        {/* Hero */}
        <section className="space-y-8 lg:space-y-10">
          <h1 className="w-full font-serif text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-[42px]">
            Blow Moulding Machine Manufacturer in Telangana: Built for Your
            Production Needs
          </h1>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-gray-700">
                Starting or expanding a plastic container business in Telangana?
                You need a machine that runs fast, wastes less material, and
                keeps running for years.
              </p>
              <p className="text-gray-700">
                Faith Engineering Works is a trusted{" "}
                <Link href="/contact-us" className={linkClass}>
                  blow moulding machine manufacturer in Telangana
                </Link>{" "}
                and Hyderabad. We have been designing and building machines
                in-house since 2000. Our machines produce bottles, jerry cans
                and containers from 100ml to 10 litres, with Single, Double and
                Triple Head options and an{" "}
                <strong className="text-gray-900">
                  Auto De-Flashing system
                </strong>{" "}
                for a clean finish.
              </p>
              <p className="text-gray-700">
                Every machine is made to suit your product, container size and
                daily output, not sold as a one-size-fits-all model.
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
                  alt="Blow Moulding Machine Manufacturer in Telangana"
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
              Tell us your container size →
            </Link>
          </p>
        </section>

        {/* Why Choose */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Why Telangana Businesses Choose Faith Engineering Works
          </h2>
          <PointList items={whyChoose} />
          <Link href="/contact-us" className={ctaClass}>
            👉 Request Your Custom Quote
          </Link>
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

        {/* Industries */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Industries We Serve in Hyderabad & Telangana
          </h2>
          <p className="text-gray-700">
            Our machines are used to make containers for:
          </p>
          <ul className="list-disc space-y-2 pl-6 text-gray-700">
            {industries.map((industry) => (
              <li key={industry}>{industry}</li>
            ))}
          </ul>
          <p className="text-gray-700">
            Whatever you want to manufacture, we will help you choose the{" "}
            <Link href="/products" className={linkClass}>
              right machine
            </Link>
            , mould and capacity before you invest.
          </p>
        </section>

        {/* Support */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            "Your Factory Is in Delhi. What About Support in Telangana?"
          </h2>
          <p className="text-gray-700">
            It is a fair question, and here is how it works:
          </p>
          <PointList items={supportPoints} />
          <p className="text-gray-700">
            Distance only affects logistics. It does not affect machine quality
            or the support you receive.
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
            Ready to Start or Expand Your Plastic Container Production in
            Telangana?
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
