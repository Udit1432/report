export const CRIME_CATEGORIES = [
  {
    id: "financial_fraud",
    name: "Financial Cyber Fraud",
    nameHi: "वित्तीय साइबर धोखाधड़ी",
    icon: "CreditCard",
    urgency: "CRITICAL",
    badgeColor: "bg-red-100 text-red-800 border-red-300",
    description: "UPI Scam, Credit Card fraud, Unauthorized Bank Transfer, Investment Scam, Fake Part-time Job",
    goldenHourWarning: "Golden Hour Alert: Call 1930 IMMEDIATELY or contact your bank within 2 hours to freeze the fraudulent transaction and recover funds.",
    legalSections: ["Section 66C & 66D (IT Act 2000)", "Section 318(4) BNS / 420 IPC (Cheating)", "Section 43 IT Act (Unauthorized Access)"],
    requiredEvidence: [
      "Bank Account Statement showing debit",
      "UPI Transaction ID / UTR Number",
      "Screenshots of chat / SMS / WhatsApp",
      "Suspect mobile number & UPI ID",
      "Fake website link or APK name"
    ],
    sampleQuestions: [
      "What was the mode of payment (UPI, Netbanking, Credit/Debit Card, Crypto)?",
      "What is the exact amount lost and transaction date/time?",
      "Do you have the 12-digit UTR/Reference number or beneficiary account details?",
      "How did the scammer contact you (WhatsApp, Telegram, Phone call, SMS)?"
    ]
  },
  {
    id: "harassment_blackmail",
    name: "Harassment, Sextortion & Blackmail",
    nameHi: "उत्पीड़न, सेक्सटॉर्शन और ब्लैकमेल",
    icon: "ShieldAlert",
    urgency: "HIGH",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-300",
    description: "Video call blackmail, morphing photos, cyber stalking, non-consensual image sharing, threatening messages",
    goldenHourWarning: "Safety Warning: DO NOT pay any extortion money. Stop communication immediately and take screenshots with visible timestamps and phone numbers before blocking.",
    legalSections: ["Section 66E IT Act (Privacy Violation)", "Section 67 & 67A IT Act (Obscene Material)", "Section 351 BNS / 506 IPC (Criminal Intimidation)", "Section 78 BNS / 354D IPC (Stalking)"],
    requiredEvidence: [
      "Screenshots of threatening messages with date & time",
      "Caller phone numbers, social handles, or email headers",
      "Original un-morphed photos for comparison",
      "Payment extortion demands proof (if any requested)"
    ],
    sampleQuestions: [
      "On which platform did this occur (WhatsApp, Instagram, Facebook, Dating App)?",
      "What handle, profile link, or phone number was used by the suspect?",
      "Are they demanding money, personal favors, or threatening to leak media?",
      "Have you shared any files or made any payments yet?"
    ]
  },
  {
    id: "identity_theft_hacking",
    name: "Identity Theft & Account Takeover",
    nameHi: "पहचान की चोरी और खाता हैकिंग",
    icon: "UserX",
    urgency: "HIGH",
    badgeColor: "bg-purple-100 text-purple-800 border-purple-300",
    description: "SIM Swap, Instagram/Gmail hacked, Impersonation profile, unauthorized Aadhaar/PAN use",
    goldenHourWarning: "Action Needed: Immediately contact your telecom operator or platform security to freeze/restore access and revoke active sessions.",
    legalSections: ["Section 66C IT Act (Identity Theft)", "Section 66 IT Act (Computer-related offences)", "Section 336 BNS / 419 IPC (Cheating by Personation)"],
    requiredEvidence: [
      "URL of fake/impersonated profile",
      "Security alert emails received from the platform",
      "Telecom customer service reference for SIM swap",
      "Screenshots of posts/messages sent by hacker"
    ],
    sampleQuestions: [
      "Which account was compromised (Email, Social Media, SIM card, Government Portal)?",
      "When did you lose access and what was the recovery email/phone attached?",
      "Is the attacker contacting your friends/contacts asking for money?",
      "Have you already submitted an account recovery request to the platform?"
    ]
  },
  {
    id: "job_investment_scam",
    name: "Job / Task / Crypto Investment Scam",
    nameHi: "नौकरी / टास्क / निवेश घोटाला",
    icon: "Briefcase",
    urgency: "HIGH",
    badgeColor: "bg-blue-100 text-blue-800 border-blue-300",
    description: "Telegram review tasks, Youtube like scam, high return trading bot, fake international employment",
    goldenHourWarning: "Notice: These organized syndicates operate via foreign crypto or mule accounts. Report quickly so beneficiary bank nodal officers can freeze the mule accounts.",
    legalSections: ["Section 66D IT Act", "Section 318 BNS / 420 IPC", "Prize Chits and Money Circulation Schemes Act"],
    requiredEvidence: [
      "Telegram/WhatsApp group chat history and channel links",
      "Deposit receipts and wallet addresses",
      "Offer letter or fake company registration documents provided",
      "List of transaction UTRs and merchant names"
    ],
    sampleQuestions: [
      "How were you lured (Telegram task, YouTube like-and-earn, fake crypto dashboard)?",
      "How much total money did you deposit vs any initial small profit returned?",
      "What are the names of the Telegram handles or groups involved?",
      "Which bank accounts or crypto addresses were provided to deposit funds?"
    ]
  },
  {
    id: "phishing_malware",
    name: "Phishing, Malicious APK & Ransomware",
    nameHi: "फ़िशिंग, दुर्भावनापूर्ण ऐप और रैनसमवेयर",
    icon: "Bug",
    urgency: "CRITICAL",
    badgeColor: "bg-orange-100 text-orange-800 border-orange-300",
    description: "Electricity bill APK, fake lottery link, ransomware encrypted files, banking screen share app (AnyDesk, TeamViewer)",
    goldenHourWarning: "Emergency Step: Turn off Wi-Fi/Mobile Data immediately. If remote access app was installed, uninstall it or factory reset the device after backing up evidence.",
    legalSections: ["Section 43 & 66 IT Act (System Tampering & Malware)", "Section 66F IT Act (Cyber Terrorism if critical infrastructure affected)"],
    requiredEvidence: [
      "APK filename or downloaded file",
      "Phishing SMS / email with the malicious link (URL)",
      "Screenshots of remote access requests",
      "Ransom note text file / bitcoin address (if ransomware)"
    ],
    sampleQuestions: [
      "Did you click an SMS link, download an APK file, or install remote access software (AnyDesk, TeamViewer, RustDesk)?",
      "What message did you receive that prompted you to click the link?",
      "Is your device still displaying unauthorized screen movements or locked files?",
      "Have you disconnected the device from the internet?"
    ]
  },
  {
    id: "ecommerce_matrimonial",
    name: "E-Commerce & Matrimonial Fraud",
    nameHi: "ई-कॉमर्स और वैवाहिक धोखाधड़ी",
    icon: "ShoppingBag",
    urgency: "MEDIUM",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
    description: "Fake Instagram shopping store, OLX army man scam, matrimonial gift parcel customs scam",
    goldenHourWarning: "Preserve evidence: Save all conversation threads, courier tracking URLs, customs letters, and payment gateways used.",
    legalSections: ["Section 66D IT Act", "Section 318 BNS / 420 IPC (Cheating)"],
    requiredEvidence: [
      "Social media handle / website URL of seller",
      "Payment confirmation receipt or gateway order ID",
      "Chat messages promising delivery or customs clearance",
      "Fake receipts/documents sent by the fraudster"
    ],
    sampleQuestions: [
      "What item or service were you purchasing or promised?",
      "What was the fake customs/clearance story given to demand money?",
      "What platform was used for initial contact (OLX, Instagram, Jeevansathi, Shaadi.com)?",
      "What payment method did the scammer request?"
    ]
  }
];

export const INITIAL_COMPLAINT_DATA = {
  // Complainant Details
  complainantName: "",
  complainantPhone: "",
  complainantEmail: "",
  complainantAddress: "",
  complainantCity: "",
  complainantState: "",
  complainantPincode: "",
  idType: "Aadhaar / National ID",
  idNumber: "",

  // Incident Details
  category: "financial_fraud",
  incidentDate: new Date().toISOString().split('T')[0],
  incidentTime: "14:30",
  platform: "WhatsApp / UPI",
  totalLossAmount: "",
  currency: "INR",
  isFinancialLoss: true,

  // Suspect Details
  suspectName: "",
  suspectPhone: "",
  suspectEmail: "",
  suspectUpiId: "",
  suspectBankAccount: "",
  suspectBankIfsc: "",
  suspectWebsite: "",
  suspectSocialHandle: "",

  // Transaction details (multiple)
  transactions: [
    {
      id: "tx-1",
      bankName: "",
      senderAccountOrUpi: "",
      receiverAccountOrUpi: "",
      utrNumber: "",
      amount: "",
      date: new Date().toISOString().split('T')[0]
    }
  ],

  // Narrative / Statement
  incidentDescription: "",
  actionsTakenSoFar: "Informed bank customer support. Blocked the suspect's number.",
  
  // Evidence items
  evidenceFiles: [
    { name: "Bank_Debit_Statement_Nov13.pdf", size: "1.4 MB", type: "application/pdf", category: "Bank Statement", status: "Verified" },
    { name: "WhatsApp_Threat_Chats_Screenshot.png", size: "840 KB", type: "image/png", category: "Chat Screenshot", status: "Verified" }
  ],

  // Legal Jurisdiction
  nearestPoliceStation: "Cyber Crime Police Station, Central District",
  declarationAgreed: true,
};
