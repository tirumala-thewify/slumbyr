import { Truck, PackageCheck, Headphones, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";
const data = [
  [Truck, "Free Shipping", "On every order"],
  [PackageCheck, "Reliable Shipping", "Tracked to your door"],
  [Headphones, "24/7 Support", "We’re here to help"],
  [ShieldCheck, "SSL Secure", "Safe, protected checkout"],
];
export default function TrustStrip() {
  return (
    <section className="trust wrap">
      {data.map(([I, t, s], i) => (
        <Reveal key={t} delay={i * 80}>
          <I />
          <p>
            <b>{t}</b>
            <span>{s}</span>
          </p>
        </Reveal>
      ))}
    </section>
  );
}
