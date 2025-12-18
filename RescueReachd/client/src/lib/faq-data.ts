export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
}

export const faqData: FAQItem[] = [
  {
    id: "1",
    question: "How do I report an emergency?",
    answer: "Click 'I need Assistance' on the home page, share your location, and describe your emergency. Our system will immediately notify nearby emergency responders.",
    keywords: ["report", "emergency", "help", "assistance", "911"]
  },
  {
    id: "2",
    question: "How do I share my location?",
    answer: "When you open the emergency form, you'll be prompted to allow location access. Click 'Allow' to share your GPS coordinates with responders.",
    keywords: ["location", "GPS", "coordinates", "where", "find me"]
  },
  {
    id: "3",
    question: "What should I include in my emergency report?",
    answer: "Include your location, type of emergency (medical, fire, police, etc.), number of people involved, and a brief description of what happened.",
    keywords: ["report", "information", "details", "what to include", "emergency type"]
  },
  {
    id: "4",
    question: "How fast will responders arrive?",
    answer: "Response time depends on your location and nearest responder availability. Our system prioritizes calls and notifies the closest available units immediately.",
    keywords: ["time", "arrive", "response time", "how long", "ETA"]
  },
  {
    id: "5",
    question: "Can I notify my family when I report an emergency?",
    answer: "Yes! You can add emergency contacts before or during your report. They'll be notified about your situation and location.",
    keywords: ["family", "contacts", "notify", "emergency contact", "call family"]
  },
  {
    id: "6",
    question: "What if I don't want to share my exact location?",
    answer: "We strongly recommend sharing your location for faster emergency response. However, you can describe your location if GPS is unavailable.",
    keywords: ["privacy", "location", "share", "exact", "approximate"]
  },
  {
    id: "7",
    question: "Is my personal information safe?",
    answer: "Your data is encrypted and only shared with authorized emergency responders. We comply with all privacy regulations.",
    keywords: ["privacy", "safe", "security", "data", "protected"]
  },
  {
    id: "8",
    question: "Can I use this app without internet?",
    answer: "You need internet to report emergencies through our app. For emergencies without internet, please call 911 directly.",
    keywords: ["internet", "offline", "wifi", "connection", "no service"]
  },
  {
    id: "9",
    question: "What emergencies can I report?",
    answer: "You can report medical emergencies, fires, accidents, crimes, and other urgent situations requiring immediate assistance.",
    keywords: ["types", "medical", "fire", "accident", "crime"]
  },
  {
    id: "10",
    question: "How do I access the responder dashboard?",
    answer: "Click 'Emergency Personnel' on the home page. Log in with your responder credentials to access the incident management dashboard.",
    keywords: ["dashboard", "responder", "personnel", "login", "access"]
  },
  {
    id: "11",
    question: "What can responders see in the dashboard?",
    answer: "Responders can view active incidents, caller locations, emergency type, caller information, and status updates in real-time.",
    keywords: ["dashboard", "see", "view", "information", "incidents"]
  },
  {
    id: "12",
    question: "How do I update an incident status?",
    answer: "In the responder dashboard, click on an incident and use the status dropdown to update it (responding, on-scene, resolved, etc.).",
    keywords: ["status", "update", "incident", "responding", "resolved"]
  },
  {
    id: "13",
    question: "Can multiple responders work on one incident?",
    answer: "Yes, our system allows multiple units to be assigned to the same incident for coordinated response.",
    keywords: ["multiple", "team", "units", "together", "coordinate"]
  },
  {
    id: "14",
    question: "How do I dispatch units to an emergency?",
    answer: "In the dashboard, select an incident and click 'Dispatch' to assign nearby available units to the emergency.",
    keywords: ["dispatch", "assign", "send", "units", "units"]
  },
  {
    id: "15",
    question: "What if I make a false emergency report?",
    answer: "False reports waste emergency resources and are illegal. Only report genuine emergencies. Misuse can result in legal consequences.",
    keywords: ["false", "prank", "fake", "hoax", "legal"]
  },
  {
    id: "16",
    question: "Is there a cost to use RescueReach?",
    answer: "RescueReach is a free emergency response system funded by community partnerships and government support.",
    keywords: ["cost", "free", "price", "payment", "fee"]
  },
  {
    id: "17",
    question: "How do I cancel an emergency report?",
    answer: "If you need to cancel, contact your assigned responder immediately or call them directly to confirm the situation.",
    keywords: ["cancel", "stop", "revoke", "take back", "false alarm"]
  },
  {
    id: "18",
    question: "What languages does RescueReach support?",
    answer: "Currently, RescueReach supports English. Multi-language support is being developed.",
    keywords: ["language", "english", "spanish", "translate", "multilingual"]
  },
  {
    id: "19",
    question: "How can I provide feedback about RescueReach?",
    answer: "You can submit feedback through the Help section after your emergency is resolved or use our feedback form on the website.",
    keywords: ["feedback", "suggestion", "comment", "improve", "report"]
  },
  {
    id: "20",
    question: "What should I do while waiting for responders?",
    answer: "Follow any instructions given by our operators. If trained in first aid, begin CPR or basic assistance. Keep the area safe.",
    keywords: ["wait", "while waiting", "do", "first aid", "help"]
  },
  {
    id: "21",
    question: "Can I track the responder's arrival in real-time?",
    answer: "Yes, once responders are dispatched, you can see their location and estimated arrival time on the map.",
    keywords: ["track", "map", "arrival", "real-time", "see responder"]
  },
  {
    id: "22",
    question: "What if I'm in a remote area without GPS signal?",
    answer: "Describe your location as accurately as possible using landmarks, addresses, or nearby intersections. Our system will guide responders.",
    keywords: ["remote", "GPS", "signal", "rural", "no signal"]
  },
  {
    id: "23",
    question: "Do responders get real-time updates from me?",
    answer: "Yes, you can send messages and updates to responders through the app during the emergency.",
    keywords: ["message", "update", "communicate", "responder", "chat"]
  },
  {
    id: "24",
    question: "How is responder information protected?",
    answer: "Responder details are only shown to other authorized responders and emergency coordinators for security reasons.",
    keywords: ["responder", "privacy", "protected", "security", "information"]
  },
  {
    id: "25",
    question: "Can I request a specific responder?",
    answer: "The system automatically assigns the nearest available responder. You cannot request specific individuals for fairness and efficiency.",
    keywords: ["request", "specific", "choose", "prefer", "assign"]
  },
  {
    id: "26",
    question: "What happens if no responders are available?",
    answer: "Our system will queue your request and alert you of the wait time. It will continue to dispatch the nearest available responders.",
    keywords: ["available", "waiting", "queue", "delay", "no one"]
  },
  {
    id: "27",
    question: "How do I report a responder issue?",
    answer: "After the emergency, you can file a complaint through the feedback form with details about your experience.",
    keywords: ["complain", "issue", "problem", "report", "complaint"]
  },
  {
    id: "28",
    question: "Is the app available 24/7?",
    answer: "Yes, RescueReach is available 24 hours a day, 7 days a week, 365 days a year for emergency reporting.",
    keywords: ["24/7", "always", "available", "hours", "when"]
  },
  {
    id: "29",
    question: "What do I do if the app crashes during an emergency?",
    answer: "If the app fails, immediately call 911 directly. Always have a traditional phone available as a backup.",
    keywords: ["crash", "crash", "app fails", "broken", "emergency"]
  },
  {
    id: "30",
    question: "Can I use RescueReach on my tablet or computer?",
    answer: "RescueReach is optimized for smartphones but can be accessed through web browsers on other devices.",
    keywords: ["tablet", "computer", "device", "web", "browser"]
  },
  {
    id: "31",
    question: "How do I update the RescueReach app?",
    answer: "Updates are available in your app store (Apple App Store or Google Play). Enable automatic updates for the latest security patches.",
    keywords: ["update", "version", "app store", "new version", "download"]
  },
  {
    id: "32",
    question: "What is the minimum phone requirement for RescueReach?",
    answer: "RescueReach works on iOS 12+ and Android 8+. Most modern smartphones are compatible.",
    keywords: ["requirement", "phone", "iOS", "Android", "compatible"]
  },
  {
    id: "33",
    question: "Can I use RescueReach internationally?",
    answer: "RescueReach is currently available in select regions. Check availability in your country on our website.",
    keywords: ["international", "country", "region", "other", "available"]
  },
  {
    id: "34",
    question: "How long is my emergency history kept?",
    answer: "Emergency records are kept for legal and operational purposes. You can request your data deletion through privacy settings.",
    keywords: ["history", "records", "kept", "delete", "data"]
  },
  {
    id: "35",
    question: "What if I have a medical allergy I need to report?",
    answer: "Include critical medical information in your emergency report. Responders will see this in their dashboard.",
    keywords: ["allergy", "medical", "medication", "condition", "health"]
  },
  {
    id: "36",
    question: "How do children use RescueReach?",
    answer: "Children can report emergencies, but parental consent is required for account registration.",
    keywords: ["children", "kids", "minor", "parent", "young"]
  },
  {
    id: "37",
    question: "What training do responders receive?",
    answer: "All responders are professionally trained and certified. The system provides them with call details and prioritization.",
    keywords: ["training", "responder", "certified", "professional", "qualification"]
  },
  {
    id: "38",
    question: "Can I test the emergency system?",
    answer: "For testing, use your responder dashboard (if authorized) rather than the user report system to avoid alerting actual responders.",
    keywords: ["test", "demo", "practice", "trial", "simulate"]
  },
  {
    id: "39",
    question: "How does RescueReach prioritize emergencies?",
    answer: "Critical emergencies are prioritized based on severity level. All emergency types are responded to in order of urgency.",
    keywords: ["priority", "urgent", "critical", "level", "important"]
  },
  {
    id: "40",
    question: "What if I'm deaf or hard of hearing?",
    answer: "RescueReach supports text-based communication and TTY relay services for accessibility.",
    keywords: ["deaf", "hearing", "accessibility", "text", "communicate"]
  },
  {
    id: "41",
    question: "How is RescueReach funded?",
    answer: "RescueReach is funded through government grants, community partnerships, and donations.",
    keywords: ["funded", "funding", "money", "nonprofit", "support"]
  },
  {
    id: "42",
    question: "Can I volunteer with RescueReach?",
    answer: "Yes! Visit our website to learn about volunteer opportunities in your community.",
    keywords: ["volunteer", "help", "join", "participate", "community"]
  },
  {
    id: "43",
    question: "What should I do if I witness an emergency?",
    answer: "Call or use RescueReach to report the emergency with as many details as possible about location and situation.",
    keywords: ["witness", "see", "observe", "accident", "incident"]
  },
  {
    id: "44",
    question: "How are responders' locations kept safe?",
    answer: "Responder locations are encrypted and only visible to other authorized responders during active incidents.",
    keywords: ["location", "responder", "safe", "encrypted", "security"]
  },
  {
    id: "45",
    question: "Can I get a copy of my emergency report?",
    answer: "Yes, you can request a copy of your emergency report through the account settings after resolution.",
    keywords: ["copy", "report", "document", "record", "download"]
  },
  {
    id: "46",
    question: "What if someone else is using my phone in an emergency?",
    answer: "Any person can use RescueReach to report an emergency. Responders will go to the reported location regardless.",
    keywords: ["someone else", "other person", "phone", "use", "borrow"]
  },
  {
    id: "47",
    question: "How can I improve my emergency report accuracy?",
    answer: "Provide clear descriptions, confirm your location, include the number of people, and stay on the line if possible.",
    keywords: ["accurate", "improve", "better", "clear", "describe"]
  },
  {
    id: "48",
    question: "What is the difference between emergency and non-emergency reporting?",
    answer: "Emergencies get immediate priority dispatch. Non-emergency situations should be reported to local police non-emergency lines.",
    keywords: ["emergency", "non-emergency", "difference", "urgent", "serious"]
  },
  {
    id: "49",
    question: "How do I report a hazardous situation that isn't an emergency?",
    answer: "Use non-emergency lines for hazards. RescueReach is for immediate life-threatening or time-sensitive situations.",
    keywords: ["hazard", "danger", "non-emergency", "risk", "safety"]
  },
  {
    id: "50",
    question: "Who do I contact for general questions about RescueReach?",
    answer: "Visit our website, call our support line, or email support@rescuereach.com for general inquiries.",
    keywords: ["contact", "support", "help", "question", "inquiries"]
  }
];
