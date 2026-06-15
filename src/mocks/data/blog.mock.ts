import type { IBlog } from "@/modules/blog/types/blog.types";
import type { IMeta } from "@/types";

export const MOCK_BLOG_META: IMeta = {
  totalItems: 4,
  itemCount: 4,
  itemsPerPage: 10,
  totalPages: 1,
  currentPage: 1,
};

export const MOCK_BLOGS: IBlog[] = [
  {
    id: 1,
    sid: "blog-001",
    title: "How pharmacists expertly guide patients through medical cannabis options",
    slug: "pharmacists-guide-medical-cannabis",
    content: `<p>As medical cannabis becomes increasingly integrated into mainstream healthcare, pharmacists are stepping into a vital new role. Beyond dispensing medications, they now serve as educators — helping patients navigate dosage, interactions, and product selection with clinical precision.</p>
<h2>The Evolving Role</h2>
<p>Pharmacists have always been the most accessible healthcare professional. With the rise of medical cannabis, that accessibility has never been more important. Patients often arrive with questions that their doctors haven't fully answered — about timing, delivery methods, and what to expect.</p>
<p>The key is building trust through transparency. Patients want to know the evidence behind what they're taking, and pharmacists are uniquely positioned to provide that clarity.</p>
<h2>What Patients Should Know</h2>
<p>Not all cannabis products are created equal. Understanding the difference between CBD-dominant, THC-dominant, and balanced formulations is essential. Patients with chronic pain may respond differently to the same product than those using it for anxiety or sleep.</p>`,
    blogCategory: "PHARMACY INSIGHTS",
    imageUrl: "/images/blog/blog-4.jpg",
    status: "PUBLISHED",
    totalComments: 3,
    metaTitle: "Pharmacists and Medical Cannabis: A New Frontier",
    metaDescription: "How pharmacists are guiding patients through the evolving world of medical cannabis options.",
    createdAt: "2025-11-01T08:00:00.000Z",
    updatedAt: "2025-11-01T08:00:00.000Z",
    publishedAt: "2025-11-02T08:00:00.000Z",
    authorId: 1,
  },
  {
    id: 2,
    sid: "blog-002",
    title: "Understanding proper dosage and safety guidelines when using medical cannabis",
    slug: "dosage-safety-medical-cannabis",
    content: `<p>One of the most common questions patients ask when starting medical cannabis therapy is: how much should I take? Unlike conventional pharmaceuticals, cannabis dosing is highly individualised and depends on multiple factors.</p>
<h2>Start Low, Go Slow</h2>
<p>The golden rule for medical cannabis dosing is to begin with the lowest effective dose and titrate upward gradually. This approach minimises side effects while allowing patients to find their therapeutic window.</p>
<p>For oral preparations such as oils and capsules, effects typically onset within 1–2 hours and can last up to 6 hours. Inhalation provides faster onset but shorter duration, making it suitable for acute symptom management.</p>
<h2>Safety Considerations</h2>
<p>Cannabis can interact with certain medications, particularly those metabolised by the CYP450 enzyme system. Always disclose your cannabis use to your healthcare provider and pharmacist to avoid potential interactions.</p>`,
    blogCategory: "WELLNESS GUIDES",
    imageUrl: "/images/blog/blog-2.jpg",
    status: "PUBLISHED",
    totalComments: 0,
    metaTitle: "Medical Cannabis Dosage and Safety Guide",
    metaDescription: "A comprehensive guide to understanding proper dosage and safety when using medical cannabis.",
    createdAt: "2025-11-10T08:00:00.000Z",
    updatedAt: "2025-11-10T08:00:00.000Z",
    publishedAt: "2025-11-11T08:00:00.000Z",
    authorId: 1,
  },
  {
    id: 3,
    sid: "blog-003",
    title: "Potential risks and benefits of combining medical cannabis with prescription drugs",
    slug: "medical-cannabis-prescription-drug-interactions",
    content: `<p>As more patients incorporate medical cannabis into their treatment regimens, understanding its interactions with prescription medications has become critically important. While cannabis offers therapeutic benefits, combining it with certain drugs requires careful clinical oversight.</p>
<h2>Known Drug Interactions</h2>
<p>Cannabidiol (CBD) is known to inhibit CYP2D6 and CYP3A4 enzymes. This means it can increase blood levels of drugs like warfarin, certain antidepressants, and immunosuppressants. Regular monitoring of drug levels and INR may be necessary.</p>
<p>THC can potentiate the sedative effects of opioids, benzodiazepines, and other CNS depressants. While this may be used therapeutically for pain management, it must be done under medical supervision.</p>
<h2>The Benefits Side</h2>
<p>When managed properly, cannabis can complement conventional therapy. It may reduce opioid requirements in chronic pain patients, and some studies suggest synergistic effects in cancer pain management.</p>`,
    blogCategory: "PATIENT STORIES",
    imageUrl: "/images/blog/blog-3.jpg",
    status: "PUBLISHED",
    totalComments: 2,
    metaTitle: "Cannabis and Prescription Drug Interactions",
    metaDescription: "What you need to know about combining medical cannabis with prescription medications.",
    createdAt: "2025-11-20T08:00:00.000Z",
    updatedAt: "2025-11-20T08:00:00.000Z",
    publishedAt: "2025-11-21T08:00:00.000Z",
    authorId: 2,
  },
  {
    id: 4,
    sid: "blog-004",
    title: "How local health stores are adapting to the rise in medical supplement demand",
    slug: "health-stores-adapting-supplement-demand",
    content: `<p>The global wellness industry is experiencing unprecedented growth. Consumers are increasingly proactive about their health, driving demand for high-quality dietary supplements. Local health stores are at the forefront of this shift — and many are evolving to meet the challenge.</p>
<h2>From Products to Solutions</h2>
<p>The most successful stores are moving beyond product retail to offer personalised wellness consultations. Staff are trained in nutrition science and supplementation to help customers make informed choices rather than relying on marketing claims alone.</p>
<p>Transparency in sourcing, third-party testing, and certificate of analysis (COA) documentation are now standard expectations from educated consumers.</p>
<h2>Digital Integration</h2>
<p>Many stores are pairing their physical presence with digital tools — online consultations, subscription-based supplement plans, and health tracking integrations — to build long-term customer relationships beyond the point of sale.</p>`,
    blogCategory: "PRODUCT REVIEWS",
    imageUrl: "/images/blog/blog-1.jpg",
    status: "PUBLISHED",
    totalComments: 5,
    metaTitle: "How Health Stores Are Evolving for Modern Wellness Consumers",
    metaDescription: "A look at how local health and supplement stores are adapting to meet growing consumer demand.",
    createdAt: "2025-11-27T08:00:00.000Z",
    updatedAt: "2025-11-27T08:00:00.000Z",
    publishedAt: "2025-11-27T08:00:00.000Z",
    authorId: 1,
  },
];
