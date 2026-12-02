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

const quickFacts = [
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
  ["Areas Served in UP", "Noida, Meerut and across the state"],
  ["Travel Time from Delhi", "Same-day to next-day by road"],
  ["Track Record", "15+ years verified on IndiaMART, 4.6-star rating"],
];

const flashAnswers = [
  [
    "✅ On a genuinely automatic machine:",
    "it is trimmed off as part of the cycle, with no one touching it.",
  ],
  [
    "❌ On many machines marketed as automatic:",
    "someone is still standing there with a blade.",
  ],
];

const automationGains = [
  [
    "Labour saving:",
    "Labour costs and shift scheduling add up fast at scale. A machine that needs one less person per shift, every shift, makes a real difference.",
  ],
  [
    "Consistency:",
    "A person trimming a thousand bottles a day will vary, because tired hands cut differently at hour eight than at hour one. A machine does not get tired. For chemical or lubricant packaging, this is the difference between a seam that holds and one that occasionally does not.",
  ],
  [
    "Less dependence on who is on shift:",
    "On a semi-automatic line, an experienced operator and a new hire produce noticeably different results. On a fully automatic one, that gap mostly disappears, which matters when you are scaling faster than you can train.",
  ],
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

const whatWeBuild = [
  [
    "Single, Double and Triple Head configurations:",
    "matched to your production volume.",
  ],
  [
    "Single Stage, Double Stage and Accumulator Head setups:",
    "depending on container size, from 100ml to 10 litres.",
  ],
  [
    "Auto De-Flashing built into the cycle:",
    "not bolted on as an afterthought.",
  ],
  [
    "Machines configured for HDPE, PP and other common plastics:",
    "with parison control adjusted to whichever material you run.",
  ],
];

const supportBenefits = [
  [
    "🔧 Faster fixes:",
    "the difference between a same-day fix and a week of lost output often comes down to how far the manufacturer actually is.",
  ],
  ["🚚 Quicker spare parts:", "a short drive, not a cross-country shipment."],
  ["🤝 Easy factory visits:", "see your machine being built before it ships."],
];

const industries = [
  "Edible oil bottles",
  "Lubricant containers",
  "Detergent and chemical packaging",
  "Water containers",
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
    "We deliver to your unit in UP and set up the machine with operator guidance.",
  ],
];

const faqs = [
  [
    "Q1. Is Faith Engineering Works an automatic blow moulding machine manufacturer in Uttar Pradesh?",
    "Yes. We manufacture fully automatic machines in-house in Delhi and supply and support businesses across UP, including Noida and Meerut.",
  ],
  [
    "Q2. How do I know if a machine is fully automatic and not just partly?",
    "Ask what happens to the flash, the excess plastic at the seams. If it is trimmed automatically as part of the cycle, the machine is genuinely automatic. If someone trims it by hand, it is only partly automated.",
  ],
  [
    "Q3. Do you serve Noida and Meerut specifically?",
    "Yes. We provide manufacturing, delivery and after-sales support directly to businesses in Noida, Meerut and across UP.",
  ],
  [
    "Q4. Why does full automation matter beyond saving on labour?",
    "Automated trimming and forming stay consistent cycle after cycle, unlike manual trimming, which varies with operator fatigue and skill. This is important for containers that need a reliable seal, like chemical or lubricant bottles.",
  ],
  [
    "Q5. Why does distance from Delhi matter for UP buyers?",
    "Noida and Meerut are close enough for our team to usually reach your facility the same day something needs attention. This shortens downtime compared to a manufacturer based much further away.",
  ],
  [
    "Q6. What container sizes and materials can your machines handle?",
    "Our machines produce containers from 100ml to 10 litres, across Single, Double and Triple Head configurations. They process HDPE, PP and other commonly used plastics.",
  ],
  [
    "Q7. Can you customise a machine for my container design?",
    "Yes. Head configuration, stage type and mould setup are adjusted around your container and material. Share your sample or drawing and we will suggest the best setup.",
  ],
  [
    "Q8. How can I verify your track record, and how do I get a price?",
    "Our IndiaMART GST TrustSEAL profile has been active for over 15 years, with a 4.6-star rating from client reviews. For pricing, call +91 98715 80960 or send an enquiry. Price depends on capacity, head configuration and features like Auto De-Flashing.",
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

export default function AutomaticUttarPradesh({ product }) {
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
            Automatic Blow Moulding Machine Manufacturer in Uttar Pradesh: 2
            Litre Double Head Single Stage
          </h1>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-gray-700">
                Many machines are sold as "automatic" in UP's packaging
                equipment market, and the word often means less than it should.
                Some automate the blowing cycle but still need someone at the
                mould trimming flash off every bottle by hand. That is not
                automatic. It is semi-automatic wearing a better label.
              </p>
              <p className="text-gray-700">
                Faith Engineering Works is an{" "}
                <Link href="/contact-us" className={linkClass}>
                  automatic blow moulding machine manufacturer in Uttar Pradesh
                </Link>
                , supplying and supporting businesses in Noida, Meerut,
                Ghaziabad and across the state. When we say automatic, we mean
                the whole cycle runs on its own, trimming included.
              </p>
              <p className="text-gray-700">
                The 2 Litre Double Head Single Stage Blow Moulding Machine makes
                two containers per cycle. Dual heads enable simultaneous
                moulding, which raises output and cuts cycle time. Quick heating
                and forming give consistent quality and uniform wall thickness,
                and the robust build is made for durable, high-volume production
                of 2-litre containers.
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

        {/* Quick Facts */}
        <section className="space-y-5">
          <h2 className={h2Class}>Quick Facts</h2>
          <SpecTable rows={quickFacts} />
          <p className="text-gray-700">
            Not sure this model fits? For different capacities or output, we
            have{" "}
            <Link href="/products" className={linkClass}>
              other configurations
            </Link>
            . Tell us your requirement and we will suggest the right one.
          </p>
        </section>

        {/* The One Question */}
        <section className="space-y-5">
          <h2 className={h2Class}>The One Question to Ask Before You Buy</h2>
          <p className="text-gray-700">
            If a seller says their machine is automatic, ask one specific thing:{" "}
            <strong className="text-gray-900">
              "What happens to the flash?"
            </strong>
          </p>
          <p className="text-gray-700">
            Flash is the excess plastic that forms at the seams.
          </p>
          <PointList items={flashAnswers} plain />
          <p className="text-gray-700">
            That single question usually separates the real thing from the
            marketing.
          </p>
        </section>

        {/* Automation Gains */}
        <section className="space-y-5">
          <h2 className={h2Class}>What Full Automation Actually Gives You</h2>
          <PointList items={automationGains} />
          <Link href="/contact-us" className={ctaClass}>
            👉 Get a Cost Comparison for Your Container
          </Link>
        </section>

        {/* Process */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            How an Automatic Blow Moulding Machine Works
          </h2>
          <PointList items={processSteps} ordered />
        </section>

        {/* What We Build */}
        <section className="space-y-5">
          <h2 className={h2Class}>What Faith Engineering Works Builds</h2>
          <PointList items={whatWeBuild} />
          <p className="text-gray-700">
            Every configuration is built in-house, not sourced from a third
            party.
          </p>
        </section>

        {/* Track Record */}
        <section className="space-y-5">
          <h2 className={h2Class}>A Track Record You Can Check Yourself</h2>
          <p className="text-gray-700">
            We have been building these machines from our Delhi facility since
            2000. Our IndiaMART GST TrustSEAL profile has been active for over
            15 years, with a 4.6-star rating from real client reviews. Check it
            yourself instead of trusting a website's claims alone.
          </p>
          <p className="text-gray-700">
            We also build in-house, which is worth confirming with any
            manufacturer you compare us to. A seller who resells someone else's
            machine usually cannot explain the automation logic in real depth,
            because they did not design it. Ours can, because we did.
          </p>
          <Link href="/contact-us" className={ctaClass}>
            👉 Plan a Factory Visit
          </Link>
        </section>

        {/* Delhi Support */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Why Delhi-Based Support Works for UP Buyers
          </h2>
          <p className="text-gray-700">
            Noida and Meerut are close enough to Delhi that our team can usually
            be on-site the same day something needs attention, sometimes the
            next.
          </p>
          <PointList items={supportBenefits} plain />
          <p className="text-gray-700">
            Any manufacturer you compare should be able to tell you their own
            response times. It is a fair thing to ask before you sign anything.
          </p>
        </section>

        {/* Industries */}
        <section className="space-y-5">
          <h2 className={h2Class}>Industries We Serve in Uttar Pradesh</h2>
          <ul className="list-disc space-y-2 pl-6 text-gray-700">
            {industries.map((industry) => (
              <li key={industry}>{industry}</li>
            ))}
          </ul>
          <p className="text-gray-700">
            These are products where a consistent seam and steady output matter.
            If your product must hold a liquid without leaking, automation is
            not a luxury. It is what stands between you and a batch of
            inconsistent seals. As an{" "}
            <strong className="text-gray-900">
              automatic blow moulding machine manufacturer in Noida and Meerut
            </strong>
            , we build for exactly these needs.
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
            Comparing Automatic Blow Moulding Machine Manufacturers in Uttar
            Pradesh?
          </h2>
          <p className="text-white/90">
            Ask us the flash question. Then let's talk about your container size
            and volume. We are close enough to Noida and Meerut to back up the
            sale with real support.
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
