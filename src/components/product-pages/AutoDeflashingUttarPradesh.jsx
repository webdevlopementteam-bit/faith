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
    "no manual trimming and no dedicated trimming labour.",
  ],
  [
    "✅ Triple Head output:",
    "three containers per cycle for higher production.",
  ],
  [
    "✅ Consistent finish:",
    "every container comes out the same, cycle after cycle.",
  ],
  ["✅ Compact build:", "about 2000 kg with a separate control panel."],
  [
    "✅ Customisable moulds:",
    "set up around your exact container and the points where flash forms.",
  ],
  [
    "✅ In-house built and tested:",
    "designed and quality-checked by our own team.",
  ],
];

const flashProblems = [
  [
    "❌ Weak or uneven seams:",
    "a real concern for containers holding liquids or chemicals.",
  ],
  ["❌ Rough or sharp edges:", "these affect handling and appearance."],
  ["❌ An unfinished look:", "not acceptable for retail packaging."],
  ["❌ Extra labour cost:", "someone has to trim every single piece by hand."],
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
    "The trimmed plastic is collected and can often be reused as raw material.",
  ],
];

const comparison = [
  [
    "Who removes the flash",
    "A worker, by hand",
    "The machine, during the cycle",
  ],
  ["Consistency", "Varies with operator skill", "Same finish every cycle"],
  [
    "Labour needed",
    "Dedicated workers for trimming",
    "No dedicated trimming labour",
  ],
  ["Speed", "Slows down output", "Keeps production speed steady"],
  ["Waste plastic", "Often discarded", "Can be collected and reused"],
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

const fullRange = [
  ["Key Feature", "Auto De-Flashing system built into the cycle"],
  ["Capacity Range", "100ml to 10 litres"],
  ["Head Types", "Single Head, Double Head, Triple Head"],
  ["Stage Types", "Single Stage, Double Stage, Accumulator Head"],
  ["Materials Processed", "HDPE, PP and other common plastics"],
  ["Manufacturing Location", "Bawana Industrial Area, Delhi (in-house)"],
  ["Areas Served", "Uttar Pradesh, including Noida and Meerut"],
];

const industries = [
  [
    "Chemical and detergent packaging:",
    "a clean, consistent seam reduces leak risk.",
  ],
  [
    "Edible oil and lubricant bottling:",
    "at high volumes, automatic trimming saves real labour cost.",
  ],
  [
    "Water and beverage containers:",
    "where appearance and consistency both matter.",
  ],
  [
    "Cosmetic and pharmaceutical packaging:",
    "where a clean, uniform finish is expected.",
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
  ["Trimming built into the machine:", "not added as an afterthought."],
  [
    "Verified track record:",
    "our IndiaMART GST TrustSEAL profile has been active for over 15 years, with a 4.6-star rating from real client reviews.",
  ],
  [
    "Quick reach to UP:",
    "a same-day or next-day road journey from Delhi to Noida and Meerut.",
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
    "We deliver to your unit in UP and set up the machine with operator guidance.",
  ],
];

const faqs = [
  [
    "Q1. Is Faith Engineering Works an auto deflashing blow moulding machine manufacturer in Uttar Pradesh?",
    "Yes. We manufacture machines with automatic trimming systems in-house in Delhi and support businesses across UP, including Noida and Meerut.",
  ],
  [
    "Q2. What container sizes can the FEW1000H produce?",
    "The FEW1000H has a blowing capacity of 100ml to 500ml, with a maximum container diameter of 130 mm. For larger containers, up to 10 litres, we have other models. Share your requirement and we will suggest the right one.",
  ],
  [
    "Q3. What is flash in blow moulding, and why must it be removed?",
    "Flash is the excess plastic that escapes from a mould's seams during moulding. It must be removed because it can leave rough edges, weak seams and an unfinished look on the final container.",
  ],
  [
    "Q4. How is auto deflashing better than manual trimming?",
    "Auto deflashing gives every container the same finish, reduces labour cost and keeps production speed steady. Manual trimming varies with operator skill and slows down output.",
  ],
  [
    "Q5. How much does an auto deflashing machine cost?",
    "Cost depends on capacity, head configuration and other features. Share your container size and expected output for an accurate quote.",
  ],
  [
    "Q6. Do you serve Noida and Meerut specifically?",
    "Yes. We provide manufacturing, delivery and after-sales support directly to businesses in Noida, Meerut and across UP. Being a short road journey away means faster installation and quicker spare parts.",
  ],
  [
    "Q7. What happens to the plastic that gets trimmed off?",
    "It is collected during the cycle and can often be reused as raw material, reducing overall material waste.",
  ],
  [
    "Q8. Can you customise the machine for my container design, and how do I choose a reliable manufacturer?",
    "Yes. Machines and moulds are set up based on your container's size, shape and the exact points where flash forms. When choosing any manufacturer, check whether they build in-house or resell, ask exactly where and how trimming happens on their machine, and verify their track record independently, for example on IndiaMART.",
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
const h3Class = "text-xl font-bold text-gray-900 sm:text-2xl";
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

function SpecTable({ headings, rows }) {
  return (
    <div className="overflow-x-auto rounded-md border border-gray-200 bg-white shadow-sm">
      <table className="w-full min-w-[320px] border-collapse text-left">
        <thead className="bg-gradient-to-r from-[#850019] to-[#B00020] text-white">
          <tr>
            {headings.map((heading, index) => (
              <th key={heading || index} className="px-4 py-3 font-semibold">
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

export default function AutoDeflashingUttarPradesh({ product }) {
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
              Auto Deflashing Blow Moulding Machine Manufacturer in Uttar
              Pradesh: Model FEW1000H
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
                Still paying workers to trim every bottle by hand? The FEW1000H
                trims flash automatically as part of the moulding cycle, so
                every container comes out clean without a manual finishing step.
              </p>
              <p className="text-gray-700">
                Faith Engineering Works is an{" "}
                <Link href="/contact-us" className={linkClass}>
                  auto deflashing blow moulding machine manufacturer in Uttar
                  Pradesh
                </Link>
                , supplying and supporting businesses in Noida, Meerut,
                Ghaziabad and across the state. We are a manufacturer and
                exporter, building every machine in-house at our Delhi facility
                since 2000, a short road journey from western UP.
              </p>
              <p className="text-gray-700">
                The FEW1000H is a Triple Head machine for consistent,
                high-volume production of small containers.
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
          <h2 className={h2Class}>What Is Flash and Why Must It Be Removed?</h2>
          <p className="text-gray-700">
            When a blow moulding machine shapes a container, a little extra
            plastic escapes at the mould's seams, usually along the base,
            handles or edges. This is called flash. Left untrimmed, it causes:
          </p>
          <PointList items={flashProblems} plain />
        </section>

        {/* Process */}
        <section className="space-y-5">
          <h2 className={h2Class}>How Auto Deflashing Works</h2>
          <PointList items={processSteps} ordered />
        </section>

        {/* Comparison */}
        <section className="space-y-5">
          <h2 className={h2Class}>Manual Trimming vs. Auto Deflashing</h2>
          <SpecTable
            headings={["", "Manual Trimming", "Auto Deflashing"]}
            rows={comparison}
          />
          <Link href="/contact-us" className={ctaClass}>
            👉 Get a Cost Comparison for Your Container
          </Link>
        </section>

        {/* Proximity */}
        <section className="space-y-5">
          <h2 className={h2Class}>Why Being Close to Noida & Meerut Matters</h2>
          <p className="text-gray-700">
            A machine is a years-long relationship, not a one-time purchase.
            Being a short road journey from Noida and Meerut means:
          </p>
          <PointList items={proximityBenefits} plain />
          <p className="text-gray-700">
            For an auto trimming mechanism that runs every cycle, quick support
            matters. A small issue should be fixed in an afternoon, not turn
            into a week of lost production.
          </p>
          <Link href="/contact-us" className={ctaClass}>
            👉 Plan a Factory Visit or Get a Quote
          </Link>
        </section>

        {/* Full Range */}
        <section className="space-y-5">
          <h2 className={h2Class}>Our Full Range</h2>
          <SpecTable headings={["Specification", "Details"]} rows={fullRange} />
          <p className="text-gray-700">
            Not sure the FEW1000H fits? For larger containers or different
            output, we have{" "}
            <Link href="/products" className={linkClass}>
              other configurations
            </Link>
            . Tell us your requirement and we will suggest the right model.
          </p>
        </section>

        {/* Industries */}
        <section className="space-y-5">
          <h2 className={h2Class}>Industries We Serve in Uttar Pradesh</h2>
          <PointList items={industries} />
          <p className="text-gray-700">
            As an{" "}
            <strong className="text-gray-900">
              auto deflashing blow moulding machine manufacturer in Noida and
              Meerut
            </strong>
            , we build machines with these industries in mind.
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
            Ready to Stop Trimming by Hand?
          </h2>
          <p className="text-white/90">
            Share your container size and production needs, and we will
            recommend a machine that actually fits. We are close enough to Noida
            and Meerut to back that up with real support.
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
