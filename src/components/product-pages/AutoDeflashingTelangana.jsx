import Link from "next/link";
import { ProductGallery } from "@/components/ProductGallery";

const PHONE_HREF = "tel:+919871580960";
const WHATSAPP_HREF = "https://wa.me/919871580960";

const machineSpecs = [
  ["Screw Diameter", "50 mm"],
  ["Maximum Opening", "200 mm"],
  ["Minimum Opening", "150 mm"],
  ["Ratio", "21 L/D"],
  ["Blowing Capacity", "100ml to 500ml"],
  ["Mould Thickness", "200 mm"],
  ["Mould Length", "340 mm"],
  ["Mould Width", "225 mm"],
  ["Dry Cycles / Min", "15 Nos"],
  ["Max. Container Diameter", "130 mm"],
  ["Air Requirement", "12 CFM"],
];

const electricalData = [
  ["Extruder Motor", "7.4 kW / 7.5 HP"],
  ["Hydraulic Motor", "3.7 kW / 5 HP"],
  ["Oil Tank Capacity", "180 Ltr."],
  ["Heating Zones", "5 Nos."],
  ["Heating Load", "12 to 14 kW"],
  ["Blower Load", "0.25 kW / 0.18 HP"],
  ["Number of Blowers", "2 Nos"],
  ["Total Power Consumption", "23–25 kW"],
];

const dimensions = [
  ["Machine Weight", "2000 kg (approx.)"],
  ["Machine Dimension (L x W x D)", '83" x 48" x 80"'],
  ["Panel Weight", "120 kg (approx.)"],
  ["Panel Dimension (L x W x D)", '55" x 28" x 17"'],
];

const machineHighlights = [
  [
    "✅ Auto De-Flashing built into the cycle:",
    "no manual trimming, no dedicated trimming labour.",
  ],
  [
    "✅ Triple Head output:",
    "three containers per cycle for higher production.",
  ],
  [
    "✅ Compact and robust build:",
    "about 2000 kg with a separate control panel.",
  ],
  [
    "✅ Customisable moulds:",
    "set up around your exact container and the points where flash forms.",
  ],
  [
    "✅ In-house built and tested:",
    "designed and quality-checked by our own team.",
  ],
];

const processSteps = [
  [
    "Forming:",
    "The container forms inside the mould, and excess plastic pushes out along the seam lines.",
  ],
  ["Opening:", "The mould opens with the flash still attached."],
  [
    "Trimming:",
    "A cutting mechanism trims the flash automatically, timed to the machine's cycle.",
  ],
  [
    "Ejection:",
    "The clean container moves on while the next piece starts forming.",
  ],
  [
    "Collection:",
    "The trimmed plastic is collected, often for reuse as raw material.",
  ],
];

const comparison = [
  [
    "Who removes the flash",
    "A worker, by hand, after each cycle",
    "The machine, automatically, during the cycle",
  ],
  [
    "Consistency",
    "Varies by operator and time of day",
    "Same result every cycle",
  ],
  [
    "Labour needed",
    "Dedicated workers per shift for trimming",
    "No dedicated trimming labour",
  ],
  [
    "Speed",
    "Limited by how fast a person can trim",
    "Matches the machine's full production speed",
  ],
  [
    "Waste plastic",
    "Often discarded, uncollected",
    "Can be collected and reused",
  ],
];

const industries = [
  [
    "Chemical and detergent packaging:",
    "an inconsistent seam is a leak risk, not just a cosmetic flaw.",
  ],
  [
    "Edible oil and lubricant bottling:",
    "at high volumes, manual trimming labour costs add up fast.",
  ],
  [
    "Pharmaceutical packaging in Hyderabad:",
    "consistency is not optional, it is expected.",
  ],
  ["Cosmetics and personal care bottles:", "clean edges and a smooth finish."],
];

const supportPoints = [
  [
    "Safe delivery:",
    "Machines ship through the same freight networks we use for exports.",
  ],
  [
    "Planned installation:",
    "Our team travels to your facility, with the schedule fixed in advance.",
  ],
  [
    "Remote help first:",
    "Troubleshooting starts with a call or video. A site visit is arranged only if needed.",
  ],
  [
    "Spare parts on time:",
    "Parts ship directly from the facility that built your machine.",
  ],
];

const whyChoose = [
  [
    "25+ years of experience:",
    "manufacturing blow moulding machines since 2000, with hands-on expertise in automatic trimming systems.",
  ],
  [
    "In-house manufacturing:",
    "every machine is designed, built and tested at our own Delhi facility, not resold from someone else.",
  ],
  [
    "Verified track record:",
    "our IndiaMART GST TrustSEAL profile has been active for over 15 years, with a 4.6-star rating from real client reviews.",
  ],
  [
    "Wide range:",
    "100ml to 10 litres across Single, Double and Triple Head configurations.",
  ],
  [
    "Machines that complete the full cycle on their own:",
    "not machines that only look automatic on a brochure.",
  ],
];

const orderSteps = [
  [
    "Share your requirement:",
    "Tell us your container size, material and daily output.",
  ],
  [
    "Get a recommendation and quote:",
    "We confirm whether the FEW1000H fits, or suggest another model.",
  ],
  [
    "Manufacturing and testing:",
    "Your machine is built and quality-checked at our Delhi facility.",
  ],
  [
    "Delivery and installation:",
    "We deliver to your unit in Telangana and set up the machine at your site.",
  ],
];

const faqs = [
  [
    "Q1. Is Faith Engineering Works an auto deflashing blow moulding machine manufacturer in Telangana?",
    "Yes. We manufacture machines with automatic trimming systems in-house in Delhi and support businesses across Telangana, including Hyderabad.",
  ],
  [
    "Q2. What container sizes can the FEW1000H produce?",
    "The FEW1000H has a blowing capacity of 100ml to 500ml, with a maximum container diameter of 130 mm. For larger containers, up to 10 litres, we have other models. Share your requirement and we will suggest the right one.",
  ],
  [
    "Q3. What is flash, and why does removing it automatically matter?",
    "Flash is the excess plastic left at a mould's seams. At higher volumes, the labour cost and inconsistency of manual trimming add up fast, which is where automatic trimming helps most.",
  ],
  [
    "Q4. How does the price of an auto deflashing machine compare to a manual-trim machine?",
    "Auto deflashing machines typically cost more upfront, but they save trimming labour and give consistent output. Share your container size and volume for an accurate quote and comparison.",
  ],
  [
    "Q5. What happens to the plastic that gets trimmed off?",
    "It is collected during the cycle and can often be reused as raw material, reducing overall material waste.",
  ],
  [
    "Q6. How do delivery and support work between Delhi and Telangana?",
    "Machines ship through the same freight networks used for our exports. Installation is scheduled in advance, and most issues are diagnosed remotely first, with a site visit when needed.",
  ],
  [
    "Q7. Can you customise the machine for my container design?",
    "Yes. Machines and moulds are set up based on your container's size, shape and the exact points where flash forms. Share your sample or drawing for a technical quote.",
  ],
  [
    "Q8. How can I verify your track record?",
    "Our GST TrustSEAL profile on IndiaMART has been active for over 15 years, with a 4.6-star rating from real client reviews.",
  ],
];

const h2Class =
  "text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-gray-900 leading-snug";
const h3Class = "text-xl font-bold text-gray-900 sm:text-2xl";
const ctaClass =
  "inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#850019] to-[#D20B19] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:shadow-md sm:text-base";
const linkClass = "font-bold text-[#d90429] hover:underline";
const headCellClass = "px-4 py-3 font-semibold";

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

function SpecTable({ headings, rows }) {
  return (
    <div className="overflow-x-auto rounded-md border border-gray-200 bg-white shadow-sm">
      <table className="w-full min-w-[320px] border-collapse text-left">
        <thead className="bg-gradient-to-r from-[#850019] to-[#B00020] text-white">
          <tr>
            {headings.map((heading, index) => (
              <th key={heading || index} className={headCellClass}>
                {heading}
              </th>
            ))}
          </tr>
        </thead>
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

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question.replace(/^Q\d+\.\s*/i, ""),
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export default function AutoDeflashingTelangana({ product }) {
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
          <div className="space-y-3">
            <h1 className="w-full font-serif text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-[42px]">
              Auto Deflashing Blow Moulding Machine Manufacturer in Telangana:
              Model FEW1000H
            </h1>
            <p className="text-lg font-bold text-[#850019] sm:text-xl">
              1 Litre Triple Head Single Stage With Auto De-Flashing (Model:
              FEW1000H)
            </p>
          </div>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <h2 className="font-serif text-2xl font-bold text-gray-900">
                Product Introduction
              </h2>
              <p className="text-gray-700">
                Tired of paying workers to trim every single bottle by hand? The
                FEW1000H trims flash automatically as part of the moulding
                cycle, so no one has to stand there with a blade.
              </p>
              <p className="text-gray-700">
                Faith Engineering Works is an{" "}
                <Link href="/contact-us" className={linkClass}>
                  auto deflashing blow moulding machine manufacturer in
                  Telangana
                </Link>
                , supplying and supporting businesses in Hyderabad and across
                the state. We are a manufacturer and exporter, building every
                machine in-house at our Delhi facility since 2000. The FEW1000H
                is a{" "}
                <Link href="/products" className={linkClass}>
                  Triple Head machine
                </Link>{" "}
                built for consistent, high-volume production of small
                containers.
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
          <h2 className={h2Class}>Technical Specifications (Model FEW1000H)</h2>
          <h3 className={h3Class}>Machine Specification</h3>
          <SpecTable
            headings={["Specification", "Details"]}
            rows={machineSpecs}
          />
          <h3 className={h3Class}>Electrical Data</h3>
          <SpecTable
            headings={["Specification", "Details"]}
            rows={electricalData}
          />
          <h3 className={h3Class}>Dimension & Weight</h3>
          <SpecTable
            headings={["Specification", "Details"]}
            rows={dimensions}
          />
        </section>

        {/* Custom Capacity */}
        <section className="space-y-4 rounded-2xl border border-red-100 bg-gradient-to-r from-[#FFF5F5] to-white p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-gray-900 sm:text-3xl">
            🔧 Need a Custom Capacity or Mould Design?
          </h2>
          <p className="text-gray-700">
            Talk directly with our engineering team for a technical quote. We
            configure machines for your container size, shape and production
            volume.
          </p>
          <Link href="/contact-us" className={ctaClass}>
            👉 Get Quotation
          </Link>
        </section>

        {/* Why FEW1000H */}
        <section className="space-y-5">
          <h2 className={h2Class}>Why Choose the FEW1000H?</h2>
          <PointList items={machineHighlights} plain />
        </section>

        {/* What Is Flash */}
        <section className="space-y-5">
          <h2 className={h2Class}>What Is Flash and Why Does It Matter?</h2>
          <p className="text-gray-700">
            Flash is the extra plastic that escapes at a mould's seams, usually
            along the base, handles or edges.
          </p>
          <p className="text-gray-700">
            On a manual setup, a worker cuts it off by hand after every piece.
            On our machines, a cutting mechanism trims it automatically as part
            of the cycle. Left untrimmed or poorly trimmed, flash causes weak
            seams, rough edges and, for containers holding liquids or chemicals,
            a real risk of leaks.
          </p>
        </section>

        {/* Process */}
        <section className="space-y-5">
          <h2 className={h2Class}>How Our Auto Deflashing Process Works</h2>
          <PointList items={processSteps} ordered />
        </section>

        {/* Comparison */}
        <section className="space-y-5">
          <h2 className={h2Class}>Manual Trimming vs. Auto Deflashing</h2>
          <SpecTable
            headings={["", "Manual Trimming", "Auto Deflashing"]}
            rows={comparison}
          />
          <p className="text-gray-700">
            Over a single shift, this gap adds up. Over a year, saved labour and
            consistent output can make a real difference to your costs.
          </p>
          <Link href="/contact-us" className={ctaClass}>
            👉 Get a Cost Comparison for Your Container
          </Link>
        </section>

        {/* Industries */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Where This Matters Most: Industries in Telangana
          </h2>
          <PointList items={industries} />
          <p className="text-gray-700">
            As an{" "}
            <strong className="text-gray-900">
              auto deflashing blow moulding machine manufacturer in Hyderabad
            </strong>
            , we build machines with exactly these industries in mind.
          </p>
        </section>

        {/* Support */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Factory in Delhi, Unit in Telangana: How Support Works
          </h2>
          <p className="text-gray-700">
            Telangana is far from Delhi, and we will not pretend otherwise. Here
            is how it works:
          </p>
          <PointList items={supportPoints} />
          <p className="text-gray-700">
            Distance changes the timeline. It does not change how seriously we
            take fixing a problem.
          </p>
        </section>

        {/* Why Choose */}
        <section className="space-y-5">
          <h2 className={h2Class}>Why Choose Faith Engineering Works</h2>
          <PointList items={whyChoose} />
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
            Is Manual Trimming Slowing Down Your Line?
          </h2>
          <p className="text-white/90">
            If the comparison above matches a problem you are already facing,
            such as trimming that slows your line or eats into labour costs, we
            would rather talk through your container size and volume than send
            you a brochure.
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
