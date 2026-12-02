import Image from "next/image";
import Link from "next/link";

const PHONE_HREF = "tel:+919871580960";
const WHATSAPP_HREF = "https://wa.me/919871580960";

const atAGlance = [
  ["Manufacturer", "Faith Engineering Works"],
  [
    "Manufacturing Location",
    "Bawana Industrial Area, Delhi (in-house, since 2000)",
  ],
  ["Material Specialisation", "HDPE-calibrated (also PP and other plastics)"],
  ["Capacity Range", "100ml to 10 litres"],
  ["Configurations", "Single Head, Double Head, Triple Head"],
  ["Stage Options", "Single Stage, Double Stage, Accumulator Head"],
  ["Key Feature", "Auto De-Flashing system"],
  ["Areas Served in UP", "Noida, Meerut and across the state"],
  ["Travel Time from Delhi", "Same-day to next-day by road"],
  ["Track Record", "15+ years verified on IndiaMART, 4.6-star rating"],
];

const sampleSpecs = [
  ["Blowing Capacity", "50 ml"],
  ["Screw Diameter", "25 mm"],
  ["Max. Plasticizing Capacity", "15 Kg/Hr"],
  ["Production Capacity", "150 BPH"],
  ["Country of Origin", "Made in India"],
];

const hdpeUses = [
  [
    "Chemical and lubricant bottles:",
    "an uneven seam does not show up until the product has been sitting on a shelf or in transit.",
  ],
  [
    "Detergent containers:",
    "they must survive rough handling without cracking at the base.",
  ],
  [
    "Water storage containers:",
    "they sit outdoors for years, and uneven wall thickness is often the first thing to fail under sun and repeated impact.",
  ],
];

const buildFeatures = [
  [
    "✅ Parison control tuned for HDPE:",
    "wall thickness stays consistent instead of drifting over a long production run.",
  ],
  [
    "✅ Single, Double and Triple Head options:",
    "the machine scales with how much you actually produce.",
  ],
  [
    "✅ Accumulator Head for large containers (5 litres and above):",
    "jerry cans and drums, where one uneven shot of plastic becomes a weak point.",
  ],
  [
    "✅ Auto De-Flashing:",
    "containers come out clean without a manual trimming step in every cycle.",
  ],
  ["✅ Full range from 100ml to 10 litres.", ""],
];

const whyChoose = [
  [
    "25+ years in one trade:",
    "we have been manufacturing blow moulding machines since 2000, and that experience shapes how we build.",
  ],
  [
    "100% in-house manufacturing:",
    "every machine is designed, built and tested by the same team that will answer your call if something needs attention later. We do not resell equipment made by others.",
  ],
  [
    "Verified track record:",
    "our IndiaMART GST TrustSEAL profile has been active for over 15 years, with a 4.6-star rating from real client reviews.",
  ],
  [
    "Factory visits welcome:",
    "you can walk through our facility before deciding anything. It answers more questions than a sales call.",
  ],
  [
    "Customised machines:",
    "machines are configured around what you actually produce, not sold off a fixed price list.",
  ],
];

const proximityBenefits = [
  [
    "🚚 Faster delivery:",
    "a shorter transport distance between order and installation.",
  ],
  [
    "🔧 Same-day or next-day site visits:",
    "no coordinating a visit from across the country.",
  ],
  ["⚡ Quicker spare parts:", "a part travels a few hours, not a few days."],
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

const serviceAreas = [
  [
    "HDPE blow moulding machine manufacturer in Noida:",
    "We help packaging and FMCG businesses set up HDPE production quickly, with direct manufacturing, delivery and after-sales support.",
  ],
  [
    "HDPE blow moulding machine manufacturer in Meerut:",
    "Meerut units get the same direct support from our Delhi facility.",
  ],
];

const industries = [
  "Edible oil and lubricant bottling",
  "Detergent and chemical packaging, where a leak is a real liability",
  "Packaging and FMCG",
  "Water and beverage containers",
  "Jerry cans and industrial drums",
];

const orderSteps = [
  [
    "Share your requirement:",
    "Tell us your container size, material and daily output.",
  ],
  [
    "Get a recommendation and quote:",
    "We suggest the right machine and send a clear quotation.",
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
    "Q1. Is Faith Engineering Works an HDPE blow moulding machine manufacturer for Uttar Pradesh?",
    "Yes. We manufacture HDPE-calibrated machines in-house in Delhi and supply and support businesses across Uttar Pradesh, including Noida and Meerut.",
  ],
  [
    "Q2. UP has a large edible oil and FMCG packaging industry. Are your machines suited for it?",
    "Yes. Our machines process HDPE, commonly used for edible oil, lubricant and FMCG containers, with parison control tuned for consistent wall thickness in these applications.",
  ],
  [
    "Q3. What actually changes when a machine is calibrated for HDPE?",
    'Parison control and cooling settings are tuned to how HDPE melts and sets. This keeps wall thickness more consistent than a machine set up generically for "plastic."',
  ],
  [
    "Q4. Do you serve Noida and Meerut specifically?",
    "Yes. We provide direct manufacturing, delivery and after-sales support to businesses in both Noida and Meerut, as well as Ghaziabad and other parts of UP.",
  ],
  [
    "Q5. What container sizes can your machines produce?",
    "Our machines make containers from 100ml to 10 litres, from small bottles to large industrial containers like jerry cans and drums.",
  ],
  [
    "Q6. Why does it help that your factory is near UP?",
    "Being a short road journey from Noida and Meerut means faster installation, quicker on-site repairs and shorter delivery times for spare parts.",
  ],
  [
    "Q7. Can you customise a machine for my container design?",
    "Yes. Machines and moulds are configured around your container size, shape and production requirement, not sold as one fixed model. Share your sample or drawing and we will suggest the best setup.",
  ],
  [
    "Q8. What does after-sales support look like, and how do I get a price?",
    "Since we build machines in-house, our own team handles installation, operator guidance and spare parts directly, with no reseller in between. For pricing, call +91 98715 80960 or send an enquiry. Price depends on machine size, heads, stage type and features like Auto De-Flashing.",
  ],
];

const h2Class =
  "text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-gray-900 leading-snug";
const ctaClass =
  "inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#850019] to-[#D20B19] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:shadow-md sm:text-base";
const linkClass = "font-bold text-[#d90429] hover:underline";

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
          <strong className="text-gray-900">{title}</strong>
          {desc ? ` ${desc}` : null}
        </li>
      ))}
    </ListTag>
  );
}

function TwoColumnTable({ headings, rows }) {
  return (
    <div className="overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-left">
        {headings && (
          <thead className="bg-gradient-to-r from-[#850019] to-[#B00020] text-white">
            <tr>
              {headings.map((heading) => (
                <th key={heading} className="w-1/2 px-4 py-3 font-semibold">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
        )}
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

export default function HDPEBlowMoldingMachineUttarPradesh() {
  return (
    <main className="min-h-screen bg-[#fafafa] pb-24 font-sans text-[16px] leading-relaxed text-[#1c1c1c] lg:text-[18px]">
      <div className="mx-auto max-w-6xl space-y-14 px-4 pt-8 sm:px-6 lg:space-y-20 lg:px-8 lg:pt-12">
        {/* Hero */}
        <section className="space-y-8 lg:space-y-10">
          <h1 className="w-full font-serif text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-[42px]">
            HDPE Blow Moulding Machine Manufacturer in Uttar Pradesh: Built for
            HDPE, Close to Noida & Meerut
          </h1>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-gray-700">
                Ask what goes wrong with a poorly set-up blow moulding machine,
                and the answer is rarely a breakdown. It is usually quieter:
                bottles that looked fine at first, then showed thin spots near
                the base, or seams that held in testing but failed after weeks
                of real production. Very often, the root cause is the same: the
                machine was never properly set up for HDPE.
              </p>
              <p className="text-gray-700">
                Faith Engineering Works is an{" "}
                <Link href="/contact-us" className={linkClass}>
                  HDPE blow moulding machine manufacturer in Uttar Pradesh
                </Link>
                , supplying and supporting businesses in Noida, Meerut,
                Ghaziabad and across the state. We have been building every
                machine in-house since 2000 at our Bawana Industrial Area
                facility in Delhi, with HDPE's parison control tuned right from
                the start, not fixed after the fact.
              </p>
              <p className="text-gray-700">
                Our machines produce containers from 100ml to 10 litres, with{" "}
                <Link href="/products" className={linkClass}>
                  Single, Double and Triple Head options
                </Link>{" "}
                and Auto De-Flashing for a clean finish.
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
                  alt="HDPE Blow Moulding Machine Manufacturer in Uttar Pradesh"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* At a Glance */}
        <section className="space-y-5">
          <h2 className={h2Class}>At a Glance</h2>
          <TwoColumnTable rows={atAGlance} />
        </section>

        {/* Technical Specifications */}
        <section className="space-y-5">
          <h2 className={h2Class}>Technical Specifications (Sample Model)</h2>
          <TwoColumnTable
            headings={["Specification", "Details"]}
            rows={sampleSpecs}
          />
          <p className="text-gray-700">
            Need a different capacity or output? We customise machines as per
            your requirement.{" "}
            <Link href="/contact-us" className={linkClass}>
              Share your container size →
            </Link>
          </p>
        </section>

        {/* Why HDPE Needs Its Own Settings */}
        <section className="space-y-5">
          <h2 className={h2Class}>Why HDPE Needs Its Own Machine Settings</h2>
          <p className="text-gray-700">
            HDPE is not difficult to work with, but it melts and cools
            differently from other plastics. A machine only loosely set up for
            "plastic" in general tends to show its limits exactly where it
            matters most:
          </p>
          <PointList items={hdpeUses} />
          <p className="text-gray-700">
            These problems are not dramatic on day one. They show up gradually,
            which is why they are easy to miss when comparing machines on a spec
            sheet.
          </p>
        </section>

        {/* What We Build */}
        <section className="space-y-5">
          <h2 className={h2Class}>What We Build Around HDPE</h2>
          <PointList items={buildFeatures} plain />
          <Link href="/contact-us" className={ctaClass}>
            👉 Request Your Custom Quote
          </Link>
        </section>

        {/* Why Choose */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Why UP Businesses Choose Faith Engineering Works
          </h2>
          <PointList items={whyChoose} />
        </section>

        {/* Proximity */}
        <section className="space-y-5">
          <h2 className={h2Class}>Why Being Close to Noida & Meerut Matters</h2>
          <p className="text-gray-700">
            Installation, servicing and spare parts are a years-long
            relationship, not a one-time transaction. Being a short drive from
            Noida and Meerut means:
          </p>
          <PointList items={proximityBenefits} plain />
          <p className="text-gray-700">
            None of this shows up in a spec comparison, but it often decides
            whether a small issue gets fixed in an afternoon or turns into a
            week of lost production.
          </p>
          <Link href="/contact-us" className={ctaClass}>
            👉 Plan a Factory Visit or Get a Quote
          </Link>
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

        {/* Service Areas */}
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
            What connects these industries is a product that must hold up over
            time: sitting in storage, surviving transport or resisting what it
            is filled with. That is where{" "}
            <strong className="text-gray-900">
              HDPE's chemical resistance and durability
            </strong>{" "}
            matter most.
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
            Evaluating an HDPE Blow Moulding Machine Manufacturer in Uttar
            Pradesh?
          </h2>
          <p className="text-white/90">
            We would rather talk through your actual container size, material
            and production volume than hand you a generic brochure. We are close
            enough to Noida and Meerut to back that up with real support, not
            just a promise.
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
