
import React from 'react';
import { Stethoscope, Database, Settings, ShieldCheck, Share2, Users, LineChart, Cpu } from 'lucide-react';

export const BRAND = {
  name: "Allspark Technology",
  colors: {
    primary: "#4A2B82",
    secondary: "#F29124",
  },
  contact: {
    email: "info@allsparknp.com",
    phone: "+977-1-5550000",
    address: "Kathmandu, Nepal",
    facebook: "https://facebook.com/allsparknp",
    instagram: "https://instagram.com/allsparknp",
    linkedin: "https://linkedin.com/company/allsparknp"
  }
};

export const SERVICES = [
  {
    id: "openmrs",
    title: "OpenMRS Implementation",
    description: "Full-cycle implementation of the Open Medical Record System (OpenMRS) and Bahmni, customized for your hospital's specific clinical workflows.",
    icon: <Stethoscope className="w-8 h-8" />,
    features: ["Clinical Charting", "Patient Registration", "Modular Architecture", "Laboratory Management"]
  },
  {
    id: "openelis",
    title: "OpenELIS Support",
    description: "Robust laboratory information system support to manage samples, tests, and results efficiently with seamless integration to EHRs.",
    icon: <Database className="w-8 h-8" />,
    features: ["Sample Tracking", "Inventory Management", "Result Reporting", "Device Integration"]
  },
  {
    id: "odoo",
    title: "ODOO Integrations",
    description: "Integrating ODOO ERP for streamlined hospital administrative operations, including billing, inventory, and human resources.",
    icon: <Settings className="w-8 h-8" />,
    features: ["Finance & Billing", "Supply Chain", "HR Management", "Pharmacy Inventory"]
  },
  {
    id: "dhis2",
    title: "DHIS2 Development & Training",
    description: "Strategic development and comprehensive training for DHIS2 to manage national or regional health information systems.",
    icon: <LineChart className="w-8 h-8" />,
    features: ["Data Visualization", "Pivot Tables", "Tracker Implementation", "Staff Training"]
  },
  {
    id: "openhie",
    title: "OpenHIE Consulting",
    description: "Expert consulting on Health Information Exchange (HIE) frameworks to ensure architectural robustness and standards compliance.",
    icon: <Share2 className="w-8 h-8" />,
    features: ["Client Registries", "Facility Registries", "Health Worker Registries", "Interoperability Layer"]
  }
];

export const PARTNERS = [
  { name: "OpenMRS", logo: "data:image/png;base64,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" },
  { name: "Bahmni", logo: "https://bahmni.org/wp-content/uploads/2021/04/bahmni-logo.png" },
  { name: "DHIS2", logo: "https://dhis2.org/wp-content/uploads/dhis2-logo-rgb-positive.png" },
  { name: "Odoo", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Odoo_logo.svg/2560px-Odoo_logo.svg.png" },
  { name: "OpenHIE", logo: "https://ohie.org/wp-content/uploads/2018/01/OpenHIE_Logo_Standard_RGB.png" }
];
