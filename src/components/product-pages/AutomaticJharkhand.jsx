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

const processSteps = [
  ["Melting:", "Plastic is melted inside the machine."],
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

const comparison = [
  [
    "Trimming",
    "Done by hand after each cycle",
    "Done automatically, built into the cycle",
  ],
  [
    "Labour needed",
    "At least one worker per shift for trimming",
    "No dedicated trimming labour",
  ],
  [
    "Output consistency",
    "Varies with operator fatigue",
    "Same result, cycle after cycle",
  ],
  [
    "Production speed",
    "Limited by manual steps",
    "Runs at the machine's full cycle speed",
  ],
  [
    "Long-term cost",
    "Ongoing labour cost adds up",
    "Lower running cost over time",
  ],
];

const fullRange = [
  ["Automation Level", "Fully automatic, including Auto De-Flashing"],
  ["Capacity Range", "100ml to 10 litres"],
  ["Head Types", "Single Head, Double Head, Triple Head"],
  ["Stage Types", "Single Stage, Double Stage, Accumulator Head"],
  ["Materials Processed", "HDPE, PP and other common plastics"],
  ["Manufacturing Location", "Bawana Industrial Area, Delhi (in-house)"],
  ["Areas Served", "Jharkhand, including Ranchi, Jamshedpur and Dhanbad"],
];

const containerUses = [
  "Lubricants and oils",
  "Chemicals and detergents",
  "Industrial packaging",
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
    "We deliver to your unit in Jharkhand and set up the machine at your site.",
  ],
];

const faqs = [
  [
    "Q1. Is Faith Engineering Works an automatic blow moulding machine manufacturer in Jharkhand?",
    "Yes. We manufacture fully automatic machines in-house in Delhi and support businesses across Jharkhand, including Ranchi, Jamshedpur and Dhanbad.",
  ],
  [
    "Q2. What is the difference between semi-automatic and fully automatic machines?",
    "A semi-automatic machine still needs a worker for steps like trimming flash or loading material. A fully automatic machine completes the whole cycle (melting, forming, blowing, cooling and trimming) without manual intervention.",
  ],
  [
    "Q3. How much does a fully automatic blow moulding machine cost?",
    "Cost depends on capacity, head configuration and automation features like Auto De-Flashing. Share your container size and expected output for an accurate quote.",
  ],
  [
    "Q4. How do I choose a reliable automatic blow moulding machine manufacturer?",
    "Check whether they manufacture in-house or resell, ask what after-sales support looks like, and verify their track record independently, for example on IndiaMART, instead of relying only on their own website.",
  ],
  [
    "Q5. Should I buy a new automatic machine or a second-hand one?",
    "A second-hand machine may look cheaper upfront, but you cannot easily verify its history or how much life its parts have left. A new, in-house-manufactured machine comes with direct manufacturer support.",
  ],
  [
    "Q6. How much power does a fully automatic blow moulding machine consume?",
    "Power consumption depends on machine size, head configuration and container capacity. Larger, multi-head machines generally draw more power than smaller single-head models. Share your requirement and we will give you an estimate for your configuration.",
  ],
  [
    "Q7. Do you serve Jamshedpur and Dhanbad specifically?",
    "Yes. We support automatic blow moulding machine buyers across Jharkhand, including Ranchi, Jamshedpur and Dhanbad.",
  ],
  [
    "Q8. What maintenance does a fully automatic machine need?",
    "Regular checks on the automatic trimming mechanism, parison control and mould alignment are the main recurring points. Since we built the machine, we can guide you directly on what to check and when.",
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

export default function AutomaticJharkhand({ product }) {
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
            Automatic Blow Moulding Machine Manufacturer in Jharkhand: 2 Litre
            Double Head Single Stage
          </h1>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-gray-700">
                Want to raise output without hiring more workers? The{" "}
                <Link href="/products" className={linkClass}>
                  2 Litre Double Head Single Stage Blow Moulding Machine
                </Link>{" "}
                makes two containers per cycle, with quick heating and forming
                for consistent quality and uniform wall thickness.
              </p>
              <p className="text-gray-700">
                Faith Engineering Works is an{" "}
                <Link href="/contact-us" className={linkClass}>
                  automatic blow moulding machine manufacturer in Jharkhand
                </Link>
                , supplying and supporting businesses in Ranchi, Jamshedpur and
                Dhanbad. We build this model with dual heads for simultaneous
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
          <h2 className={h2Class}>What "Automatic" Should Actually Mean</h2>
          <p className="text-gray-700">
            Many machines are sold as "automatic" even when a worker still has
            to trim flash or load material by hand. A machine is only{" "}
            <strong className="text-gray-900">fully automatic</strong> when the
            whole cycle (melting, forming, blowing, cooling and trimming) runs
            without a person stepping in. That is the standard we build to.
          </p>
        </section>

        {/* Process */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            How an Automatic Blow Moulding Machine Works
          </h2>
          <PointList items={processSteps} ordered />
        </section>

        {/* Comparison */}
        <section className="space-y-5">
          <h2 className={h2Class}>Semi-Automatic vs. Fully Automatic</h2>
          <SpecTable
            headings={["", "Semi-Automatic", "Fully Automatic"]}
            rows={comparison}
          />
          <p className="text-gray-700">
            This gap decides whether "automatic" on a brochure actually saves
            you money, or only sounds better than it works.
          </p>
          <Link href="/contact-us" className={ctaClass}>
            👉 Get a Cost Comparison for Your Container
          </Link>
        </section>

        {/* Full Range */}
        <section className="space-y-5">
          <h2 className={h2Class}>Our Full Range</h2>
          <SpecTable headings={["Specification", "Details"]} rows={fullRange} />
        </section>

        {/* Jharkhand Uses */}
        <section className="space-y-5">
          <h2 className={h2Class}>Where This Matters in Jharkhand</h2>
          <p className="text-gray-700">
            Ranchi, Jamshedpur and Dhanbad have a strong base of steel, mining
            and heavy industry. Businesses here rely on containers for:
          </p>
          <ul className="list-disc space-y-2 pl-6 text-gray-700">
            {containerUses.map((use) => (
              <li key={use}>{use}</li>
            ))}
          </ul>
          <p className="text-gray-700">
            In these products, a consistent, automatically trimmed seam matters
            more than in lighter applications. Full automation also helps when
            hiring skilled labour is harder than scaling up production.
          </p>
          <Link href="/contact-us" className={ctaClass}>
            👉 Talk to Us About Your Container
          </Link>
        </section>

        {/* Support */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Factory in Delhi, Unit in Jharkhand: How Support Works
          </h2>
          <p className="text-gray-700">
            Jharkhand is far from Delhi, and we will not pretend otherwise. Here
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
            Ready to Scale Up Production in Jharkhand Without Adding Labour?
          </h2>
          <p className="text-white/90">
            Share your container size and production needs, and we will
            recommend a machine that actually fits.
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
