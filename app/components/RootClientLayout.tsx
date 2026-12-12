"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Footer from "./Footer";
import { WAModal, FloatingWA } from "./GlobalContact";
import { ModalProvider, useModal } from "./ModalContext";
import PreFooterQuoteCTA from "./PreFooterQuoteCTA";

import Navbar from "./Navbar";

const EXCLUDED_PATHS = ["/dashboard", "/forgot-password", "/reset-password"];

// Pages about solar inverter repair: these show the inverter-repair link
// directory and quote copy; the rest of the site stays service-neutral.
const NON_INVERTER_SERVICES = ["/services/design-pmc", "/services/epc", "/services/iot-scada"];
function isInverterPage(p: string) {
  return (
    p.startsWith("/solar-inverter-repair") ||
    p.startsWith("/brands") ||
    p.startsWith("/blog") ||
    (p.startsWith("/services/") && !NON_INVERTER_SERVICES.includes(p))
  );
}

function LayoutContent({
  children,
  beforeFooter,
}: {
  children: ReactNode;
  beforeFooter?: ReactNode;
}) {
  const { isWAModalOpen, openWAModal, closeWAModal } = useModal();
  const pathname = usePathname();

  const isExcluded = EXCLUDED_PATHS.some(path => pathname?.startsWith(path));
  const isErp = pathname === "/erp";
  const inverterPage = isInverterPage(pathname || "");

  return (
    <div className={`root-layout-inner ${isErp ? "is-erp" : ""} ${isExcluded ? "is-excluded" : ""}`}>
      {!isExcluded && <Navbar onOpen={openWAModal} />}
      <main className="main-content">{children}</main>
      {!isExcluded && !isErp && <PreFooterQuoteCTA inverter={inverterPage} />}
      {!isExcluded && !isErp && inverterPage && beforeFooter}
      {!isExcluded && <Footer />}
      {!isExcluded && <FloatingWA onClick={openWAModal} />}
      {!isExcluded && isWAModalOpen && <WAModal onClose={closeWAModal} />}
    </div>
  );
}

export default function RootClientLayout({
  children,
  beforeFooter,
}: {
  children: ReactNode;
  beforeFooter?: ReactNode;
}) {
  return (
    <ModalProvider>
      <LayoutContent beforeFooter={beforeFooter}>{children}</LayoutContent>
    </ModalProvider>
  );
}
