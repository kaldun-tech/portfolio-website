export interface Experience {
  role: string;
  company?: {
    name: string;
    href?: string;
  };
  dates: string;
  location: string;
  highlights: string[];
  link?: {
    label: string;
    href: string;
  };
}

// Reverse-chronological. Keep in sync with resume.
export const experience: Experience[] = [
  {
    role: 'Trust Infrastructure Engineer (Contract)',
    company: { name: 'BlockHaven', href: 'https://blockhaven.ai' },
    dates: 'July 2026–Present',
    location: 'Remote',
    highlights: [
      'Develop backend services in Go and Rust for a healthcare trust platform built on decentralized identity and zero-knowledge proofs',
      'Build the Hyperledger Fabric ledger that anchors audit proofs for the platform',
      "Joined ahead of the product's initial launch in October 2026",
    ],
  },
  {
    role: 'Independent & Open Source Engineer',
    dates: 'June 2024–Present',
    location: 'Broomfield, CO',
    highlights: [
      'Hedera: 5.6x speedup in protocol buffer operations (merged); configurable network topology for the consensus node (merged)',
      'Lightning Labs taproot-assets (Go): surfaced silent asset-transfer errors to API subscribers and corrected gRPC status codes (2 merged); 3 further PRs open across taproot-assets and loop',
      'Built hiero-hcs-replay, a Go library for deterministic replay of Hedera consensus streams (3rd place, Hiero bounty track)',
    ],
    link: { label: 'See open source contributions', href: '#open-source' },
  },
  {
    role: 'Senior Backend Engineer',
    company: { name: 'AspenTech OSI' },
    dates: 'February 2016–September 2024',
    location: 'Minneapolis, MN',
    highlights: [
      'Architected and maintained distributed SCADA backends for power grid control, serving 100+ utilities with 99.99% uptime requirements',
      'Improved identity management performance by 50% by redesigning core data structures',
      'Built an automated testing framework that reduced production defects by 30%',
      'Led a DevOps modernization that cut delivery time by 20%',
    ],
  },
];
