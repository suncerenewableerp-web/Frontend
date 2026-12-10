import Link from "next/link";

const serviceAreas = [
  { label: "Solar inverter repair services", href: "/services/solar-inverter" },
  { label: "Design, EPC & PMC", href: "/services/design-epc-pmc" },
  { label: "IoT & SCADA monitoring", href: "/services/iot-scada" },
  { label: "Solar inverter repair in Noida", href: "/solar-inverter-repair/noida" },
  { label: "Solar inverter maintenance & AMC", href: "/services/solar-inverter-maintenance-amc" },
  { label: "Solar plant O&M services", href: "/services/solar-plant-operation-maintenance" },
  { label: "SNet monitoring products", href: "/products" },
  { label: "Brands we repair", href: "/brands" },
];

export default function SeoContent() {
  return (
    <section className="seo-section" aria-labelledby="solar-service-seo-title">
      <div className="seo-wrap">
        <div className="seo-kicker">Solar Energy Service Experts</div>
        <h2 id="solar-service-seo-title">
          Solar Inverter Repair, Design, EPC &amp; PMC and IoT &amp; SCADA Across India
        </h2>
        <div className="seo-grid">
          <div className="seo-copy">
            <p>
              Sunce Renewables is an ISO 9001 certified solar energy company based
              in Noida, serving project owners, EPC firms, lenders, industries,
              institutions and utility-scale plants across India. Our work covers
              the full life of a solar asset through three service lines: solar
              inverter services, design, EPC and PMC, and IoT and SCADA
              monitoring.
            </p>
            <p>
              <strong>Solar inverter services.</strong>{" "}When an inverter fails,
              replacement is not always the smartest option. Our team diagnoses
              string and central inverters from leading brands down to the PCB,
              including out-of-warranty units, and backs repairs with preventive
              maintenance, AMC contracts and complete plant O&amp;M — cleaning
              plans, electrical checks, breakdown response and service reporting.
            </p>
            <p>
              <strong>Design, EPC and PMC.</strong>{" "}We deliver IEC / IS compliant
              design engineering for solar plants, 220 kV and 400 kV substations
              and 66 kV to 765 kV transmission lines, EPC delivery from rooftops to
              500 MW+ ground-mount projects, independent project management
              consultancy from pre-planning to handover, and Lender&apos;s
              Independent Engineering for banks and financial institutions. Our
              teams have supported more than 3150 MW of projects.
            </p>
            <p>
              <strong>IoT and SCADA monitoring.</strong>{" "}Many plants lose revenue
              because small faults go unnoticed. Our SNet string monitoring
              devices, LoRa modules and IoT gateways feed live dashboards and
              automated alerts, so owners see inverter and string-level
              performance from anywhere and act before generation drops.
            </p>
            <p>
              Whether you are planning a new solar project, need a partner to
              manage construction, or want an existing plant repaired, maintained
              and monitored, Sunce Renewables gives you one accountable team —
              in Noida, Delhi NCR and across India.
            </p>
          </div>
          <aside className="seo-panel" aria-label="Solar service keywords">
            <h3>Service Focus</h3>
            <ul>
              {serviceAreas.map((area) => (
                <li key={area.href}>
                  <Link href={area.href}>{area.label}</Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
