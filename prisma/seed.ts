import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

const jobs = [
  {
    title: 'Email Marketing',
    company: 'Revolut',
    location: 'Madrid, Spain',
    jobType: 'Full-Time',
    category: 'Marketing',
    description:
      'Revolut is looking for an Email Marketing specialist to help the team communicate effectively with millions of users worldwide.\n\nResponsibilities:\n- Design and execute email campaigns across multiple channels\n- Analyze campaign performance using data-driven insights\n- Collaborate with design and content teams to create compelling newsletters\n- Segment audiences and personalize messaging\n- A/B test subject lines, content, and send times\n\nRequirements:\n- 3+ years of experience in email marketing\n- Proficiency with email marketing platforms (Mailchimp, SendGrid, etc.)\n- Strong analytical skills and experience with marketing analytics\n- Excellent written communication skills\n- Experience with HTML/CSS for email templates is a plus',
  },
  {
    title: 'Brand Designer',
    company: 'Dropbox',
    location: 'San Francisco, USA',
    jobType: 'Full-Time',
    category: 'Design',
    description:
      'Dropbox is looking for a Brand Designer to help the team create stunning visual experiences that tell our brand story.\n\nResponsibilities:\n- Create visual designs for marketing campaigns, social media, and brand materials\n- Develop and maintain brand guidelines and visual identity systems\n- Collaborate with cross-functional teams on design projects\n- Present design concepts to stakeholders\n\nRequirements:\n- 4+ years of brand design experience\n- Strong portfolio showcasing brand identity work\n- Proficiency in Figma, Adobe Creative Suite\n- Understanding of typography, color theory, and layout principles\n- Experience working in a fast-paced tech environment',
  },
  {
    title: 'Email Marketing',
    company: 'Pitch',
    location: 'Berlin, Germany',
    jobType: 'Full-Time',
    category: 'Marketing',
    description:
      'Pitch is looking for a Customer Manager to join the marketing team and drive customer engagement through strategic email campaigns.\n\nResponsibilities:\n- Manage end-to-end email marketing campaigns\n- Build automated email workflows and drip campaigns\n- Monitor deliverability and optimize email performance\n- Work with the product team on in-app messaging\n\nRequirements:\n- 2+ years of email marketing experience\n- Experience with marketing automation tools\n- Strong copywriting skills\n- Data-driven mindset with experience in analytics',
  },
  {
    title: 'Visual Designer',
    company: 'Blinkist',
    location: 'Granada, Spain',
    jobType: 'Full-Time',
    category: 'Design',
    description:
      'Blinkist is looking for a Visual Designer to help the team design beautiful and functional user interfaces.\n\nResponsibilities:\n- Design user interfaces for web and mobile applications\n- Create illustrations, icons, and other visual assets\n- Ensure visual consistency across all platforms\n- Collaborate closely with UX designers and developers\n\nRequirements:\n- 3+ years of visual design experience\n- Strong skills in Figma and prototyping tools\n- Understanding of design systems and component libraries\n- Eye for detail and passion for pixel-perfect design',
  },
  {
    title: 'Social Media Assistant',
    company: 'Nomad',
    location: 'Paris, France',
    jobType: 'Full-Time',
    category: 'Marketing',
    description:
      'Nomad is looking for a Social Media Assistant to help grow our online presence and engage with our community.\n\nResponsibilities:\n- Create and schedule social media content across platforms\n- Engage with followers and respond to comments\n- Track social media metrics and create reports\n- Assist in influencer outreach campaigns\n\nRequirements:\n- 1+ year of social media management experience\n- Familiarity with social media management tools\n- Creative mindset with strong visual sense\n- Excellent communication skills',
  },
  {
    title: 'Interactive Developer',
    company: 'Terraform',
    location: 'Hamburg, Germany',
    jobType: 'Full-Time',
    category: 'Technology',
    description:
      'Terraform is looking for an Interactive Developer to build engaging web experiences using modern technologies.\n\nResponsibilities:\n- Build interactive and animated web experiences\n- Work with WebGL, Three.js, and other 3D web technologies\n- Optimize performance for smooth animations and interactions\n- Collaborate with designers to bring creative concepts to life\n\nRequirements:\n- 3+ years of front-end development experience\n- Strong JavaScript/TypeScript skills\n- Experience with animation libraries (GSAP, Framer Motion)\n- Knowledge of WebGL/Three.js is a plus\n- Eye for design and attention to detail',
  },
  {
    title: 'HR Manager',
    company: 'Packer',
    location: 'Lucern, Switzerland',
    jobType: 'Full-Time',
    category: 'Human Resource',
    description:
      'Packer is looking for an HR Manager to oversee all human resources operations and help build a world-class team.\n\nResponsibilities:\n- Manage recruitment, onboarding, and offboarding processes\n- Develop and implement HR policies and procedures\n- Handle employee relations and conflict resolution\n- Oversee performance management and professional development programs\n\nRequirements:\n- 5+ years of HR management experience\n- Strong knowledge of employment law and regulations\n- Excellent interpersonal and communication skills\n- Experience with HRIS systems\n- HR certification (SHRM, CIPD) is a plus',
  },
  {
    title: 'Product Designer',
    company: 'ClassPass',
    location: 'Manchester, UK',
    jobType: 'Full-Time',
    category: 'Design',
    description:
      'ClassPass is looking for a Product Designer to help us craft intuitive and delightful user experiences.\n\nResponsibilities:\n- Design end-to-end flows and prototypes for product features\n- Conduct user research and usability testing\n- Create wireframes, mockups, and high-fidelity designs\n- Work closely with engineering teams during implementation\n\nRequirements:\n- 4+ years of product design experience\n- Strong portfolio demonstrating UX thinking and visual design skills\n- Proficiency in Figma and prototyping tools\n- Experience with design systems\n- Strong communication and presentation skills',
  },
  {
    title: 'Lead Designer',
    company: 'Canva',
    location: 'Ontario, Canada',
    jobType: 'Full-Time',
    category: 'Design',
    description:
      'Canva is looking for a Lead Designer to mentor the design team and drive design excellence across the organization.\n\nResponsibilities:\n- Lead and mentor a team of designers\n- Set design direction and establish design standards\n- Collaborate with product managers and engineers on strategy\n- Review and provide feedback on team deliverables\n\nRequirements:\n- 6+ years of design experience, with 2+ years in leadership roles\n- Proven track record of shipping great products\n- Strong portfolio showcasing leadership and individual contribution\n- Experience building and scaling design teams\n- Excellent stakeholder management skills',
  },
  {
    title: 'Brand Strategist',
    company: 'GoDaddy',
    location: 'Marseille, France',
    jobType: 'Full-Time',
    category: 'Marketing',
    description:
      'GoDaddy is looking for a Brand Strategist to join the team and help define and evolve our brand positioning.\n\nResponsibilities:\n- Develop brand strategy and positioning frameworks\n- Conduct market research and competitive analysis\n- Create brand narratives and messaging guidelines\n- Ensure brand consistency across all touchpoints\n\nRequirements:\n- 4+ years of brand strategy experience\n- Strong analytical and strategic thinking skills\n- Excellent presentation and storytelling abilities\n- Experience with consumer insights and market research\n- Agency or in-house brand experience preferred',
  },
  {
    title: 'Data Analyst',
    company: 'Twitter',
    location: 'San Diego, USA',
    jobType: 'Full-Time',
    category: 'Technology',
    description:
      'Twitter is looking for a Data Analyst to help the team make data-driven decisions and uncover insights from large datasets.\n\nResponsibilities:\n- Analyze large datasets to identify trends and insights\n- Build dashboards and reports for stakeholders\n- Collaborate with product and engineering teams on data-driven features\n- Design and analyze A/B tests\n\nRequirements:\n- 3+ years of data analysis experience\n- Proficiency in SQL, Python, and data visualization tools\n- Experience with statistical analysis and A/B testing\n- Strong communication skills to present findings to non-technical audiences\n- Experience with big data technologies is a plus',
  },
  {
    title: 'Social Media Assistant',
    company: 'Netlify',
    location: 'Paris, France',
    jobType: 'Full-Time',
    category: 'Marketing',
    description:
      'Netlify is looking for a Social Media Assistant to help manage our growing social media presence and engage with the developer community.\n\nResponsibilities:\n- Manage daily social media posting and scheduling\n- Create engaging content for developer audiences\n- Monitor trends and conversations in the tech space\n- Track and report on social media KPIs\n\nRequirements:\n- 1+ year of social media experience, preferably in tech/developer space\n- Understanding of developer communities and tech culture\n- Strong writing skills\n- Experience with social media analytics tools',
  },
  {
    title: 'Brand Designer',
    company: 'Maze',
    location: 'San Francisco, USA',
    jobType: 'Full-Time',
    category: 'Design',
    description:
      'Maze is looking for a Brand Designer to help shape and evolve our visual identity as we continue to grow.\n\nResponsibilities:\n- Design brand assets for digital and print media\n- Evolve and maintain the brand design system\n- Create marketing materials, presentations, and event collateral\n- Collaborate with marketing and product teams\n\nRequirements:\n- 3+ years of brand/graphic design experience\n- Strong typography and layout skills\n- Proficiency in Figma and Adobe Creative Suite\n- Motion design skills are a plus\n- Experience in SaaS/tech industry preferred',
  },
  {
    title: 'Interactive Developer',
    company: 'Udacity',
    location: 'Hamburg, Germany',
    jobType: 'Full-Time',
    category: 'Technology',
    description:
      'Udacity is looking for an Interactive Developer to create engaging learning experiences on our platform.\n\nResponsibilities:\n- Build interactive educational content and simulations\n- Develop engaging front-end features for the learning platform\n- Optimize web performance and accessibility\n- Work with instructional designers on interactive course content\n\nRequirements:\n- 3+ years of front-end development experience\n- Strong React/Next.js skills\n- Experience with animation and interactive web technologies\n- Passion for education and learning\n- Familiarity with accessibility standards (WCAG)',
  },
  {
    title: 'HR Manager',
    company: 'Webflow',
    location: 'Lucern, Switzerland',
    jobType: 'Full-Time',
    category: 'Human Resource',
    description:
      'Webflow is looking for an HR Manager to support our growing team and help build an inclusive, high-performing culture.\n\nResponsibilities:\n- Lead HR operations including recruiting, onboarding, and retention\n- Partner with leadership on organizational development\n- Champion diversity, equity, and inclusion initiatives\n- Manage employee engagement programs and surveys\n\nRequirements:\n- 4+ years of HR management experience in a tech company\n- Strong understanding of global employment practices\n- Experience with remote/distributed team management\n- Excellent interpersonal skills and emotional intelligence\n- Experience with modern HR tools and platforms',
  },
  {
    title: 'Full Stack Engineer',
    company: 'Stripe',
    location: 'Dublin, Ireland',
    jobType: 'Full-Time',
    category: 'Technology',
    description:
      'Stripe is looking for a Full Stack Engineer to help build and scale our payment infrastructure.\n\nResponsibilities:\n- Design and implement new features across the full stack\n- Write clean, tested, and well-documented code\n- Participate in code reviews and architecture discussions\n- Improve system reliability and performance\n\nRequirements:\n- 4+ years of full-stack development experience\n- Proficiency in TypeScript, React, and Node.js\n- Experience with databases (PostgreSQL, Redis)\n- Understanding of distributed systems and microservices\n- Experience with payment systems is a plus',
  },
  {
    title: 'Financial Analyst',
    company: 'Square',
    location: 'New York, USA',
    jobType: 'Full-Time',
    category: 'Finance',
    description:
      'Square is seeking a Financial Analyst to join our finance team and contribute to data-driven financial planning.\n\nResponsibilities:\n- Build financial models and forecasts\n- Analyze business performance and identify growth opportunities\n- Prepare reports for senior leadership and stakeholders\n- Support budgeting and planning processes\n\nRequirements:\n- 3+ years of financial analysis experience\n- Advanced Excel and financial modeling skills\n- Experience with financial planning tools (Adaptive, Anaplan)\n- Strong analytical and problem-solving skills\n- CFA or MBA is a plus',
  },
  {
    title: 'Sales Manager',
    company: 'HubSpot',
    location: 'Boston, USA',
    jobType: 'Full-Time',
    category: 'Sales',
    description:
      'HubSpot is looking for a Sales Manager to lead our growing sales team and drive revenue growth.\n\nResponsibilities:\n- Manage and mentor a team of sales representatives\n- Set and track sales targets and KPIs\n- Develop sales strategies and playbooks\n- Analyze sales data to optimize performance\n\nRequirements:\n- 5+ years of B2B SaaS sales experience, 2+ in management\n- Proven track record of exceeding sales targets\n- Strong leadership and coaching skills\n- Experience with CRM tools (HubSpot, Salesforce)\n- Excellent communication and negotiation skills',
  },
  {
    title: 'Business Analyst',
    company: 'Slack',
    location: 'Melbourne, Australia',
    jobType: 'Remote',
    category: 'Business',
    description:
      'Slack is looking for a Business Analyst to help bridge the gap between business needs and technical solutions.\n\nResponsibilities:\n- Gather and document business requirements\n- Analyze business processes and identify improvement opportunities\n- Create user stories and acceptance criteria\n- Facilitate communication between stakeholders and development teams\n\nRequirements:\n- 3+ years of business analysis experience\n- Strong analytical and documentation skills\n- Experience with Agile methodologies\n- Proficiency in tools like Jira, Confluence, and Miro\n- Excellent stakeholder management skills',
  },
  {
    title: 'DevOps Engineer',
    company: 'GitLab',
    location: 'Remote',
    jobType: 'Remote',
    category: 'Engineering',
    description:
      'GitLab is looking for a DevOps Engineer to help automate and optimize our development and deployment pipelines.\n\nResponsibilities:\n- Design and maintain CI/CD pipelines\n- Manage cloud infrastructure (AWS, GCP, or Azure)\n- Implement monitoring, logging, and alerting solutions\n- Automate infrastructure provisioning with IaC tools\n\nRequirements:\n- 4+ years of DevOps/SRE experience\n- Strong Linux administration skills\n- Experience with Kubernetes, Docker, and Terraform\n- Proficiency in scripting (Bash, Python)\n- Experience with monitoring tools (Prometheus, Grafana, Datadog)',
  },
];

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data
  await prisma.application.deleteMany();
  await prisma.job.deleteMany();
  console.log('✓ Cleared existing data');

  // Create jobs
  for (const job of jobs) {
    await prisma.job.create({ data: job });
  }
  console.log(`✓ Created ${jobs.length} jobs`);

  // Create a few sample applications
  const allJobs = await prisma.job.findMany({ take: 3 });
  const sampleApplications = [
    {
      jobId: allJobs[0].id,
      name: 'Alice Johnson',
      email: 'alice@example.com',
      resumeLink: 'https://drive.google.com/alice-resume',
      coverNote: 'I am very excited about this opportunity. With 5 years of experience in marketing, I believe I can bring significant value to the team.',
    },
    {
      jobId: allJobs[0].id,
      name: 'Bob Smith',
      email: 'bob@example.com',
      resumeLink: 'https://drive.google.com/bob-resume',
      coverNote: 'I have a strong background in email marketing and would love to contribute to Revolut\'s growth.',
    },
    {
      jobId: allJobs[1].id,
      name: 'Carol Davis',
      email: 'carol@example.com',
      resumeLink: 'https://drive.google.com/carol-resume',
      coverNote: 'As a passionate brand designer with 6 years of experience, I am thrilled to apply for this role at Dropbox.',
    },
    {
      jobId: allJobs[2].id,
      name: 'Dave Wilson',
      email: 'dave@example.com',
      resumeLink: 'https://drive.google.com/dave-resume',
      coverNote: 'I bring 3 years of marketing experience and have managed email campaigns reaching 500k+ subscribers.',
    },
  ];

  for (const app of sampleApplications) {
    await prisma.application.create({ data: app });
  }
  console.log(`✓ Created ${sampleApplications.length} sample applications`);

  // Create default admin user
  const adminPassword = await hash('admin123', 12);
  await prisma.user.upsert({
    where: { email: 'admin@quickhire.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@quickhire.com',
      password: adminPassword,
      role: 'admin',
    },
  });
  console.log('✓ Created admin user (admin@quickhire.com / admin123)');

  console.log('✅ Seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
