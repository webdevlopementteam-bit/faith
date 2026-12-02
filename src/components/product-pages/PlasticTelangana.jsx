import Link from "next/link";
import { ProductGallery } from "@/components/ProductGallery";

const PHONE_HREF = "tel:+919871580960";
const WHATSAPP_HREF = "https://wa.me/919871580960";

const machineSpecs = [
  ["Container Volume", "Up to 1 L"],
  ["Process Type", "Blow Moulding"],
  ["Number of Cavities", "Single Cavity"],
  ["Automation Grade", "Automatic"],
  ["Material Type", "HDPE"],
  ["Mould Thickness", "200 mm"],
  ["Plastics Processed", "HDPE, LDPE, PP"],
  ["Warranty", "1 Year"],
];

const machineHighlights = [
  ["✅ Uniform wall thickness:", "consistent containers, batch after batch."],
  [
    "✅ V-Strip technology:",
    "better sealing, stronger and more durable containers.",
  ],
  ["✅ Single Stage process:", "rapid heating and precise forming."],
  ["✅ Energy-efficient, low waste:", "less material wasted, better margins."],
  ["✅ Robust construction:", "built for long-term, high-volume production."],
  ["✅ Easy to operate:", "simple enough for newer operators."],
  [
    "✅ Flexible use:",
    "food & beverage, cosmetics and pharmaceutical packaging.",
  ],
];

const quickFacts = [
  ["Manufacturer", "Faith Engineering Works"],
  [
    "Manufacturing Location",
    "Bawana Industrial Area, Delhi (in-house, since 2000)",
  ],
  ["Capacity Range", "100 ml to 10 litres"],
  ["Configurations", "Single Head, Double Head, Triple Head"],
  ["Stage Options", "Single Stage, Double Stage, Accumulator Head"],
  ["Auto De-Flashing", "Available on selected configurations"],
  ["Materials Processed", "HDPE, LDPE, PP and other common plastics"],
  ["Areas Served in Telangana", "Hyderabad and across the state"],
  [
    "Delivery",
    "Dispatched via established freight networks, installation scheduled in advance",
  ],
  ["Track Record", "15+ years verified on IndiaMART, 4.6-star rating"],
];

const materials = [
  [
    "HDPE:",
    "chemical, lubricant and detergent bottles, thanks to its chemical resistance and durability.",
  ],
  ["LDPE:", "soft, flexible containers."],
  ["PP (Polypropylene):", "containers that need higher heat resistance."],
];

const multiMaterialGains = [
  [
    "Room to grow:",
    "add a new product line later without buying new equipment.",
  ],
  [
    "Wider market:",
    "one machine platform can serve oil, lubricant, detergent, pharma and water container customers.",
  ],
  ["Lower risk:", "you are not locked into one product if demand changes."],
];

const sellerAnswers = [
  [
    "✅ If the seller builds in-house:",
    "the same engineers who built your machine guide your installation, troubleshooting and spare parts.",
  ],
  [
    "❌ If the seller only resells:",
    "support goes through a middleman, and answers get slower and vaguer.",
  ],
];

const processSteps = [
  ["Melting:", "the plastic is melted inside the machine."],
  [
    "Parison formation:",
    "the melted plastic is pushed out as a hollow tube called a parison.",
  ],
  [
    "Moulding:",
    "the tube is placed inside a mould shaped like your final container.",
  ],
  ["Blowing:", "air is blown in, pushing the plastic against the mould walls."],
  [
    "Cooling and ejection:",
    "the plastic cools, the mould opens and the finished container is ejected.",
  ],
];

const whatWeBuild = [
  [
    "Single, Double and Triple Head configurations:",
    "matched to your production volume.",
  ],
  [
    "Single Stage, Double Stage and Accumulator Head setups:",
    "for containers from 100 ml to 10 litres.",
  ],
  ["Auto De-Flashing systems:", "for a clean finish without manual trimming."],
  ["Machines for HDPE, LDPE, PP and other common plastics.", ""],
];

const supportSteps = [
  [
    "🚚 Dispatch:",
    "machines ship through the same freight networks we use for deliveries across India and for export.",
  ],
  [
    "🔧 Installation:",
    "scheduled in advance. Our team travels to your facility in Telangana for setup and commissioning.",
  ],
  [
    "📞 Troubleshooting:",
    "most issues are solved quickly through remote guidance over call or video. We arrange a visit when hands-on attention is needed.",
  ],
  [
    "⚙️ Spare parts:",
    "dispatched directly to you, since we built your machine and know exactly what it needs.",
  ],
];

const industries = [
  "Pharma and cosmetics bottles",
  "Food & beverage packaging",
  "Edible oil and lubricant bottles",
  "Chemical and detergent packaging",
  "Water containers",
];

const orderSteps = [
  [
    "Share your requirement:",
    "tell us your container size, plastic material and daily output.",
  ],
  [
    "Get a recommendation and quote:",
    "we confirm whether this model fits, or suggest another.",
  ],
  [
    "Manufacturing and testing:",
    "your machine is built and quality-checked at our Delhi facility.",
  ],
  [
    "Delivery and installation:",
    "we dispatch to your unit in Telangana and set up the machine with operator guidance.",
  ],
];

const faqs = [
  [
    "Q1. Is Faith Engineering Works a plastic blow moulding machine manufacturer in Telangana?",
    "Yes. We manufacture machines in-house in Delhi and supply and support businesses across Telangana, including Hyderabad, through planned delivery and installation.",
  ],
  [
    "Q2. Which plastics can your machines process?",
    "Our machines process HDPE, LDPE, PP and other commonly used plastics, so you can make different container types on the same machine platform.",
  ],
  [
    "Q3. Do you serve businesses in Hyderabad specifically?",
    "Yes. We provide manufacturing, delivery and after-sales support to businesses in Hyderabad and across Telangana.",
  ],
  [
    "Q4. How is the machine delivered and supported from Delhi to Telangana?",
    "Machines are dispatched through freight networks. Installation is scheduled in advance, and ongoing support starts with remote guidance over call or video, with a visit arranged when needed.",
  ],
  [
    "Q5. What capacity range do you offer?",
    "We build machines from 100 ml to 10 litres, in Single, Double and Triple Head configurations, covering small bottles as well as large industrial containers.",
  ],
  [
    "Q6. Can you customise a machine for my container design?",
    "Yes. Head configuration, stage type and mould setup are adjusted around your container and material. Share your sample or drawing and we will suggest the best setup.",
  ],
  [
    "Q7. What after-sales support do you provide?",
    "You get installation support, operator guidance, remote troubleshooting and direct dispatch of spare parts from our team. Our machines also come with a 1-year warranty.",
  ],
  [
    "Q8. How can I verify your track record, and how do I get a price?",
    "Our IndiaMART GST TrustSEAL profile has been active for over 15 years, with a 4.6-star rating. For pricing, call +91 98715 80960 or send an enquiry. Price depends on capacity, head configuration and features like Auto De-Flashing.",
  ],
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question.replace(/^Q\d+\.\s*/i, ""),
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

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

// Omit `headings` for a plain label/value table without a header row.
function SpecTable({ headings, rows }) {
  return (
    <div className="overflow-x-auto rounded-md border border-gray-200 bg-white shadow-sm">
      <table className="w-full min-w-[320px] border-collapse text-left">
        {headings && (
          <thead className="bg-gradient-to-r from-[#850019] to-[#B00020] text-white">
            <tr>
              {headings.map((heading, index) => (
                <th key={heading || index} className="px-4 py-3 font-semibold">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map(([label, ...values]) => (
            <tr
              key={label}
              className="border-b border-gray-200 last:border-b-0"
            >
              <td className="px-4 py-3 font-semibold text-gray-800">{label}</td>
              {values.map((value) => (
                <td key={value} className="px-4 py-3 text-gray-700">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PlasticTelangana({ product }) {
  return (
    <div className="min-h-screen bg-[#fafafa] pb-24 font-sans text-[16px] leading-relaxed text-[#1c1c1c] lg:text-[18px]">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD schema
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto max-w-6xl space-y-14 px-4 pt-8 sm:px-6 lg:space-y-20 lg:px-8 lg:pt-12">
        {/* Hero */}
        <section className="space-y-8 lg:space-y-10">
          <h1 className="w-full font-serif text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-[42px]">
            Plastic Blow Moulding Machine Manufacturer in Telangana: 1 Litre
            Single Head Single Stage
          </h1>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-gray-700">
                Buying machinery from a manufacturer in another state is a big
                decision. Before you pay, you should know exactly who built the
                machine, how it reaches you, and who supports it after
                installation.
              </p>
              <p className="text-gray-700">
                Faith Engineering Works is a{" "}
                <Link href="/contact-us" className={linkClass}>
                  plastic blow moulding machine manufacturer
                </Link>{" "}
                serving Telangana, including Hyderabad. We build every machine
                in-house at our Bawana (Delhi) facility and have done so since
                2000. Our machines process HDPE, LDPE, PP and other common
                plastics, so you can start with one product and expand into
                others later without changing your machine platform.
              </p>
              <p className="text-gray-700">
                Our featured model, the{" "}
                <strong className="text-gray-900">
                  1 Litre Single Head Single Stage Blow Moulding Machine with
                  V-Strip
                </strong>
                , is made for efficient production of containers up to 1 litre.
                Rapid heating and precise moulding give uniform wall thickness,
                and V-Strip technology improves sealing and durability. It is
                user-friendly, energy-efficient and keeps material waste low,
                which makes it suitable for food & beverage, cosmetics and
                pharmaceutical packaging.
              </p>
              <p className="flex flex-wrap gap-x-3 gap-y-2 font-semibold text-gray-800">
                <Link href="/contact-us" className={linkClass}>
                  👉 Get a Quotation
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

            {/* Product Images */}
            <div className="rounded-2xl bg-[#fdeee4]/60 p-3 shadow-inner sm:p-4 lg:col-span-6">
              <ProductGallery images={product.images} />
            </div>
          </div>
        </section>

        {/* Technical Specifications */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Technical Specifications (1 Litre Single Head Single Stage with
            V-Strip)
          </h2>
          <SpecTable
            headings={["Specification", "Details"]}
            rows={machineSpecs}
          />
        </section>

        {/* Custom CTA */}
        <section className="space-y-4 rounded-2xl border border-red-100 bg-gradient-to-r from-[#FFF5F5] to-white p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-gray-900 sm:text-3xl">
            🔧 Need a Different Capacity or Custom Mould Design?
          </h2>
          <p className="text-gray-700">
            Talk directly with our engineering team for a technical quote. We
            configure machines for your container size, shape, material and
            production volume.
          </p>
          <Link href="/contact-us" className={ctaClass}>
            👉 Get Quotation
          </Link>
        </section>

        {/* Why This Machine */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Why Telangana Businesses Choose This Machine
          </h2>
          <PointList items={machineHighlights} plain />
        </section>

        {/* Quick Facts */}
        <section className="space-y-5">
          <h2 className={h2Class}>Quick Facts</h2>
          <SpecTable rows={quickFacts} />
          <p className="text-gray-700">
            Not sure this model fits? For other capacities or output, we have{" "}
            <Link href="/products" className={linkClass}>
              more configurations
            </Link>
            . Tell us your requirement and we will suggest the right one.
          </p>
        </section>

        {/* Materials */}
        <section className="space-y-5">
          <h2 className={h2Class}>One Machine, More Than One Plastic</h2>
          <p className="text-gray-700">
            Many buyers assume a plastic blow moulding machine is limited to one
            material. Ours are built to handle a range:
          </p>
          <PointList items={materials} />
          <p className="font-bold text-gray-900">What this gives you:</p>
          <PointList items={multiMaterialGains} />
          <Link href="/contact-us" className={ctaClass}>
            👉 Get a Cost Comparison for Your Container
          </Link>
        </section>

        {/* The One Question */}
        <section className="space-y-5">
          <h2 className={h2Class}>The One Question to Ask Before You Buy</h2>
          <p className="text-gray-700">
            Before you order from a manufacturer outside your state, ask one
            specific thing:
          </p>
          <p className="font-bold text-gray-900">
            "Who built this machine, and who supports it after dispatch?"
          </p>
          <PointList items={sellerAnswers} plain />
          <p className="text-gray-700">
            That single question usually separates a real manufacturer from a
            trader.
          </p>
        </section>

        {/* Process */}
        <section className="space-y-5">
          <h2 className={h2Class}>How a Blow Moulding Machine Works</h2>
          <PointList items={processSteps} ordered />
        </section>

        {/* What We Build */}
        <section className="space-y-5">
          <h2 className={h2Class}>What Faith Engineering Works Builds</h2>
          <PointList items={whatWeBuild} />
          <p className="text-gray-700">
            Every machine is built in-house, not sourced from a third party.
          </p>
        </section>

        {/* Delivery & Support */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Delhi to Telangana: How Delivery and Support Actually Work
          </h2>
          <p className="text-gray-700">
            Telangana is far from Delhi, so here is exactly how we handle it:
          </p>
          <PointList items={supportSteps} plain />
          <p className="text-gray-700">
            Distance affects logistics planning, not machine quality or the
            level of support you receive.
          </p>
        </section>

        {/* Track Record */}
        <section className="space-y-5">
          <h2 className={h2Class}>A Track Record You Can Check Yourself</h2>
          <p className="text-gray-700">
            We have been building blow moulding machines from our Delhi facility
            since 2000. Our IndiaMART GST TrustSEAL profile has been active for
            over 15 years, with a 4.6-star rating from real client reviews.
            Check it yourself instead of trusting a website's claims alone.
          </p>
          <Link href="/contact-us" className={ctaClass}>
            👉 Plan a Factory Visit
          </Link>
        </section>

        {/* Industries */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Industries We Serve in Hyderabad and Across Telangana
          </h2>
          <ul className="list-disc space-y-2 pl-6 text-gray-700">
            {industries.map((industry) => (
              <li key={industry}>{industry}</li>
            ))}
          </ul>
          <p className="text-gray-700">
            Whatever your product, we configure the machine around your
            container size, plastic material and production volume.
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
            Looking for a Plastic Blow Moulding Machine Manufacturer for Your
            Telangana Plant?
          </h2>
          <p className="text-white/90">
            Tell us your container size, plastic material and daily output. Our
            engineers will recommend the right machine and send you a quote. We
            build in-house, ship across India and have a clear installation and
            support process for Hyderabad and the rest of Telangana.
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
    </div>
  );
}
