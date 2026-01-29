require('dotenv').config({ path: '.env.node' });
const mongoose = require('mongoose');
const Deal = require('./models/Deal');

const MONGO_URI = process.env.MONGO_URL;

const deals = [
  {
    title: 'GitHub Pro for Startups',
    description: 'Get GitHub Pro features including unlimited private repositories, advanced code review tools, and GitHub Actions. Perfect for development teams building the next big thing. Includes 50,000 GitHub Actions minutes per month and 2GB of GitHub Packages storage.',
    shortDescription: 'GitHub Pro with unlimited private repos and advanced dev tools',
    partner: {
      name: 'GitHub',
      logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
      website: 'https://github.com',
    },
    category: 'Development Tools',
    discountType: 'free_tier',
    discountValue: '12 months free',
    originalPrice: '$48/year',
    discountedPrice: 'Free',
    accessLevel: 'public',
    eligibilityCriteria: 'Available to all registered startups',
    requirements: {
      verificationRequired: false,
      companyEmailRequired: false,
    },
    features: [
      'Unlimited private repositories',
      '50,000 GitHub Actions minutes/month',
      'Advanced code review tools',
      '2GB GitHub Packages storage',
      'Protected branches',
    ],
    validUntil: new Date('2025-12-31'),
    isActive: true,
    tags: ['development', 'version-control', 'collaboration'],
  },
  {
    title: 'Notion Premium Workspace',
    description: 'Supercharge your team collaboration with Notion Premium. Get unlimited blocks, version history, and advanced permissions. Perfect for startups managing docs, wikis, and project management in one place.',
    shortDescription: 'Premium workspace with unlimited blocks and team features',
    partner: {
      name: 'Notion',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png',
      website: 'https://notion.so',
    },
    category: 'Development Tools',
    discountType: 'credits',
    discountValue: '$1,000 credits',
    originalPrice: '$10/user/month',
    discountedPrice: '$1,000 credits',
    accessLevel: 'locked',
    eligibilityCriteria: 'Must have a verified company email domain',
    requirements: {
      verificationRequired: true,
      companyEmailRequired: true,
    },
    features: [
      'Unlimited blocks',
      '30-day version history',
      'Advanced permissions',
      'Bulk PDF export',
      'Priority support',
    ],
    validUntil: new Date('2025-12-31'),
    isActive: true,
    tags: ['productivity', 'collaboration', 'documentation'],
  },
  {
    title: 'Figma Professional Plan',
    description: 'Design and prototype like a pro with Figma Professional. Get unlimited projects, advanced prototyping, team libraries, and plugin access. Essential for design-focused startups.',
    shortDescription: 'Professional design tools with unlimited projects',
    partner: {
      name: 'Figma',
      logo: 'https://cdn.sanity.io/images/599r6htc/localized/46a76c802176eb17b04e12108de7e7e0f3736dc6-1024x1024.png',
      website: 'https://figma.com',
    },
    category: 'Design',
    discountType: 'percentage',
    discountValue: '50% off',
    originalPrice: '$15/editor/month',
    discountedPrice: '$7.50/editor/month',
    accessLevel: 'public',
    eligibilityCriteria: 'Available to startups less than 2 years old',
    requirements: {
      verificationRequired: false,
      companyEmailRequired: false,
    },
    features: [
      'Unlimited projects',
      'Advanced prototyping',
      'Team libraries',
      'Plugin access',
      'Version history',
    ],
    validUntil: new Date('2025-12-31'),
    isActive: true,
    tags: ['design', 'prototyping', 'ui-ux'],
  },
  {
    title: 'HubSpot Startup Package',
    description: 'Grow your startup with HubSpot Marketing Hub. Includes email marketing, landing pages, forms, and basic CRM. Get up to 90% off for your first year. Perfect for early-stage companies focused on growth.',
    shortDescription: 'Marketing automation and CRM for growth-focused startups',
    partner: {
      name: 'HubSpot',
      logo: 'https://www.hubspot.com/hubfs/HubSpot_Logos/HubSpot-Inversed-Favicon.png',
      website: 'https://hubspot.com',
    },
    category: 'Marketing',
    discountType: 'percentage',
    discountValue: '90% off',
    originalPrice: '$800/month',
    discountedPrice: '$80/month',
    accessLevel: 'locked',
    eligibilityCriteria: 'Must be venture-backed or in accelerator program',
    requirements: {
      verificationRequired: true,
      companyEmailRequired: true,
    },
    features: [
      'Marketing automation',
      'Email marketing',
      'Landing page builder',
      'Contact management',
      'Analytics dashboard',
    ],
    validUntil: new Date('2025-12-31'),
    isActive: true,
    tags: ['marketing', 'crm', 'automation'],
  },
  {
    title: 'Google Cloud Credits',
    description: 'Build and scale on Google Cloud Platform with $100,000 in credits. Access compute, storage, databases, AI/ML services, and more. Valid for 12 months with dedicated startup support.',
    shortDescription: '$100k in Google Cloud credits for infrastructure',
    partner: {
      name: 'Google Cloud',
      logo: 'https://cdn.worldvectorlogo.com/logos/google-cloud-1.svg',
      website: 'https://cloud.google.com',
    },
    category: 'Cloud Services',
    discountType: 'credits',
    discountValue: '$100,000 credits',
    originalPrice: 'Pay as you go',
    discountedPrice: '$100,000 credits',
    accessLevel: 'locked',
    eligibilityCriteria: 'Series A or earlier with VC backing',
    requirements: {
      verificationRequired: true,
      companyEmailRequired: true,
    },
    features: [
      'Compute Engine',
      'Cloud Storage',
      'Cloud SQL',
      'AI/ML APIs',
      'BigQuery analytics',
    ],
    validUntil: new Date('2025-12-31'),
    isActive: true,
    tags: ['cloud', 'infrastructure', 'hosting'],
  },
  {
    title: 'Mixpanel Growth Plan',
    description: 'Understand user behavior with Mixpanel analytics. Track events, analyze funnels, and measure retention. Perfect for data-driven startups. Includes 100M events per month.',
    shortDescription: 'Advanced product analytics with 100M events/month',
    partner: {
      name: 'Mixpanel',
      logo: 'https://cdn.worldvectorlogo.com/logos/mixpanel.svg',
      website: 'https://mixpanel.com',
    },
    category: 'Analytics',
    discountType: 'credits',
    discountValue: '$50,000 credits',
    originalPrice: '$25/month per project',
    discountedPrice: '$50,000 credits',
    accessLevel: 'public',
    eligibilityCriteria: 'Startups with less than $8M in funding',
    requirements: {
      verificationRequired: false,
      companyEmailRequired: false,
    },
    features: [
      'Unlimited projects',
      '100M events/month',
      'Advanced segmentation',
      'Funnel analysis',
      'Retention reports',
    ],
    validUntil: new Date('2025-12-31'),
    isActive: true,
    tags: ['analytics', 'product', 'tracking'],
  },
  {
    title: 'Stripe Atlas Package',
    description: 'Incorporate your startup with Stripe Atlas. Get help with formation, banking, tax advice, and access to exclusive deals. Includes $5,000 in Stripe processing credits.',
    shortDescription: 'Company incorporation plus $5k Stripe credits',
    partner: {
      name: 'Stripe',
      logo: 'https://cdn.worldvectorlogo.com/logos/stripe-4.svg',
      website: 'https://stripe.com/atlas',
    },
    category: 'Development Tools',
    discountType: 'credits',
    discountValue: '$5,000 credits',
    originalPrice: '$500 incorporation fee',
    discountedPrice: '$500 + $5k credits',
    accessLevel: 'public',
    eligibilityCriteria: 'Available to all new founders',
    requirements: {
      verificationRequired: false,
      companyEmailRequired: false,
    },
    features: [
      'Delaware C-Corp formation',
      'IRS tax ID (EIN)',
      'Banking introduction',
      '$5k processing credits',
      'Partner deals access',
    ],
    validUntil: new Date('2025-12-31'),
    isActive: true,
    tags: ['payments', 'incorporation', 'infrastructure'],
  },
  {
    title: 'Mailchimp Marketing Pro',
    description: 'Power your email marketing with Mailchimp Pro features. Get advanced segmentation, multivariate testing, and 24/7 support. Perfect for startups focused on email-driven growth.',
    shortDescription: 'Email marketing with advanced automation',
    partner: {
      name: 'Mailchimp',
      logo: 'https://cdn.worldvectorlogo.com/logos/mailchimp-freddie-icon.svg',
      website: 'https://mailchimp.com',
    },
    category: 'Marketing',
    discountType: 'percentage',
    discountValue: '50% off',
    originalPrice: '$299/month',
    discountedPrice: '$149.50/month',
    accessLevel: 'locked',
    eligibilityCriteria: 'Startups less than 3 years old',
    requirements: {
      verificationRequired: true,
      companyEmailRequired: true,
    },
    features: [
      'Advanced segmentation',
      'Multivariate testing',
      'Custom templates',
      '24/7 email support',
      'Campaign manager',
    ],
    validUntil: new Date('2025-12-31'),
    isActive: true,
    tags: ['email', 'marketing', 'automation'],
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ MongoDB Connected');

    await Deal.deleteMany({});
    console.log('🗑️  Cleared existing deals');

    await Deal.insertMany(deals);
    console.log(`✅ Inserted ${deals.length} deals`);

    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
}

seedDatabase();