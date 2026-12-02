import Link from "next/link";
import { ProductGallery } from "@/components/ProductGallery";

const PHONE_HREF = "tel:+919871580960";
const WHATSAPP_HREF = "https://wa.me/919871580960";

const machineSpecs = [
  ["Machine Type", "Extrusion Blow"],
  ["Automation Grade", "Automatic"],
  ["Blowing Capacity", "2 Ltrs"],
  ["Material Type", "HDPE"],
  ["Max. Plasticizing Capacity", "30 Kg/Hr"],
  ["Machine Structure", "Vertical"],
  ["Number of Stations", "Single Station"],
  ["Number of Cavities", "Double Cavity"],
];

const machineHighlights = [
  ["✅ Double Head output:", "two containers per cycle for higher production."],
  [
    "✅ Single Stage process:",
    "quick heating and forming for consistent quality.",
  ],
  ["✅ Uniform wall thickness:", "consistent containers, batch after batch."],
  [
    "✅ Energy-efficient and low waste:",
    "less material wasted, more efficiency.",
  ],
  ["✅ Robust construction:", "built for durable, long-term industrial use."],
  ["✅ Customisable moulds:", "set up around your exact container design."],
];

const automationLevels = [
  [
    "Manual machines:",
    "a worker handles most steps, including cutting excess plastic by hand.",
  ],
  [
    "Semi-automatic machines:",
    "some steps, like blowing, are automated, but others, like trimming, still need manual work.",
  ],
  [
    "Fully automatic machines:",
    "the whole cycle (melting, forming, blowing, cooling and trimming) runs with minimal operator involvement.",
  ],
];

const processSteps = [
  ["Melting:", "HDPE, PP or another plastic is melted inside the machine."],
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
    "Cooling and trimming:",
    "The plastic cools, the mould opens, the container is ejected and excess plastic is trimmed automatically, with no worker stepping in.",
  ],
];

const manufacturerCan = [
  "Explain exactly which parts of the process are automated.",
  "Adjust the machine for your specific container.",
  "Support it properly after you buy it.",
];

const fullRange = [
  ["Automation Level", "Fully automatic, including Auto De-Flashing"],
  ["Capacity Range", "100ml to 10 litres"],
  ["Head Types", "Single Head, Double Head, Triple Head"],
  ["Stage Types", "Single Stage, Double Stage, Accumulator Head"],
  ["Materials Processed", "HDPE, PP and other common plastics"],
  ["Manufacturing Location", "Bawana Industrial Area, Delhi (in-house)"],
  ["Areas Served", "Uttarakhand, including Haridwar, Rudrapur and Dehradun"],
];

const keyBenefits = [
  [
    "✅ Fully automatic cycle:",
    "melting, forming, blowing, cooling and trimming without manual intervention.",
  ],
  [
    "✅ Lower staffing needs:",
    "fewer workers per shift, which adds up over time.",
  ],
  [
    "✅ Consistent output:",
    "a machine does not get tired the way a person does by the end of a long shift.",
  ],
  [
    "✅ Multiple size options:",
    "from small 100ml bottles to large 10-litre industrial containers.",
  ],
  [
    "✅ Faster support:",
    "Uttarakhand is a short road journey from our Delhi facility, so installation and repairs do not take weeks to arrange.",
  ],
];

const industries = [
  [
    "Pharmaceutical packaging:",
    "a major need in Haridwar's SIDCUL industrial area, where consistent containers matter most.",
  ],
  [
    "Chemical and detergent packaging:",
    "a reliable, automated finish reduces the risk of leaks.",
  ],
  [
    "Edible oil and lubricant bottling:",
    "high-volume production where automation pays off quickly.",
  ],
  ["Water and beverage containers:", "for daily, high-speed production runs."],
  ["Cosmetic packaging:", "where consistent quality is important."],
];

const whyChoose = [
  [
    "25+ years of experience:",
    "manufacturing blow moulding machines since 2000, with hands-on expertise in full automation.",
  ],
  [
    "In-house manufacturing:",
    "every machine is designed, built and tested at our own Delhi facility, not resold from someone else.",
  ],
  [
    "Genuinely fully automatic:",
    "Auto De-Flashing is built into the cycle, not added as an afterthought.",
  ],
  [
    "Verified track record:",
    "our IndiaMART GST TrustSEAL profile has been active for over 15 years, with a 4.6-star rating from real client reviews.",
  ],
  [
    "Quick reach to Uttarakhand:",
    "a same-day or next-day road journey from Delhi means faster installation and repair response than a manufacturer based much further away.",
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
    "Q1. Is Faith Engineering Works an automatic blow moulding machine manufacturer in Uttarakhand?",
    "Yes. We manufacture fully automatic machines in-house in Delhi and support businesses across Uttarakhand, including Haridwar, Rudrapur and Dehradun.",
  ],
  [
    "Q2. What is the difference between semi-automatic and fully automatic machines?",
    "A semi-automatic machine still needs a worker for steps like trimming flash or loading material. A fully automatic machine completes the whole cycle (melting, forming, blowing, cooling and trimming) without manual intervention.",
  ],
  [
    "Q3. How much does an automatic blow moulding machine cost?",
    "Cost depends on capacity, head configuration and automation features like Auto De-Flashing. Share your container size and expected output for an accurate quote.",
  ],
  [
    "Q4. How many containers per hour can this machine produce?",
    "Output depends on container size and head configuration. Multi-head machines making smaller containers generally give higher output than single-cavity machines making larger ones. Share your container size and we will give you an estimate.",
  ],
  [
    "Q5. Do you serve Haridwar and the SIDCUL industrial area?",
    "Yes. We provide manufacturing, delivery and after-sales support directly to businesses in the SIDCUL industrial area and beyond.",
  ],
  [
    "Q6. How do I choose a reliable automatic blow moulding machine manufacturer?",
    "Check whether they manufacture in-house or resell, ask what after-sales support looks like, and verify their track record independently, for example on IndiaMART, instead of relying only on their own website.",
  ],
  [
    "Q7. Should I buy a new machine or a second-hand one?",
    "A second-hand machine may look cheaper upfront, but you cannot easily verify its automation history or how much life its parts have left. A new, in-house-manufactured machine comes with direct manufacturer support.",
  ],
  [
    "Q8. Can you customise the machine for my container?",
    "Yes. Head configuration, stage type and mould setup are adjusted around your container's size and material. Share your sample or drawing and we will suggest the best setup.",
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

export default function AutomaticUttarakhand({ product }) {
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
            Automatic Blow Moulding Machine Manufacturer in Uttarakhand: 2 Litre
            Double Head Single Stage
          </h1>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-gray-700">
                Want to raise output without adding more workers? The 2 Litre
                Double Head Single Stage Blow Moulding Machine makes two
                containers per cycle, with quick heating and forming for
                consistent quality and uniform wall thickness.
              </p>
              <p className="text-gray-700">
                Faith Engineering Works is an{" "}
                <Link href="/contact-us" className={linkClass}>
                  automatic blow moulding machine manufacturer in Uttarakhand
                </Link>
                , supplying and supporting businesses in Haridwar, Rudrapur and
                Dehradun. We build this model with dual heads for simultaneous
                moulding, which raises output and cuts cycle time. It is
                user-friendly, energy-efficient and built to waste less
                material, with robust construction for durable, high-volume
                production of 2-litre containers.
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
            Technical Specifications (2 Litre Double Head Single Stage)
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
        </section>

        {/* What Automatic Means */}
        <section className="space-y-5">
          <h2 className={h2Class}>What Does "Automatic" Actually Mean?</h2>
          <p className="text-gray-700">
            Not every machine sold as "automatic" works the same way:
          </p>
          <PointList items={automationLevels} />
          <p className="text-gray-700">
            A simple check: watch the machine run a full cycle. If a worker has
            to step in at any point, it is not fully automatic, whatever the
            label says.
          </p>
        </section>

        {/* Process */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            How an Automatic Blow Moulding Machine Works
          </h2>
          <PointList items={processSteps} ordered />
          <p className="text-gray-700">
            Each cycle takes only a few seconds, so one machine can produce
            hundreds of containers every hour with far less manual labour than a
            semi-automatic line.
          </p>
        </section>

        {/* Real Manufacturer */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Why Choose a Real Manufacturer, Not a Seller?
          </h2>
          <p className="text-gray-700">
            A genuine automatic blow moulding machine manufacturer designs,
            builds and tests the machine. A seller may simply market a
            semi-automatic machine as "automatic," or resell equipment built by
            someone else without fully understanding how the automation works.
          </p>
          <p className="text-gray-700">A real manufacturer can:</p>
          <ul className="list-disc space-y-2 pl-6 text-gray-700">
            {manufacturerCan.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p className="font-semibold text-gray-900">
            ✅ Faith Engineering Works is a real manufacturer. You are welcome
            to visit our factory in Delhi.
          </p>
        </section>

        {/* Full Range */}
        <section className="space-y-5">
          <h2 className={h2Class}>Our Full Range</h2>
          <SpecTable headings={["Specification", "Details"]} rows={fullRange} />
          <p className="text-gray-700">
            Not sure this model fits? For different capacities or output, we
            have{" "}
            <Link href="/products" className={linkClass}>
              other configurations
            </Link>
            . Tell us your requirement and we will suggest the right one.
          </p>
        </section>

        {/* Key Benefits */}
        <section className="space-y-5">
          <h2 className={h2Class}>Key Benefits for Uttarakhand Businesses</h2>
          <PointList items={keyBenefits} plain />
          <Link href="/contact-us" className={ctaClass}>
            👉 Get a Cost Comparison for Your Container
          </Link>
        </section>

        {/* Industries */}
        <section className="space-y-5">
          <h2 className={h2Class}>Industries We Serve in Uttarakhand</h2>
          <PointList items={industries} />
          <p className="text-gray-700">
            As an{" "}
            <strong className="text-gray-900">
              automatic blow moulding machine manufacturer in Haridwar
            </strong>{" "}
            and across Uttarakhand, we build machines with these industries in
            mind.
          </p>
          <Link href="/contact-us" className={ctaClass}>
            👉 Plan a Factory Visit or Get a Quote
          </Link>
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
            Ready to Scale Up Production in Uttarakhand Without Adding Labour?
          </h2>
          <p className="text-white/90">
            Share your container size and production needs, and we will
            recommend a machine that actually fits. We are close enough to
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
