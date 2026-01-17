import React from "react";
import { Truck, Lock, RotateCcw, Clock } from "lucide-react";

const features = [
  {
    icon: Truck,
    text: "Free Shipping",
    subtext: "On orders over $100",
  },
  {
    icon: Lock,
    text: "Secure Payment",
    subtext: "100% protected payments",
  },
  {
    icon: RotateCcw,
    text: "Easy Returns",
    subtext: "30-day return policy",
  },
  {
    icon: Clock,
    text: "24/7 Support",
    subtext: "Dedicated customer service",
  },
];

const Features = () => {
  return (
    <div className="bg-gray-50 py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="
                  group bg-white rounded-2xl p-6
                  flex items-center gap-4
                  shadow-sm hover:shadow-lg
                  transition-all duration-300
                "
              >
                {/* ICON */}
                <div
                  className="
                    flex items-center justify-center
                    w-14 h-14 rounded-full
                    bg-red-500/10 text-red-500
                    group-hover:bg-red-500
                    group-hover:text-white
                    transition-all duration-300
                  "
                >
                  <Icon className="w-7 h-7" />
                </div>

                {/* TEXT */}
                <div>
                  <p className="text-lg font-semibold text-gray-900">
                    {feature.text}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    {feature.subtext}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Features;
