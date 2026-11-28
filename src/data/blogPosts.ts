export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "weight-loss-after-40",
    title: "Why Weight Changes After 40",
    excerpt: "Understanding the lifestyle and metabolic shifts that happen in your 40s and how a precision wellness approach can help.",
    content: `<p>If you've noticed that healthy weight management becomes harder after 40, you're not imagining it. Significant lifestyle and metabolic changes occur during this decade that can influence how the body processes energy.</p>

<h3>The Metabolic Shift</h3>
<p>After 40, several changes happen simultaneously: shifting hormones, changes in muscle mass, evolving metabolic rate, and changes in how the body responds to food and movement. These shifts make traditional approaches less effective.</p>

<h3>Why Traditional Approaches Fall Short</h3>
<p>Calorie restriction alone often backfires after 40 because it can further slow metabolism. The body needs a more sophisticated lifestyle approach that supports underlying wellness.</p>

<h3>The CelluRae Approach</h3>
<p>Our metabolic wellness program is designed for the unique lifestyle challenges of healthy weight management after 40. Through expert-guided coaching, nutrition strategies, and supportive routines, we help you work with your changing biology.</p>`,
    date: "March 8, 2026",
    readTime: "5 min read",
    category: "Wellness",
  },
  {
    id: "understanding-glp1",
    title: "Understanding GLP-1 (Educational Overview)",
    excerpt: "An educational look at GLP-1 — a naturally occurring hormone involved in appetite signaling and metabolic health.",
    content: `<p>GLP-1 is a naturally occurring hormone produced in the gut. This article is provided for educational purposes only.</p>

<h3>What Is GLP-1?</h3>
<p>GLP-1 is a hormone the body produces after eating. It plays a role in fullness signaling, blood sugar regulation, and how quickly the stomach empties.</p>

<h3>Why It's a Topic in Wellness Conversations</h3>
<p>Because GLP-1 is involved in appetite signaling, it has become a frequent topic in conversations about metabolic wellness. Any decisions about medications related to GLP-1 should always be made with a licensed healthcare provider.</p>

<h3>Our Approach</h3>
<p>At CelluRae, we focus on wellness education and lifestyle protocols. We do not provide medical advice, prescriptions, or treatment. Our programs are designed to complement — not replace — care from your licensed healthcare provider.</p>`,
    date: "February 28, 2026",
    readTime: "4 min read",
    category: "Education",
  },
  {
    id: "hormones-metabolism",
    title: "Hormones & Metabolism Explained",
    excerpt: "The connection between hormonal wellness and metabolic function — and lifestyle strategies that support both.",
    content: `<p>Hormones and metabolism are deeply interconnected. Understanding this relationship is helpful for anyone pursuing long-term wellness goals.</p>

<h3>The Hormone-Metabolism Connection</h3>
<p>Hormones such as thyroid, cortisol, insulin, estrogen, and testosterone all influence metabolic function — affecting energy, body composition, and even mood.</p>

<h3>Common Signs of Imbalance</h3>
<p>Many people notice unexplained changes in weight, persistent fatigue, mental fog, mood shifts, disrupted sleep, and decreased motivation. These can be especially common during perimenopause and menopause.</p>

<h3>A Comprehensive Wellness Approach</h3>
<p>At CelluRae, we focus on lifestyle education — nutrition, recovery, sleep, and movement — to support hormonal wellness. Always consult a licensed healthcare provider for medical concerns.</p>`,
    date: "February 20, 2026",
    readTime: "5 min read",
    category: "Education",
  },
];
