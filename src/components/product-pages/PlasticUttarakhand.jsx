import Link from "next/link";
import { ProductGallery } from "@/components/ProductGallery";

const PHONE_HREF = "tel:+919871580960";
const WHATSAPP_HREF = "https://wa.me/919871580960";

const machineSpecs = [
  ["Container Volume", "Up to 1 L"],
  ["Process Type", "Blow"],
  ["Cavity Count", "Single Cavity"],
  ["Automation Grade", "Automatic"],
  ["Material", "HDPE"],
  ["Mould Thickness", "200 mm"],
  ["Warranty", "1 Year"],
  ["Plastics Processed", "HDPE, LDPE and other common plastics"],
];

const machineHighlights = [
  ["✅ 1-year warranty:", "coverage that gives you confidence from day one."],
  [
    "✅ V-Strip technology:",
    "improves sealing and adds container strength and durability.",
  ],
  ["✅ Uniform wall thickness:", "consistent containers, batch after batch."],
  [
    "✅ Single head, single stage:",
    "a simple process with rapid heating and precise moulding.",
  ],
  [
    "✅ Energy-efficient and low waste:",
    "less material wasted, more efficiency.",
  ],
  [
    "✅ Robust construction:",
    "built for long-term reliability and consistent performance in high-volume production.",
  ],
  ["✅ User-friendly operation:", "easier to run, even for newer operators."],
];

const atAGlance = [
  ["Manufacturer", "Faith Engineering Works"],
  [
    "Manufacturing Location",
    "Bawana Industrial Area, Delhi (in-house, since 2000)",
  ],
  ["Our Capacity Range", "100ml to 10 litres"],
  ["Our Configurations", "Single Head, Double Head, Triple Head"],
  ["Our Stage Options", "Single Stage, Double Stage, Accumulator Head"],
  ["Materials Processed", "HDPE, PP and other commonly used plastics"],
  ["Areas Served in Uttarakhand", "Haridwar (SIDCUL), Rudrapur, Dehradun"],
  ["Travel Time from Delhi", "Same-day to next-day by road"],
];

const materials = [
  [
    "HDPE:",
    "for chemical, lubricant and detergent containers that need chemical resistance and durability.",
  ],
  [
    "LDPE and PP (Polypropylene):",
    "for containers needing different flexibility or higher heat resistance.",
  ],
  [
    "Other commonly used plastics:",
    "tell us your material and we will confirm the right setup.",
  ],
];

const locationComparison = [
  [
    "Installation timeline",
    "Faster, with same-day or next-day travel",
    "Longer coordination and travel time",
  ],
  [
    "Repair response",
    "Quicker on-site visits when needed",
    "Delayed by distance",
  ],
  ["Spare parts delivery", "Shorter transit time", "Longer shipping delays"],
  [
    "Communication",
    "Often direct with the manufacturing team",
    "May route through intermediaries",
  ],
];

const industries = [
  "Pharmaceutical and pharma-adjacent packaging",
  "Chemical and detergent packaging",
  "Edible oil and lubricant bottling",
  "Cosmetic packaging",
  "Packaging and FMCG",
];

const aboutPoints = [
  [
    "Verified track record:",
    "our IndiaMART GST TrustSEAL profile has been active for over 15 years, with a 4.6-star rating from real client reviews.",
  ],
  [
    "Direct support:",
    "installation, spare parts and troubleshooting come from the team that built your machine.",
  ],
];

const orderSteps = [
  [
    "Share your requirement:",
    "Tell us your container size, material and daily output.",
  ],
  [
    "Get a recommendation and quote:",
    "We confirm whether this model fits, or suggest another.",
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
    "Q1. Is Faith Engineering Works a plastic blow moulding machine manufacturer in Uttarakhand and Haridwar?",
    "Yes. Machines are manufactured in-house in Delhi and supplied and supported across Uttarakhand, including Haridwar, Rudrapur and Dehradun.",
  ],
  [
    "Q2. What container size does this machine make, and what is the warranty?",
    "This model makes containers up to 1 litre, with a single cavity. It comes with a 1-year warranty. Share your requirement and we will confirm the warranty terms along with the quote.",
  ],
  [
    "Q3. What does V-Strip do?",
    "V-Strip technology improves the machine's sealing capability, which adds to the strength and durability of the container. For details on how it fits your container design, talk to our engineering team.",
  ],
  [
    "Q4. Are your machines suited for Haridwar's SIDCUL industries?",
    "Yes. Our machines process HDPE and PP, materials commonly used in the pharmaceutical, chemical and packaging sectors that make up much of SIDCUL's industrial base.",
  ],
  [
    "Q5. What plastic materials can your machines handle?",
    "HDPE, LDPE, PP and other commonly used plastics, allowing flexibility across different container types. Tell us your material and we will confirm the right setup.",
  ],
  [
    "Q6. How fast can installation happen for a unit in Haridwar or Rudrapur?",
    "Delhi is a same-day or next-day road journey from these locations, so installation scheduling is generally faster than with a manufacturer based much further away.",
  ],
  [
    "Q7. What happens if a machine needs repair after installation in Uttarakhand?",
    "Our team can generally reach Haridwar, Rudrapur or Dehradun within a day for on-site support, along with remote troubleshooting where possible.",
  ],
  [
    "Q8. Can you customise a machine, and how do I get a price?",
    "Yes. Machines and moulds are configured around your container's size, shape and plastic material. For pricing, call +91 98715 80960 or send an enquiry. Price depends on capacity, head configuration and features.",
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
          <strong className="text-gray-900">{title}</strong> {desc}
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

export default function PlasticUttarakhand({ product }) {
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
            Plastic Blow Moulding Machine Manufacturer in Uttarakhand: 1L Single
            Head Single Stage with V-Strip
          </h1>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-gray-700">
                Setting up a 1-litre container line in Haridwar, Rudrapur or
                Dehradun? The manufacturer you choose affects more than the
                purchase price. It decides how fast you are up and running, and
                how quickly problems get solved later.
              </p>
              <p className="text-gray-700">
                Faith Engineering Works is a{" "}
                <Link href="/contact-us" className={linkClass}>
                  plastic blow moulding machine manufacturer in Uttarakhand
                </Link>{" "}
                and Haridwar, building machines in-house in Delhi since 2000.
                The 1L Single Stage Single Head Blow Moulding Machine with
                V-Strip is made for efficient production of 1-litre plastic
                containers. The single head and straightforward single-stage
                process give rapid heating and precise moulding, with uniform
                wall thickness. V-Strip technology improves sealing and adds
                container strength and durability. It is user-friendly,
                energy-efficient and built to waste less material.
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
            Technical Specifications (1L Single Head Single Stage with V-Strip)
          </h2>
          <SpecTable
            headings={["Specification", "Details"]}
            rows={machineSpecs}
          />
        </section>

        {/* Full Specs CTA */}
        <section className="space-y-4 rounded-2xl border border-red-100 bg-gradient-to-r from-[#FFF5F5] to-white p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-gray-900 sm:text-3xl">
            🔧 Need Full Specifications, a Custom Capacity or Mould Design?
          </h2>
          <p className="text-gray-700">
            Talk directly with our engineering team for a technical quote. We
            share complete specs (screw size, power, mould size and more) on
            request, and configure machines for your container size, shape and
            volume.
          </p>
          <Link href="/contact-us" className={ctaClass}>
            👉 Get Quotation
          </Link>
        </section>

        {/* Why This Machine */}
        <section className="space-y-5">
          <h2 className={h2Class}>Why Choose This Machine?</h2>
          <PointList items={machineHighlights} plain />
          <Link href="/contact-us" className={ctaClass}>
            👉 Get Details of the Warranty and a Quote
          </Link>
        </section>

        {/* At a Glance */}
        <section className="space-y-5">
          <h2 className={h2Class}>At a Glance</h2>
          <SpecTable rows={atAGlance} />
          <p className="text-gray-700">
            Need Auto De-Flashing, a larger capacity or more heads? We build
            those too.{" "}
            <Link href="/contact-us" className={linkClass}>
              Tell us your requirement →
            </Link>
          </p>
        </section>

        {/* Materials */}
        <section className="space-y-5">
          <h2 className={h2Class}>"Plastic" Doesn't Mean One Material</h2>
          <p className="text-gray-700">
            A common misunderstanding is that a plastic blow moulding machine
            handles only one type of plastic. In practice, our machines are
            built to process:
          </p>
          <PointList items={materials} />
          <p className="text-gray-700">
            This flexibility matters if your production plans shift or expand to
            a new plastic type later.
          </p>
        </section>

        {/* Location Comparison */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Factory in Delhi vs. a Manufacturer in a Distant State: What
            Changes?
          </h2>
          <SpecTable
            headings={["Factor", "Delhi (a few hours away)", "Distant State"]}
            rows={locationComparison}
          />
          <Link href="/contact-us" className={ctaClass}>
            👉 Plan a Factory Visit or Get a Quote
          </Link>
        </section>

        {/* SIDCUL */}
        <section className="space-y-5">
          <h2 className={h2Class}>Why Haridwar's SIDCUL Is a Natural Fit</h2>
          <p className="text-gray-700">
            SIDCUL Haridwar is home to a large concentration of pharmaceutical,
            packaging and chemical manufacturing units. Businesses here often
            need containers for chemical-resistant packaging, pharma-adjacent
            products or industrial liquids, all applications where HDPE and PP
            blow moulded containers are commonly used.
          </p>
          <p className="text-gray-700">
            As a{" "}
            <strong className="text-gray-900">
              plastic blow moulding machine manufacturer in Haridwar
            </strong>
            , we configure machines to match these exact production needs
            instead of offering a single fixed model.
          </p>
        </section>

        {/* Industries */}
        <section className="space-y-5">
          <h2 className={h2Class}>Industries We Serve in Uttarakhand</h2>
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

        {/* About */}
        <section className="space-y-5">
          <h2 className={h2Class}>About Faith Engineering Works</h2>
          <p className="text-gray-700">
            We have been manufacturing blow moulding machines in-house from
            Bawana Industrial Area, Delhi, since 2000, over 25 years of hands-on
            engineering experience. Machines are designed, built and tested by
            our own team, not outsourced or resold. We work directly with
            clients to configure machines around their specific container size
            and material.
          </p>
          <PointList items={aboutPoints} />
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
            Ready to Set Up Your 1-Litre Container Line in Uttarakhand?
          </h2>
          <p className="text-white/90">
            Contact us with your container size and material requirements, and
            we will recommend a machine that fits. We are close enough to
            Haridwar, Rudrapur and Dehradun to back that up with real support.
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
