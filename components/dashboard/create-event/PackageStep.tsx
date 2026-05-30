"use client";

interface PricingPackage {
  id: string;
  tier: string;
  name: string;
  price: string;
  originalPrice?: string;
  discount?: number;
  color: string;
  iconBg: string;
  features: string[];
  isFree?: boolean;
}

interface PackageStepProps {
  selectedPackageId: string;
  onChange: (packageId: string) => void;
}

const PACKAGES: PricingPackage[] = [
  {
    id: "starter",
    tier: "Starter",
    name: "Package",
    price: "GRATIS",
    color: "text-emerald-500",
    iconBg: "from-pink-300 to-rose-400",
    isFree: true,
    features: ["Website", "50 Tamu Undangan"],
  },
  {
    id: "lite",
    tier: "Lite",
    name: "Package",
    price: "Rp 50k",
    originalPrice: "Rp 75k",
    discount: 33,
    color: "text-orange-500",
    iconBg: "from-green-400 to-teal-500",
    features: ["Website", "Tema Premium", "50 Tamu Undangan"],
  },
  {
    id: "premium",
    tier: "Premium",
    name: "Package",
    price: "Rp 125k",
    originalPrice: "Rp 175k",
    discount: 29,
    color: "text-blue-500",
    iconBg: "from-blue-400 to-indigo-500",
    features: ["Website", "Tema Premium", "Fitur Premium", "50 Tamu Undangan"],
  },
  {
    id: "intimate",
    tier: "Intimate",
    name: "Package",
    price: "Rp 250k",
    originalPrice: "Rp 370k",
    discount: 32,
    color: "text-purple-500",
    iconBg: "from-purple-400 to-violet-500",
    features: ["Website", "Tema Premium", "Fitur Premium", "100 Tamu Undangan", "100 WhatsApp", "1 App Penerima Tamu"],
  },
];

const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);
const GlobeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);
const UsersIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
const PhoneIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
);
const MessageIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

function getFeatureIcon(feature: string) {
  if (feature.toLowerCase().includes("website")) return <GlobeIcon />;
  if (feature.toLowerCase().includes("tamu")) return <UsersIcon />;
  if (feature.toLowerCase().includes("tema") || feature.toLowerCase().includes("fitur")) return <StarIcon />;
  if (feature.toLowerCase().includes("whatsapp")) return <MessageIcon />;
  if (feature.toLowerCase().includes("app")) return <PhoneIcon />;
  return <CheckIcon />;
}

function splitFeatureNumber(feature: string): { number: string; rest: string } {
  const match = feature.match(/^(\d+)\s(.+)$/);
  if (match) return { number: match[1], rest: match[2] };
  return { number: "", rest: feature };
}

export default function PackageStep({ selectedPackageId, onChange }: PackageStepProps) {
  return (
    <div className="flex flex-col items-center gap-8 w-full">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">Pilih Paket</h2>
        <p className="text-gray-400 mt-2 text-sm max-w-lg">
          Kami menawarkan paket dengan harga spesial. Kamu dapat mengubahnya atau membeli tambahan kapan pun sesuai kebutuhan.
        </p>
      </div>

      {/* Package cards */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PACKAGES.map((pkg) => {
          const isSelected = selectedPackageId === pkg.id;
          return (
            <div
              key={pkg.id}
              onClick={() => onChange(pkg.id)}
              className={[
                "relative flex flex-col gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200",
                isSelected
                  ? "border-orange-500 bg-orange-50/30 shadow-lg shadow-orange-100"
                  : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md",
              ].join(" ")}
            >
              {/* Discount badge */}
              {pkg.discount && (
                <div className="absolute top-4 right-4 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg leading-tight text-center">
                  {pkg.discount}%<br />OFF
                </div>
              )}

              {/* Icon */}
              <div className={["w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center shadow-md", pkg.iconBg].join(" ")}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </div>

              {/* Name & price */}
              <div>
                <p className="text-base font-bold text-gray-900">
                  <span>{pkg.tier}</span>{" "}
                  <span className="font-medium text-gray-600">{pkg.name}</span>
                </p>
                {pkg.originalPrice && (
                  <p className="text-xs text-gray-400 line-through mt-0.5">{pkg.originalPrice}</p>
                )}
                <p className={["text-sm font-bold mt-0.5", pkg.isFree ? "text-emerald-500" : pkg.color].join(" ")}>
                  {pkg.price}
                </p>
              </div>

              {/* Features */}
              <div className="flex flex-col gap-2">
                {pkg.features.map((feature, i) => {
                  const { number, rest } = splitFeatureNumber(feature);
                  return (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-gray-400 shrink-0">{getFeatureIcon(feature)}</span>
                      {number ? (
                        <span><span className="font-bold text-gray-800">{number}</span> {rest}</span>
                      ) : (
                        <span>{rest}</span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Detail button */}
              <button
                onClick={(e) => { e.stopPropagation(); }}
                className="mt-auto px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all duration-150 cursor-pointer w-fit"
              >
                Detail Paket
              </button>


            </div>
          );
        })}
      </div>
    </div>
  );
}
