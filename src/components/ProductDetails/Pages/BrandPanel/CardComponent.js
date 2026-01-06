import React from "react";

const jsonData = {
  display: {
    resolution: "4K UHD (3840x2160)",
    brands: ["LG", "BOE", "AUOoriginalOC", "CSOT"],
    brightness: ["400 cd/m2", "450 cd/m2", "500 cd/m2"],
    response_time: ["4.0 ms", "5.0 ms"],
  },
  software: {
    android_version: ["11.0", "13.0"],
    processor: {
      model: "T982 Latest Version",
      architecture: "Quad-core A55",
      gpu: ["Mali G51 MP2", "Mali G53 MP2"],
    },
    memory: {
      ram: ["4 GB", "8 GB"],
      storage: ["32 GB", "128 GB"],
    },
    connectivity: {
      wifi: "2.4/5.0 GHz",
      bluetooth: "Yes",
    },
  },
  ops: {
    slot: "80 PIN OPS (optional)",
    license_window: ["win 10 pro", "win 11 pro", "Latest"],
    processor_options: ["i3", "i5", "i7", "i9"],
    storage_options: {
      ssd: ["128GB", "256GB", "512GB"],
      hdd: ["500GB", "1TB", "More"],
    },
  },
  touch_technology: {
    zero_bonding: "Yes",
    type: "IR",
    points: ["10 points", "20 points"],
  },
  audio_video: {
    speakers: ["15W*2", "20W*2"],
    microphone_camera: "Optional",
  },
  ports: {
    standard_ports: [
      "USBx4",
      "RJ45",
      "HDMIx2",
      "RS232x1",
      "TouchUSBx1",
      "Mic/Earphonex1",
      "SPDIFx1",
    ],
    optional_ports: ["HDMI (OUT)", "VGAx1"],
  },
  power: {
    consumption: ["150W", "200W"],
  },
  lifespan: "60,000 hours",
};

const PlanCard = ({
  title,
  description,
  price,
  features,
  bgColor,
  buttonColor,
  buttonHoverColor,
}) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg transition-transform transform hover:scale-105">
      <div className={`p-1 ${bgColor}`}></div>
      <div className="p-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">{title}</h2>
        <p className="text-gray-600 mb-6">{description}</p>
        <p className="text-4xl font-bold text-gray-800 mb-6">{price}</p>
        <ul className="text-sm text-gray-600 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="mb-2 flex items-center">
              <svg
                className="w-4 h-4 mr-2 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                ></path>
              </svg>
              {feature}
            </li>
          ))}
        </ul>
      </div>
      <div className="p-4">
        <button
          className={`w-full ${buttonColor} text-white rounded-full px-4 py-2 ${buttonHoverColor} focus:outline-none focus:shadow-outline-blue active:bg-blue-800`}
        >
          Select Plan
        </button>
      </div>
    </div>
  );
};

export default PlanCard;
