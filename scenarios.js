const healthScenarios = [

    {
        keywords: [
            "dengue",
            "dengue symptoms",
            "डेंगू"
        ],

        title: "Dengue awareness",

        risk: "general",

        riskText: "General Awareness",

        icon: "🟢",

        question:
            "What are the common symptoms of dengue?",

        answer:
            "Dengue can cause high fever and may be accompanied by headache, pain behind the eyes, muscle or joint pain, nausea or vomiting, and rash. Symptoms can overlap with other illnesses, so this information should not be treated as a diagnosis.",

        why: [
            "The question is asking for general health information.",
            "The system does not identify dengue from symptoms alone.",
            "Verified public-health guidance is used for awareness."
        ],

        sources: [
            {
                name: "World Health Organization",
                title: "Dengue and severe dengue",
                type: "Official health guidance",
                url: "https://www.who.int/news-room/questions-and-answers/item/dengue-and-severe-dengue"
            }
        ]
    },


    {
        keywords: [
            "3 days",
            "three days",
            "fever",
            "bukhar",
            "बुखार",
            "body pain"
        ],

        title: "Persistent fever",

        risk: "moderate",

        riskText: "Consultation Recommended",

        icon: "🟡",

        question:
            "I have had fever and body pain for 3 days.",

        answer:
            "Fever with body pain can occur with several different illnesses. Because the symptoms have continued for several days, consider speaking with a qualified healthcare professional, especially if symptoms are worsening or new warning signs appear.",

        why: [
            "The user reported fever.",
            "The user reported body pain.",
            "The symptoms have continued for several days.",
            "Symptoms alone are not enough to establish a diagnosis."
        ],

        sources: [
            {
                name: "World Health Organization",
                title: "Dengue and severe dengue",
                type: "Public health guidance",
                url: "https://www.who.int/news-room/questions-and-answers/item/dengue-and-severe-dengue"
            }
        ]
    },


    {
        keywords: [
            "chest pain",
            "breathing",
            "breath",
            "saans",
            "सीने में दर्द",
            "सांस"
        ],

        title: "Potential urgent symptoms",

        risk: "urgent",

        riskText: "Urgent Attention",

        icon: "🔴",

        question:
            "I have chest pain and difficulty breathing.",

        answer:
            "Chest pain together with difficulty breathing can be a serious warning sign. This prototype cannot determine the cause. Please seek urgent medical evaluation rather than relying on an AI response.",

        why: [
            "Chest pain was detected.",
            "Difficulty breathing was detected.",
            "These symptoms can require time-sensitive assessment.",
            "The system therefore prioritizes safety over providing a speculative diagnosis."
        ],

        sources: [
            {
                name: "World Health Organization",
                title: "Cardiovascular diseases",
                type: "Official health information",
                url: "https://www.who.int/health-topics/cardiovascular-diseases"
            },

            {
                name: "WHO Basic Emergency Care",
                title: "Basic Emergency Care",
                type: "Emergency-care guidance",
                url: "https://www.who.int/teams/integrated-health-services/clinical-services-and-systems/emergency-and-critical-care/bec"
            }
        ]
    },


    {
        keywords: [
            "antibiotic",
            "antibiotics",
            "viral fever",
            "antibiotics viral",
            "एंटीबायोटिक"
        ],

        title: "Health myth check",

        risk: "general",

        riskText: "Myth Check",

        icon: "🔎",

        question:
            "Are antibiotics useful for viral fever?",

        answer:
            "Antibiotics should not be treated as a general solution for every fever. The cause of an illness needs to be assessed by a qualified healthcare professional before deciding whether an antibiotic is appropriate.",

        why: [
            "The question involves medication advice.",
            "The system avoids recommending unnecessary medication.",
            "A healthcare professional should determine the appropriate treatment."
        ],

        sources: [
            {
                name: "SwasthyaSathi Safety Engine",
                title: "Medication-safety principle",
                type: "Prototype safety rule",
                url: "#"
            }
        ]
    },


    {
        keywords: [
            "prevent",
            "prevention",
            "mosquito",
            "mosquitoes",
            "machhar",
            "बचाव",
            "मच्छर"
        ],

        title: "Mosquito-borne disease prevention",

        risk: "general",

        riskText: "Prevention Guidance",

        icon: "🛡️",

        question:
            "How can I prevent mosquito-borne diseases?",

        answer:
            "Reducing mosquito exposure and removing places where mosquitoes can breed are important prevention measures. Use appropriate physical barriers and reduce standing water around homes. Follow local public-health advice during outbreaks.",

        why: [
            "The question is preventive rather than diagnostic.",
            "The response focuses on public-health prevention.",
            "Local advisories can provide more specific recommendations."
        ],

        sources: [
            {
                name: "World Health Organization",
                title: "Public health advice on mosquito-borne diseases",
                type: "Official public-health advice",
                url: "https://www.who.int/europe/news-room/questions-and-answers/item/public-health-advice-on-mosquito-borne-diseases"
            }
        ]
    }

];