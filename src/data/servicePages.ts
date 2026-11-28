export interface ServicePage {
  slug: string;
  title: string;
  headline: string;
  description: string;
  image: string;
  focusAreas: { name: string; desc: string }[];
  benefits: string[];
  content: string;
}

export const servicePages: ServicePage[] = [
  {
    slug: "weight-loss",
    title: "Weight Loss & Metabolic Wellness",
    headline: "Reclaim Your Body with Precision",
    description:
      "Our metabolic wellness program goes beyond calorie counting. Through expert-guided lifestyle protocols, nutrition strategies, and educational support, we help you build sustainable habits that work with your body.",
    image: "weight-loss-transformation",
    focusAreas: [
      {
        name: "Appetite & Satiety Support",
        desc: "Lifestyle and nutrition strategies designed to support your body's natural fullness signals and reduce cravings.",
      },
      {
        name: "Metabolic Optimization",
        desc: "Educational guidance focused on supporting healthy metabolic function through nutrition, movement, and recovery.",
      },
      {
        name: "Personalized Coaching",
        desc: "One-on-one wellness coaching tailored to your goals, lifestyle, and long-term sustainability.",
      },
    ],
    benefits: [
      "Reduced cravings & balanced appetite",
      "Support for healthy fat metabolism",
      "Guidance to support metabolic rate",
      "Sustained energy throughout the day",
      "Personalized lifestyle protocols",
    ],
    content:
      "Weight changes after 35 aren't just about willpower — they reflect biology. Hormonal shifts, metabolic slowdown, and lifestyle factors make traditional approaches less effective. CelluRae's metabolic wellness program addresses these root causes through expert-guided education, nutrition strategies, and personalized lifestyle protocols.",
  },
  {
    slug: "hormonal-balance",
    title: "Hormonal Wellness & Perimenopause Support",
    headline: "Thrive Through Every Transition",
    description:
      "Perimenopause and hormonal changes don't have to mean suffering. Our wellness protocols support balance, ease the transition, and help you feel like yourself again — energized, clear, and confident.",
    image: "hormonal-woman",
    focusAreas: [
      {
        name: "Lifestyle Hormonal Support",
        desc: "Educational guidance on nutrition, sleep, and stress practices that support healthy hormonal signaling.",
      },
      {
        name: "Recovery & Vitality Protocols",
        desc: "Wellness routines designed to support energy, sleep quality, and overall body composition.",
      },
    ],
    benefits: [
      "Support for mood and comfort",
      "Better sleep quality",
      "Restored energy & clarity",
      "Improved body composition",
      "Balanced lifestyle routines",
    ],
    content:
      "As your body transitions through perimenopause and beyond, hormonal fluctuations can affect everything from your mood to your metabolism. CelluRae provides personalized wellness education that works with your body's changing needs, not against them.",
  },
  {
    slug: "skin-hair-radiance",
    title: "Skin, Hair & Radiance",
    headline: "Glow from the Inside Out",
    description:
      "True radiance starts at the cellular level. Our wellness protocols focus on skin health, hair vitality, and recovery using advanced topical formulations and supportive lifestyle routines.",
    image: "skin-hair-radiance",
    focusAreas: [
      {
        name: "Topical Radiance Support",
        desc: "Premium skincare formulations designed to support skin elasticity, hydration, and a healthy glow.",
      },
      {
        name: "Recovery & Repair Protocols",
        desc: "Lifestyle and supplementation guidance to support natural cellular repair, healthy hair, and strong nails.",
      },
    ],
    benefits: [
      "Support for skin elasticity & glow",
      "Healthy, hydrated complexion",
      "Stronger, fuller-looking hair",
      "Support for natural recovery",
      "Daily routines designed for radiance",
    ],
    content:
      "Aging skin and thinning hair often reflect deeper lifestyle and cellular changes. Rather than masking concerns, CelluRae's wellness approach supports your routines from the inside out — through topical formulations, supportive lifestyle guidance, and personalized rituals.",
  },
  {
    slug: "energy-fatigue",
    title: "Energy & Vitality",
    headline: "Recharge Your Vitality",
    description:
      "Persistent fatigue isn't normal — it's a signal. Our wellness protocols address common lifestyle drivers of low energy through nutrition, recovery, and supportive routines designed to help you feel alive again.",
    image: "energy-vitality",
    focusAreas: [
      {
        name: "Cellular Vitality Support",
        desc: "Lifestyle and nutritional guidance focused on supporting healthy cellular energy and recovery.",
      },
      {
        name: "Recovery & Sleep Routines",
        desc: "Personalized routines designed to support restorative sleep, recovery, and sustained daytime energy.",
      },
    ],
    benefits: [
      "Sustained energy all day",
      "Improved mental clarity",
      "Better recovery routines",
      "Support for restful sleep",
      "Reduced everyday fog",
    ],
    content:
      "When fatigue becomes your baseline, life loses its color. CelluRae's energy programs go beyond caffeine and quick fixes — we focus on lifestyle education, recovery practices, and routines designed to support your natural vitality.",
  },
  {
    slug: "sexual-wellness",
    title: "Sexual Wellness & Intimacy",
    headline: "Reconnect with Your Desire",
    description:
      "Sexual wellness is an essential part of overall health. Our discreet, personalized wellness guidance addresses libido, intimacy, and connection through lifestyle, education, and supportive routines.",
    image: "sexual-wellness",
    focusAreas: [
      {
        name: "Intimacy & Connection Coaching",
        desc: "Wellness education focused on supporting natural arousal, confidence, and connection.",
      },
      {
        name: "Lifestyle & Recovery Routines",
        desc: "Personalized lifestyle routines designed to support intimacy, recovery, and overall wellbeing.",
      },
    ],
    benefits: [
      "Support for healthy libido",
      "Greater confidence & connection",
      "Improved intimacy routines",
      "Personalized & discreet guidance",
      "Holistic wellness approach",
    ],
    content:
      "Changes in desire and intimacy are common — and addressable through supportive lifestyle care. CelluRae approaches sexual wellness as a vital component of overall wellbeing, using education, coaching, and personalized routines to support your natural responses.",
  },
  {
    slug: "cognitive-clarity",
    title: "Cognitive Clarity & Focus",
    headline: "Sharpen Your Mind",
    description:
      "Brain fog, forgetfulness, and mental fatigue are not inevitable. Our cognitive wellness protocols use education, nutrition, and lifestyle strategies to support focus, memory, and mental sharpness.",
    image: "cognitive-clarity",
    focusAreas: [
      {
        name: "Focus & Clarity Routines",
        desc: "Lifestyle and nutrition strategies designed to support cognitive function and mental clarity.",
      },
      {
        name: "Calm Performance Practices",
        desc: "Practices that promote calm focus, balanced energy, and steady mental performance.",
      },
    ],
    benefits: [
      "Sharper focus & concentration",
      "Support for memory recall",
      "Reduced everyday mental fog",
      "Calm, clear mental state",
      "Support for cognitive resilience",
    ],
    content:
      "Your mind deserves the same intentional care as your body. CelluRae's cognitive wellness programs use lifestyle education, nutrition, and routine design to support mental performance and the clarity you need.",
  },
  {
    slug: "longevity-cellular-health",
    title: "Longevity & Cellular Wellness",
    headline: "Age on Your Own Terms",
    description:
      "True longevity isn't about looking younger — it's about feeling stronger, longer. Our cellular wellness protocols focus on lifestyle, recovery, and education designed to support healthy aging.",
    image: "longevity-cellular",
    focusAreas: [
      {
        name: "Cellular Wellness Education",
        desc: "Education on lifestyle factors that support cellular health, recovery, and healthy aging.",
      },
      {
        name: "Recovery & Resilience Routines",
        desc: "Daily routines designed to support recovery, resilience, and long-term vitality.",
      },
      {
        name: "Long-Term Wellness Coaching",
        desc: "Ongoing coaching focused on the lifestyle habits that support healthy aging over time.",
      },
    ],
    benefits: [
      "Support for healthy aging",
      "Daily recovery routines",
      "Resilience-focused lifestyle",
      "Holistic wellness habits",
      "Long-term vitality support",
    ],
    content:
      "Aging happens at the cellular level — and lifestyle plays a central role. CelluRae's longevity programs combine education, coaching, and daily routines designed to support healthy aging and long-term vitality.",
  },
];
