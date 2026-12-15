import FAQSection from "@/components/FAQSection";
import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { MapPin, Truck, Clock, ShieldCheck, FileCheck2 } from "lucide-react";
import { Seo } from "@/components/Seo";
import houseHeroImg from "@/assets/House-1.jpeg";
import houseGalleryImg from "@/assets/House-2.jpeg";
import bikeHeroImg from "@/assets/Bike-1.jpeg";

type CityConfig = {
  name: string;
  regionLabel: string;
  heroImage: string;
  intro: string;
  localOverview: string;
  corridorNote: string;
  popularAreas: string[];
};

const cityConfigs: Record<string, CityConfig> = {
  madurai: {
    name: "Madurai",
    regionLabel: "Headquarters · South Tamil Nadu",
    heroImage: houseHeroImg,
    intro:
      "IBA-approved packers and movers in Madurai for bank staff transfers, house shifting, bike transport, and South Tamil Nadu relocations.",
    localOverview:
      "Headquartered at SS Colony, Madurai, GoShift operates direct local and intercity crews across Madurai and neighbouring South Tamil Nadu districts. We specialise in bank employee transfer relocations with IBA-compliant consignment bills, itemized GST invoices, and door-to-door household packing.",
    corridorNote:
      "Daily routes connecting Madurai with Chennai, Bangalore, Theni, Dindigul, Sivakasi, Virudhunagar, and Tirunelveli.",
    popularAreas: ["SS Colony", "Anna Nagar", "KK Nagar", "Mattuthavani", "Thiruparankundram", "Pasumalai"],
  },
  chennai: {
    name: "Chennai",
    regionLabel: "Metro Hub · Tamil Nadu",
    heroImage: houseGalleryImg,
    intro:
      "IBA-approved packers and movers in Chennai for bank transfers, 1BHK–4BHK house shifting, bike transport, and South TN line-haul moves.",
    localOverview:
      "Door-to-door shifting across Chennai with crews trained for apartment associations, gated communities, and tight urban parking. Bank customers and families rely on our multi-layer packing, live GPS tracking, and reimbursement-ready documentation.",
    corridorNote:
      "Direct corridor linking Chennai with Madurai, Trichy, Coimbatore, Tirunelveli, and Bangalore.",
    popularAreas: ["Velachery", "Anna Nagar", "OMR & ECR", "T. Nagar", "Tambaram", "Porur"],
  },
  theni: {
    name: "Theni",
    regionLabel: "South Tamil Nadu",
    heroImage: houseHeroImg,
    intro:
      "Reliable IBA-approved packers and movers in Theni for bank employee transfers, house shifting, and bike transport across Tamil Nadu.",
    localOverview:
      "Dedicated branch coverage across Theni and surrounding towns for household shifting, two-wheeler relocation, and bank transfer moves. Every consignment includes structured room-wise packing, loading supervision, and transparent itemized billing.",
    corridorNote:
      "Frequent departures linking Theni with Madurai, Dindigul, Chennai, Coimbatore, and Bangalore.",
    popularAreas: ["Theni Allinagaram", "Periyakulam", "Bodinayakanur", "Cumbum", "Chinnamanur"],
  },
  tirunelveli: {
    name: "Tirunelveli",
    regionLabel: "South Tamil Nadu",
    heroImage: houseGalleryImg,
    intro:
      "Trusted IBA-approved packers and movers in Tirunelveli for bank staff transfers, home shifting, and intercity truck transport.",
    localOverview:
      "Full-service packing and moving across Tirunelveli with experienced South Tamil Nadu crews. Ideal for bank officers, families, and commercial moves requiring protected packing, clear timelines, and claim-ready transfer bills.",
    corridorNote:
      "Regular corridors connecting Tirunelveli with Madurai, Virudhunagar, Sivakasi, Chennai, and Bangalore.",
    popularAreas: ["Palayamkottai", "Tirunelveli Town", "Melapalayam", "Vannarpettai", "Thatchanallur"],
  },
  dindigul: {
    name: "Dindigul",
    regionLabel: "South Tamil Nadu",
    heroImage: houseHeroImg,
    intro:
      "IBA-approved packers and movers in Dindigul for bank customer relocations, household shifting, and safe vehicle transport.",
    localOverview:
      "Fast, organised shifting services across Dindigul and nearby towns. From 1BHK/2BHK residential moves to bank transfer consignments with LR copies and GST billing, our Madurai-dispatched teams keep moves predictable.",
    corridorNote:
      "Direct NH44/NH83 connectivity linking Dindigul with Madurai, Theni, Trichy, Coimbatore, Chennai, and Bangalore.",
    popularAreas: ["Dindigul Town", "Begampur", "Nagal Nagar", "Oddanchatram", "Palani Road"],
  },
  bangalore: {
    name: "Bangalore",
    regionLabel: "Metro Hub · Karnataka",
    heroImage: bikeHeroImg,
    intro:
      "IBA-approved packers and movers between Bangalore and South Tamil Nadu for bank transfers, IT professionals, house & bike shifting.",
    localOverview:
      "Seamless intercity and within-city relocations across Bengaluru with apartment-compliant crews, enclosed carriers, and real-time GPS updates. Popular for bank transfers and family moves between Bangalore and Madurai, Chennai, Theni, Dindigul, and Tirunelveli.",
    corridorNote:
      "Scheduled daily line-haul routes connecting Bangalore with Madurai, Chennai, Hosur, Salem, Dindigul, and Tirunelveli.",
    popularAreas: ["Whitefield", "Electronic City", "Indiranagar", "HSR Layout", "Yelahanka", "Koramangala"],
  },
  sivakasi: {
    name: "Sivakasi",
    regionLabel: "South Tamil Nadu",
    heroImage: houseHeroImg,
    intro:
      "IBA-approved packers and movers in Sivakasi for bank staff relocations, household shifting, and commercial goods transport.",
    localOverview:
      "Dependable local and intercity shifting across Sivakasi and neighbouring industrial towns. We provide multi-layer fragile protection, trained loading crews, and IBA-compliant transfer documentation for bank and corporate moves.",
    corridorNote:
      "Direct South Tamil Nadu coverage linking Sivakasi with Virudhunagar, Madurai, Tirunelveli, Chennai, and Bangalore.",
    popularAreas: ["Sivakasi Town", "Thiruthangal", "Sattur Road", "Viswanatham", "Reserve Line"],
  },
  virudhunagar: {
    name: "Virudhunagar",
    regionLabel: "South Tamil Nadu",
    heroImage: houseGalleryImg,
    intro:
      "IBA-approved packers and movers in Virudhunagar for bank transfers, home shifting, bike transport, and South TN deliveries.",
    localOverview:
      "Complete door-to-door shifting across Virudhunagar district with transparent pricing, verified crews, and room-wise packing. Designed for bank employee transfers, family relocations, and safe two-wheeler transport.",
    corridorNote:
      "Regular NH44 departures linking Virudhunagar with Madurai, Sivakasi, Tirunelveli, Chennai, and Bangalore.",
    popularAreas: ["Virudhunagar Town", "Aruppukottai", "Rajapalayam", "Sattur", "Srivilliputhur"],
  },
  coimbatore: {
    name: "Coimbatore",
    regionLabel: "Tamil Nadu",
    heroImage: houseHeroImg,
    intro:
      "IBA-approved packers and movers in Coimbatore for bank transfers, gated community house shifting, and intercity transport.",
    localOverview:
      "Fast, reliable moves across Coimbatore with special handling for gated communities, industrial clusters, and bank staff relocations.",
    corridorNote:
      "Regular departures linking Coimbatore with Madurai, Chennai, Bangalore, Theni, and Dindigul.",
    popularAreas: ["RS Puram", "Gandhipuram", "Saibaba Colony", "Peelamedu"],
  },
  tiruchirappalli: {
    name: "Tiruchirappalli",
    regionLabel: "Tamil Nadu",
    heroImage: houseGalleryImg,
    intro:
      "IBA-approved packers and movers in Tiruchirappalli (Trichy) for bank transfers, house shifting, and safe vehicle relocation.",
    localOverview:
      "Smooth relocations across Trichy with experienced local crews, multi-layer packing, and reimbursement-ready documentation.",
    corridorNote:
      "Direct routes linking Trichy with Madurai, Chennai, Dindigul, and Bangalore.",
    popularAreas: ["Thillai Nagar", "Srirangam", "Cantonment"],
  },
};

export default function CityServicePage() {
  const { citySlug } = useParams<{ citySlug: string }>();
  const rawKey = (citySlug || "").toLowerCase();
  const key = cityConfigs[rawKey] ? rawKey : "chennai";
  const city = cityConfigs[key];
  const cityUrl = `https://goshift.in/city/${key}`;

  const citySchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${cityUrl}#service`,
    name: `Packers and Movers in ${city.name}`,
    serviceType: "IBA Approved Packers and Movers",
    url: cityUrl,
    description: city.intro,
    provider: {
      "@id": "https://goshift.in/#organization",
    },
    areaServed: {
      "@type": "City",
      name: city.name,
    },
  };

  return (
    <div className="min-h-screen bg-background pt-24">
      <Seo
        title={`Packers and Movers in ${city.name}`}
        description={city.intro}
        canonical={`/city/${key}`}
        type="article"
        jsonLd={citySchema}
      />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={city.heroImage}
              alt={`GoShift IBA approved packers and movers in ${city.name}`}
              className="h-full w-full object-cover"
              decoding="async"
              width="1600"
              height="900"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy/10 to-navy/40" />
          </div>
          <div className="relative container mx-auto px-6 py-20 lg:py-28">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="max-w-2xl"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-xs font-semibold text-accent mb-4 tracking-wide uppercase">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {city.regionLabel}
              </span>
              <h1 className="text-3xl lg:text-5xl font-extrabold text-primary-foreground mb-4">
                IBA Approved Packers and Movers in {city.name}
              </h1>
              <p className="text-lg text-primary-foreground/80 max-w-xl">{city.intro}</p>
            </motion.div>
          </div>
        </section>

        {/* Service availability, IBA bank transfer support & popular areas */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-6 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
                Packers &amp; Movers Coverage in {city.name}
              </h2>
              <p className="text-muted-foreground leading-relaxed">{city.localOverview}</p>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-card border border-border/60 p-5 shadow-card">
                  <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Truck className="h-4 w-4 text-accent" aria-hidden="true" />
                    Same-city &amp; South TN moves
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Fast, carefully planned moves within {city.name} with multi-layer packing, verified crews, and room-wise setup.
                  </p>
                </div>
                <div className="rounded-2xl bg-card border border-border/60 p-5 shadow-card">
                  <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
                    Inter-city line-haul corridors
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{city.corridorNote}</p>
                </div>
              </div>

              <div className="rounded-2xl bg-muted/40 border border-border/60 p-6 space-y-3">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <FileCheck2 className="h-4 w-4 text-accent" aria-hidden="true" />
                  IBA Approved Documentation for Bank Employee Transfers
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We work extensively with bank customers and transferring staff across South Tamil Nadu metro and non-metro cities. Every bank transfer move includes IBA-compliant consignment documentation (LR copy), itemized GST invoice, packing list, and optional transit insurance up to ₹10 Lakhs for smooth reimbursement.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link to="/pricing" className="text-sm font-semibold text-accent hover:underline">
                    Get Instant Estimate →
                  </Link>
                  <Link to="/contact" className="text-sm font-semibold text-foreground hover:text-accent">
                    Request Bank Transfer Quote
                  </Link>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="space-y-6"
            >
              <div className="rounded-2xl bg-card border border-border/60 p-6 shadow-card">
                <h3 className="font-semibold text-foreground mb-3">Popular Areas Covered in {city.name}</h3>
                <ul className="space-y-2">
                  {city.popularAreas.map((area) => (
                    <li key={area} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {area}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-card border border-border/60 p-6 shadow-card space-y-3">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                  Key South TN &amp; Metro Hubs
                </h3>
                <div className="flex flex-wrap gap-2 text-xs">
                  {["madurai", "chennai", "theni", "tirunelveli", "dindigul", "bangalore", "sivakasi", "virudhunagar"].map(
                    (slug) => (
                      <Link
                        key={slug}
                        to={`/city/${slug}`}
                        className={`rounded-full px-3 py-1 border transition-colors ${
                          slug === key
                            ? "border-accent bg-accent/10 text-accent font-semibold"
                            : "border-border text-muted-foreground hover:border-accent/50 hover:text-foreground"
                        }`}
                      >
                        {cityConfigs[slug].name}
                      </Link>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FAQ & CTA */}
        <section className="pb-8">
          <FAQSection />
        </section>
      </main>
    </div>
  );
}
