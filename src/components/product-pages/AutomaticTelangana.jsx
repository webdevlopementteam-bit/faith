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
  ["✅ User-friendly operation:", "easier to run, even for newer operators."],
];

const buyingFacts = [
  ["Manufacturer", "Faith Engineering Works"],
  [
    "Manufacturing Location",
    "Bawana Industrial Area, Delhi (in-house, since 2000)",
  ],
  ["Automation Level", "Fully automatic, including Auto De-Flashing"],
  ["Capacity Range", "100ml to 10 litres"],
  ["Configurations", "Single Head, Double Head, Triple Head"],
  ["Stage Options", "Single Stage, Double Stage, Accumulator Head"],
  ["Materials Processed", "HDPE, PP and other common plastics"],
  ["Areas Served", "Telangana, including Hyderabad"],
  ["Track Record", "15+ years verified on IndiaMART, 4.6-star rating"],
];

const processSteps = [
  ["Melting:", "The plastic is melted inside the machine."],
  [
    "Parison formation:",
    "The melted plastic is pushed out as a hollow tube called a parison.",
  ],
  [
    "Moulding:",
    "The tube is placed inside a mould shaped like your final container.",
  ],
  ["Blowing:", "Air is blown in, shaping the plastic against the mould walls."],
  [
    "Cooling and trimming:",
    "The plastic cools, the mould opens, the container is ejected and excess plastic is trimmed automatically.",
  ],
];

const automationChanges = [
  [
    "Staffing:",
    "One less person per shift sounds small, until you multiply it across every shift, every day, for years.",
  ],
  [
    "Consistency:",
    "People get tired. A worker trimming at 6 pm does not cut as evenly as at 9 am. A machine performs the same at hour one and hour ten.",
  ],
  [
    "Hiring pressure:",
    "A fully automatic line does not depend on whether the operator has five years of experience or five days. That matters when you are scaling faster than you can train staff.",
  ],
];

const supportPoints = [
  [
    "Safe delivery:",
    "Machines travel through the same freight networks we use for export shipments.",
  ],
  [
    "Planned installation:",
    "Our team travels to your facility, with the schedule fixed in advance.",
  ],
  [
    "Remote help first:",
    "We diagnose issues over a call or video first, and send someone on-site only if it is genuinely needed.",
  ],
  [
    "Spare parts on time:",
    "Parts come straight from us, because we know exactly what your machine needs.",
  ],
];

const whyChoose = [
  [
    "25+ years in this trade:",
    "manufacturing blow moulding machines since 2000.",
  ],
  [
    "Built in-house, not resold:",
    "we can explain exactly how and why the machine works the way it does, not just what it costs.",
  ],
  [
    "Honest advice:",
    "if your product does not suit a particular configuration, we would rather tell you upfront than sell you the wrong machine.",
  ],
  [
    "Support after delivery:",
    "the team that built your machine is the one you call for spare parts and troubleshooting.",
  ],
  [
    "A claim you can check:",
    "our IndiaMART GST TrustSEAL profile has been active for over 15 years, with a 4.6-star rating from real client reviews. Check it yourself before taking any manufacturer's word, including ours.",
  ],
];

const industries = [
  "Edible oil bottles",
  "Lubricant containers",
  "Chemical and detergent packaging",
  "Water containers",
];

const orderSteps = [
  [
    "Share your requirement:",
    "Tell us your container size, material and daily output.",
  ],
  [
    "Get a recommendation and quote:",
    "We tell you honestly whether this model fits, or suggest another.",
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
    "Q1. Is Faith Engineering Works an automatic blow moulding machine manufacturer in Telangana and Hyderabad?",
    "Yes. We manufacture fully automatic machines in-house in Delhi and supply and support businesses across Telangana, including Hyderabad, with manufacturing, delivery and after-sales support.",
  ],
  [
    "Q2. What is the difference between semi-automatic and fully automatic machines?",
    "A semi-automatic machine still needs a worker for steps like trimming flash or loading material. A fully automatic machine completes the whole cycle (melting, forming, blowing, cooling and trimming) without manual intervention.",
  ],
  [
    "Q3. How much does an automatic blow moulding machine cost?",
    "Price depends mainly on capacity, head configuration and automation features like Auto De-Flashing. Share your container size and volume for an accurate quote instead of a generic number.",
  ],
  [
    "Q4. How many containers per hour can this machine produce?",
    "Output depends on container size and configuration. Multi-head machines making smaller containers generally give higher output than single-cavity machines making larger ones. Share your container size and we will give you an estimate.",
  ],
  [
    "Q5. How much power does the machine use, and what maintenance does it need?",
    "Power use varies by machine size, head configuration and container capacity. Larger, multi-head or accumulator machines generally draw more than smaller single-head models. For maintenance, regular checks on parison control, the de-flashing mechanism and mould alignment are the main points. Since we built the machine, we guide you directly.",
  ],
  [
    "Q6. Should I buy a new or second-hand machine?",
    "A second-hand machine can lower upfront cost, but you cannot easily confirm build quality, calibration history or remaining component life. A new, in-house-manufactured machine comes with direct manufacturer support from day one.",
  ],
  [
    "Q7. How do I choose a reliable automatic blow moulding machine manufacturer?",
    "Check whether they manufacture in-house or resell, ask what their after-sales support looks like, and verify their track record independently, for example on IndiaMART, instead of relying only on their own website.",
  ],
  [
    "Q8. Can you customise a machine for my container and volume?",
    "Yes. Head configuration, stage type and mould setup are adjusted around your container size, material and required output. Share your sample or drawing and we will suggest the best setup.",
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

export default function AutomaticTelangana({ product }) {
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
            Automatic Blow Moulding Machine Manufacturer in Telangana: 2 Litre
            Double Head Single Stage
          </h1>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-gray-700">
                Production growing faster than your hiring? You need more
                bottles, not more people standing at a machine trimming plastic
                by hand. That is the idea behind full automation.
              </p>
              <p className="text-gray-700">
                Faith Engineering Works is an{" "}
                <Link href="/contact-us" className={linkClass}>
                  automatic blow moulding machine manufacturer in Telangana
                </Link>
                , supplying and supporting businesses in Hyderabad and across
                the state. The 2 Litre Double Head Single Stage Blow Moulding
                Machine makes two containers per cycle, with dual heads for
                simultaneous moulding that raises output and cuts cycle time.
                Quick heating and forming give consistent quality and uniform
                wall thickness, and the robust build is made for durable,
                high-volume production of 2-litre containers.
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

        {/* What You Are Buying */}
        <section className="space-y-5">
          <h2 className={h2Class}>What You Are Actually Buying</h2>
          <SpecTable rows={buyingFacts} />
          <p className="text-gray-700">
            Not sure this model fits? For different capacities or output, we
            have{" "}
            <Link href="/products" className={linkClass}>
              other configurations
            </Link>
            . Tell us your requirement and we will suggest the right one.
          </p>
        </section>

        {/* Brochure vs Practice */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            "Automatic" on a Brochure vs. Automatic in Practice
          </h2>
          <p className="text-gray-700">
            Here is a simple test: watch the machine run a full cycle without
            anyone touching it. If a worker has to step in at any point, whether
            trimming flash, repositioning a bottle or clearing a jam, the
            machine is not fully automatic, whatever the brochure says.
          </p>
          <p className="text-gray-700">
            A genuinely automatic machine melts the plastic, forms it, blows it,
            cools it and trims it, all without a hand involved. Trimming is
            where most machines marketed as "automatic" quietly fall short.
          </p>
        </section>

        {/* Process */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            How an Automatic Blow Moulding Machine Works
          </h2>
          <PointList items={processSteps} ordered />
        </section>

        {/* Automation Changes */}
        <section className="space-y-5">
          <h2 className={h2Class}>3 Things Full Automation Changes</h2>
          <PointList items={automationChanges} />
          <Link href="/contact-us" className={ctaClass}>
            👉 Get a Cost Comparison for Your Container
          </Link>
        </section>

        {/* Support */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Factory in Delhi, Unit in Telangana: How Support Really Works
          </h2>
          <p className="text-gray-700">
            Telangana is far from Delhi, and we will not dress that up. Here is
            what it means:
          </p>
          <PointList items={supportPoints} />
          <p className="text-gray-700">
            The distance affects timing. It does not affect how seriously we
            take getting it right.
          </p>
        </section>

        {/* Why Choose */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Why Businesses Choose Faith Engineering Works
          </h2>
          <PointList items={whyChoose} />
          <Link href="/contact-us" className={ctaClass}>
            👉 Request Your Custom Quote
          </Link>
        </section>

        {/* Industries */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Industries We Serve in Hyderabad & Telangana
          </h2>
          <ul className="list-disc space-y-2 pl-6 text-gray-700">
            {industries.map((industry) => (
              <li key={industry}>{industry}</li>
            ))}
          </ul>
          <p className="text-gray-700">
            These are products where a weak seam is a real failure, not a
            cosmetic one, and where full automation can pay back quickly through
            saved labour and consistent output. As an{" "}
            <strong className="text-gray-900">
              automatic blow moulding machine manufacturer in Hyderabad
            </strong>{" "}
            and across the state, our process stays the same: understand what
            you produce, build a machine that fits, install it properly, and
            stay reachable long after.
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
            Comparing Automatic Blow Moulding Machine Manufacturers in
            Telangana?
          </h2>
          <p className="text-white/90">
            Run the test above on any machine you are shown: watch a full cycle
            without anyone touching it. Then tell us your container size and
            volume, and we will give you a straight answer on whether we are the
            right fit.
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
