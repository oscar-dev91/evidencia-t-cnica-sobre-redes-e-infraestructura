import React from "react";
import * as FaIcons from "react-icons/fa";

function FeatureCard({ icon, title, desc }) {
  const IconComponent = FaIcons[icon];
  return (
    <div className="bg-white shadow-lg rounded-lg p-6 text-center hover:shadow-xl transition-shadow">
      {IconComponent && <IconComponent className="mx-auto text-4xl text-blue-500 mb-4" />}
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}

export default FeatureCard;
