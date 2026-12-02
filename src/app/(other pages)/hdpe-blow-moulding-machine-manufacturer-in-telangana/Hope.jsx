import Image from "next/image";
import Link from "next/link";

const PHONE_HREF = "tel:+919871580960";
const WHATSAPP_HREF = "https://wa.me/919871580960";

const quickFacts = [
  ["Manufacturer", "Faith Engineering Works"],
  [
    "Manufacturing Location",
    "Bawana Industrial Area, Delhi (in-house, since 2000)",
  ],
  ["Material Specialisation", "HDPE-calibrated (also PP and other plastics)"],
  ["Capacity Range", "100ml to 10 litres"],
  ["Configurations", "Single Head, Double Head, Triple Head"],
  ["Stage Options", "Single Stage, Double Stage, Accumulator Head"],
  ["Areas Served", "Telangana, including Hyderabad"],
  ["Track Record", "15+ years verified on IndiaMART, 4.6-star rating"],
  ["Support Model", "Remote diagnosis + scheduled visits"],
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
    "Chemicals and lubricants:",
    "an inconsistent seam eventually means a leak.",
  ],
  [
    "Detergent bottles:",
    "they get thrown around a warehouse and must survive it.",
  ],
  [
    "Water storage containers:",
    "they sit outdoors in the sun for years and cannot afford a weak point.",
  ],
];

const buildFeatures = [
  [
    "✅ Parison control tuned for HDPE:",
    "not a generic setting nudged slightly to accommodate it.",
  ],
  [
    "✅ Single, Double and Triple Head options:",
    "so the machine matches your actual volume instead of over- or under-building.",
  ],
  [
    "✅ Accumulator Head for large containers (5 litres and above):",
    "where one uneven shot of plastic becomes an obvious weak point.",
  ],
  [
    "✅ Auto De-Flashing built into the cycle:",
    "a clean finish does not depend on someone trimming by hand.",
  ],
  ["✅ Full range from 100ml to 10 litres.", ""],
];

const supportPoints = [
  [
    "Safe delivery:",
    "Machines move through the same freight networks we use for export shipments.",
  ],
  [
    "Planned installation:",
    "Our team travels to your facility, and the schedule is fixed in advance.",
  ],
  [
    "Remote help first:",
    "When something goes wrong, we start with a call or video to diagnose it. We send someone on-site only if it is genuinely needed.",
  ],
  [
    "Spare parts on time:",
    "Parts ship directly from the facility that built your machine, because we know exactly what it needs.",
  ],
];

const whyChoose = [
  [
    "25+ years in this business:",
    "manufacturing blow moulding machines since 2000.",
  ],
  [
    "In-house manufacturing:",
    "we can explain and adjust settings like parison control directly.",
  ],
  [
    "Honest advice:",
    "if a container design does not suit HDPE, we will say so before you spend money finding out.",
  ],
  [
    "Support after installation:",
    "spare parts, troubleshooting and repairs come from the same team that built your machine.",
  ],
  [
    "Customised machines:",
    "machines and moulds are set up around your container's size, shape and material.",
  ],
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

const customers = [
  "Packaging manufacturers",
  "Chemical and lubricant bottling units",
  "Edible oil packers",
  "Water container manufacturers",
];

const orderSteps = [
  [
    "Share your requirement:",
    "Tell us your container size, material and daily output.",
  ],
  [
    "Get a recommendation and quote:",
    "We tell you honestly whether our machine fits, and send a clear quotation.",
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
    "Q1. Is Faith Engineering Works an HDPE blow moulding machine manufacturer for Telangana?",
    "Yes. We manufacture HDPE-calibrated machines in-house in Delhi and supply and support businesses across Telangana, including Hyderabad.",
  ],
  [
    'Q2. What does "HDPE-calibrated" mean in practical terms?',
    'Parison control and cooling settings are tuned to how HDPE specifically melts and sets. This keeps wall thickness consistent, which a machine set up generically for "plastic" often cannot hold with HDPE.',
  ],
  [
    "Q3. Do you serve Hyderabad specifically?",
    "Yes. As an HDPE blow moulding machine manufacturer for Hyderabad, we provide manufacturing, delivery and after-sales support directly to businesses in the city.",
  ],
  [
    "Q4. How do delivery and support work between Delhi and Telangana?",
    "Machines ship through the same freight networks used for our exports. Installation is scheduled in advance, troubleshooting starts remotely over a call or video, and a visit is arranged only if it is genuinely needed.",
  ],
  [
    "Q5. What container sizes and materials can your machines handle?",
    "Our machines make containers from 100ml to 10 litres, from small bottles to large industrial containers. Besides HDPE, they process PP and other commonly used plastics.",
  ],
  [
    "Q6. Can you customise a machine for my container design?",
    "Yes. Machines and moulds are configured around your container size, shape and material rather than sold as one fixed model. Share your sample or drawing and we will suggest the best setup.",
  ],
  [
    "Q7. Why does it matter if a manufacturer builds machines in-house?",
    "An in-house manufacturer can explain and adjust settings like parison control directly, since they designed the machine. A reseller usually cannot go beyond the spec sheet.",
  ],
  [
    "Q8. How can I verify your track record, and how do I get a price?",
    "Our IndiaMART GST TrustSEAL profile has been active for over 15 years, with a 4.6-star rating from client reviews. For pricing, call +91 98715 80960 or send an enquiry. Price depends on machine size, heads, stage type and features like Auto De-Flashing.",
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

export default function HDPEBlowMoldingMachineTelangana() {
  return (
    <main className="min-h-screen bg-[#fafafa] pb-24 font-sans text-[16px] leading-relaxed text-[#1c1c1c] lg:text-[18px]">
      <div className="mx-auto max-w-6xl space-y-14 px-4 pt-8 sm:px-6 lg:space-y-20 lg:px-8 lg:pt-12">
        {/* Hero */}
        <section className="space-y-8 lg:space-y-10">
          <h1 className="w-full font-serif text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-[42px]">
            HDPE Blow Moulding Machine Manufacturer in Telangana: Built Right
            for HDPE, Supported Anywhere
          </h1>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-5 lg:col-span-6">
              <p className="text-gray-700">
                A bottle that looked perfect off the line, then showed a thin
                patch near the base a few weeks later. A seam that held in
                testing but gave way once it held chemicals. Problems like these
                often trace back to one thing: the machine was never properly
                set up for HDPE.
              </p>
              <p className="text-gray-700">
                Faith Engineering Works is an{" "}
                <Link href="/contact-us" className={linkClass}>
                  HDPE blow moulding machine manufacturer in Telangana
                </Link>
                , supplying and supporting businesses in Hyderabad and across
                the state. We have been building every machine in-house since
                2000 at our Bawana Industrial Area facility in Delhi, and we
                calibrate each one for HDPE specifically, not for "plastic" in
                general.
              </p>
              <p className="text-gray-700">
                Our machines produce containers from 100ml to 10 litres, with
                Single, Double and Triple Head options and Auto De-Flashing for
                a clean finish.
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
                  alt="HDPE Blow Moulding Machine Manufacturer in Telangana"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Quick Facts */}
        <section className="space-y-5">
          <h2 className={h2Class}>Quick Facts</h2>
          <TwoColumnTable rows={quickFacts} />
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
          <h2 className={h2Class}>Why HDPE Needs Its Own Settings</h2>
          <p className="text-gray-700">
            HDPE melts and cools differently from other plastics. A machine set
            up loosely for "plastic" in general tends to lose consistency
            exactly where it matters most, and the problem rarely shows up on
            day one.
          </p>
          <p className="text-gray-700">
            Think about what HDPE containers usually hold or go through:
          </p>
          <PointList items={hdpeUses} />
          <p className="text-gray-700">
            None of these forgive a machine that is only approximately right for
            the material.
          </p>
        </section>

        {/* What We Build */}
        <section className="space-y-5">
          <h2 className={h2Class}>What We Build Around This</h2>
          <PointList items={buildFeatures} plain />
          <Link href="/contact-us" className={ctaClass}>
            👉 Request Your Custom Quote
          </Link>
        </section>

        {/* Track Record */}
        <section className="space-y-5">
          <h2 className={h2Class}>A Track Record You Can Check Yourself</h2>
          <p className="text-gray-700">
            We have been building machines from our Delhi facility since 2000.
            You do not have to take our word for it. Our IndiaMART GST TrustSEAL
            profile has been active for over 15 years, with a 4.6-star rating
            from real client reviews.
          </p>
          <p className="text-gray-700">
            We also build every machine in-house. Ask any manufacturer you are
            comparing us to whether they do the same. A reseller can quote a
            price, but usually cannot explain why the parison control is set the
            way it is, because they did not design it. That matters most when
            something needs troubleshooting later.
          </p>
        </section>

        {/* Support */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Factory in Delhi, Unit in Telangana: How Support Really Works
          </h2>
          <p className="text-gray-700">
            Telangana is far from Delhi, and we will not pretend otherwise. Here
            is how support works in practice:
          </p>
          <PointList items={supportPoints} />
          <p className="text-gray-700">
            Distance changes how long logistics take. It does not change how
            seriously we take getting it right.
          </p>
        </section>

        {/* Why Choose */}
        <section className="space-y-5">
          <h2 className={h2Class}>
            Why Businesses Choose Faith Engineering Works
          </h2>
          <p className="text-gray-700">
            You are not just buying a machine. You are choosing who you will
            call in year three when a part wears out or your product line
            changes.
          </p>
          <PointList items={whyChoose} />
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
          <h2 className={h2Class}>Serving Hyderabad & All of Telangana</h2>
          <p className="text-gray-700">
            As an{" "}
            <strong className="text-gray-900">
              HDPE blow moulding machine manufacturer in Hyderabad
            </strong>{" "}
            and across the state, we mostly work with:
          </p>
          <ul className="list-disc space-y-2 pl-6 text-gray-700">
            {customers.map((customer) => (
              <li key={customer}>{customer}</li>
            ))}
          </ul>
          <p className="text-gray-700">
            These are products where HDPE's chemical resistance does real work,
            not just sits on a spec sheet. Tell us what you want to manufacture,
            and we will help you choose the{" "}
            <Link href="/products" className={linkClass}>
              right machine
            </Link>
            , mould and capacity before you invest.
          </p>
          <Link href="/contact-us" className={ctaClass}>
            👉 Talk to Us About Your Container
          </Link>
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
            Evaluating an HDPE Blow Moulding Machine Manufacturer in Telangana?
          </h2>
          <p className="text-white/90">
            Here is a tip: ask about parison control before you ask about price.
            It tells you more about whether the machine was actually built for
            HDPE.
          </p>
          <p className="text-white/90">
            Tell us your container size and volume, and we will tell you
            honestly whether our machine fits.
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
