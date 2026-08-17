import { Truck, Headphones, RefreshCw, LockKeyhole } from "lucide-react";
export default function AnnouncementBar() {
  return (
    <div className="announcement">
      <span>
        <Truck /> Free Shipping
      </span>
      <span>
        <Headphones /> 24/7 Customer Support
      </span>
      <span>
        <RefreshCw /> Flexible Returns
      </span>
      <span>
        <LockKeyhole /> SSL Secure
      </span>
    </div>
  );
}
