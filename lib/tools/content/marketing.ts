import type { Tool } from "../types";

const d = "2026-12-19";
const expanded = "2026-12-21";

export const marketingTools: Tool[] = [
  {
    slug: "upi-qr-code-generator",
    category: "marketing",
    name: "UPI QR code generator",
    title: "UPI QR Code Generator: Free Payment QR | TeamShastra",
    metaDescription:
      "Make a UPI payment QR code for your shop, invoice or technician: any UPI ID, fixed or open amount, note. Download PNG or print. Free, made in your browser.",
    h1: "Free UPI QR code generator",
    intro:
      "Turn your UPI ID into a QR code customers can scan with any UPI app. Add an amount and note for a specific bill, or leave them blank for a counter QR.",
    card: "QR for any UPI ID, with an optional amount and note.",
    steps: [
      "Type your UPI ID and the name customers should see.",
      "Add an amount and note for one bill, or leave them blank.",
      "Scan it with your own phone to check the name.",
      "Download the PNG or print the card for your counter or van."
    ],
    sections: [
      {
        heading: "Fixed-amount QR on every bill",
        paragraphs: [
          "Customers pay faster when they don't have to type. Put a QR with the exact amount and invoice number on the bill or send it on WhatsApp, and the payment arrives with the invoice number in the note, which makes matching easy.",
          "For a shop counter or a technician's van, make one QR without an amount so it works for every customer."
        ]
      },
      {
        heading: "Is it safe?",
        paragraphs: [
          "The QR holds a standard UPI payment link with your UPI ID. Money goes from the customer's bank to yours. TeamShastra never sees or handles it, and the QR is drawn in your browser without sending your UPI ID anywhere. We keep only your business name and phone, so our team can tell you about TeamShastra."
        ]
      }
    ],
    faqs: [
      {
        question: "Will this QR work with Google Pay, PhonePe and Paytm?",
        answer: "Yes. It uses the standard UPI link format, which every UPI app reads."
      },
      {
        question: "Does the QR expire?",
        answer: "No. It works as long as your UPI ID is active."
      },
      {
        question: "Can I use a personal UPI ID?",
        answer: "Yes, but some apps limit payments to personal IDs from QR codes. A merchant or business UPI ID from your bank avoids that and looks better to customers."
      }
    ],
    app: "When a UPI payment comes in, record it against the invoice in TeamShastra. Part payments, pending amounts and who still owes you stay up to date for the whole team.",
    feature: "gst-billing-invoice",
    relatedGuides: ["collect-payments-faster-service-business", "gst-on-unpaid-invoices", "manage-business-expenses"],
    relatedTools: ["payment-reminder-message-templates", "payment-receipt-generator", "gst-invoice-generator"],
    datePublished: d,
    dateModified: d
  },
  {
    slug: "google-review-qr-code-generator",
    category: "marketing",
    name: "Google review QR poster",
    title: "Google Review QR Code Generator & Poster | TeamShastra",
    metaDescription:
      "Make a QR code that opens your Google review page, and a printable 'Review us' poster for your shop, van or invoice. Free, no sign-up, download PNG.",
    h1: "Google review QR code and poster generator",
    intro:
      "Paste your Google review link and get a QR code plus a ready-to-print poster. Customers scan it and land straight on the stars.",
    card: "QR and printable poster that opens your Google review page.",
    steps: [
      "In your Google Business Profile, choose \"Ask for reviews\" and copy the link.",
      "Paste the link and add your business name and a headline.",
      "Pick a colour.",
      "Download the QR as a PNG or print the poster."
    ],
    sections: [
      {
        heading: "Where to put the QR",
        list: [
          "At the shop counter and on the door",
          "On the back of your visiting card",
          "On every invoice and service report",
          "On a card the technician hands over after the job",
          "In the WhatsApp message with the bill"
        ]
      },
      {
        heading: "Ask at the right moment",
        paragraphs: [
          "The best time to ask is just after the job works and the customer is happy: the AC is cold, the cameras are on the phone. A QR in the technician's hand makes it a 30-second job. Don't offer discounts for reviews; Google's rules don't allow paid reviews."
        ]
      }
    ],
    faqs: [
      {
        question: "Where do I find my Google review link?",
        answer: "Open your Google Business Profile on Google Search or Maps, choose \"Ask for reviews\" or \"Get more reviews\", and copy the link it shows."
      },
      {
        question: "Can I print the poster at a shop?",
        answer: "Yes. Save it as a PDF and print on A4 or A5. Laminate it for the counter."
      },
      {
        question: "Does the QR stop working if my link changes?",
        answer: "The QR opens whatever link you put in. If you change your business profile, make a new QR with the new link."
      },
      {
        question: "How big should the QR be on a poster?",
        answer: "At least 4 cm across on a counter or door, so a phone reads it from arm's length. On a van, print it around 15 cm wide and test it from two steps away."
      }
    ],
    app: "TeamShastra's customer portal and WhatsApp service reports keep customers in the loop after the job, which is when happy customers are most likely to leave a review.",
    feature: "customer-portal",
    relatedGuides: ["get-google-reviews-service-business", "get-more-customers-for-service-business", "service-report-format"],
    relatedTools: ["visiting-card-generator", "whatsapp-link-generator", "service-report-generator"],
    datePublished: d,
    dateModified: expanded
  },
  {
    slug: "whatsapp-link-generator",
    category: "marketing",
    name: "WhatsApp link generator",
    title: "WhatsApp Link Generator: Click to Chat Link | TeamShastra",
    metaDescription:
      "Make a wa.me click-to-chat link for your business with a ready message, for Instagram, Google profile, website and ads. Copy the link or HTML button.",
    h1: "WhatsApp link generator",
    intro:
      "Make a link that opens a WhatsApp chat with you and a message already typed, like \"Hi, I want to book a service visit.\" Put it anywhere customers find you.",
    card: "Click-to-chat wa.me link with a pre-filled message.",
    steps: [
      "Type your WhatsApp number. 10-digit Indian numbers get +91 added.",
      "Write the first message a customer should send.",
      "Copy the link, or the HTML button for your website.",
      "Test it once on your phone."
    ],
    sections: [
      {
        heading: "Where to use the link",
        list: [
          "Instagram and Facebook bio",
          "Google Business Profile website or booking link",
          "Your website's contact button",
          "Ads and OLX or JustDial listings",
          "Email signature and SMS to old customers"
        ]
      },
      {
        heading: "Write the message for your team",
        paragraphs: [
          "A pre-filled message tells you where the customer came from and what they want. \"Hi, I saw your Instagram, I need AC service\" is easier to answer than \"hi\". Use a different message for each place you share the link, and you will know which one brings work."
        ]
      },
      {
        heading: "Keep the message short",
        paragraphs: [
          "Two lines is enough. On a small phone the customer sees only the start before tapping send, so put the job first: \"Hi, I need RO service in Wakad.\" Change the message in the tool, not by hand inside the link, or a stray & will cut it off."
        ],
        link: {
          text: "When a chat becomes a booking, save the customer once in customer management, so the next call starts with their address and machine details.",
          label: "customer management",
          href: "/features/customer-management"
        }
      }
    ],
    faqs: [
      {
        question: "Do I need WhatsApp Business for this?",
        answer: "No. The link works with normal WhatsApp and WhatsApp Business."
      },
      {
        question: "Does the customer need to save my number?",
        answer: "No. The link opens a chat directly."
      },
      {
        question: "Is the link permanent?",
        answer: "Yes. It works as long as the number has WhatsApp."
      },
      {
        question: "Can I make separate links for each branch?",
        answer: "Yes. Make one link per WhatsApp number. A Pune office and a Nashik office can each have their own link and message, like \"Hi, I need AC service in Nashik\", so the right person replies first."
      },
      {
        question: "Why does it open WhatsApp Web on a laptop?",
        answer: "On a computer, wa.me opens WhatsApp Web or the desktop app. On a phone, it opens the app."
      }
    ],
    app: "Once the chat turns into a booking, create the job in TeamShastra, assign a technician, and send the quotation, invoice and service report back on WhatsApp from the app.",
    feature: "job-work-order-management",
    relatedGuides: ["get-more-customers-for-service-business", "get-google-reviews-service-business", "reduce-missed-visits-service-business"],
    relatedTools: ["google-review-qr-code-generator", "payment-reminder-message-templates", "visiting-card-generator"],
    datePublished: d,
    dateModified: expanded
  },
  {
    slug: "payment-reminder-message-templates",
    category: "marketing",
    name: "Payment reminder messages",
    title: "Payment Reminder Messages for WhatsApp | TeamShastra",
    metaDescription:
      "Ready payment reminder messages for customers: friendly, firm and final, in English and Hindi, with invoice, amount and UPI filled in. Copy or send.",
    h1: "Payment reminder messages for WhatsApp",
    intro:
      "Fill in the customer, invoice and amount once, and get three polite reminders to send at the right time, in English or Hindi.",
    card: "Friendly, firm and final reminders in English or Hindi.",
    steps: [
      "Add your business name and UPI ID once.",
      "Enter the customer, invoice number, amount and due date.",
      "Pick English or Hindi.",
      "Copy a message or press \"Send on WhatsApp\"."
    ],
    sections: [
      {
        heading: "When to send which message",
        list: [
          "Friendly: on the due date or a day after",
          "Firm: about a week late, asking for a date",
          "Final: after two reminders, with what happens next",
          "Call the customer between the firm and final messages"
        ]
      },
      {
        heading: "Make paying easy",
        paragraphs: [
          "Every reminder carries the invoice number, the exact amount and your UPI ID, so the customer can pay from the message itself. Add a UPI QR with the amount for even fewer excuses. And ask for an advance on the next job if the same customer pays late twice."
        ]
      },
      {
        heading: "Example timeline for one late bill",
        paragraphs: [
          "An AC repair bill of ₹12,400 was due on 5 March. Send the friendly message that morning and the firm one on 12 March, asking for a date. Call on 15 March. Send the final message on 19 March only if the call failed. Never send one after 9 pm: a late-night reminder reads like a threat."
        ],
        link: {
          text: "If the customer says \"I sent it on UPI\", check the payments recorded in your bank and cash accounts before the next reminder.",
          label: "bank and cash accounts",
          href: "/features/staff-cash-bank-accounts"
        }
      }
    ],
    faqs: [
      {
        question: "Is it rude to send payment reminders?",
        answer: "Not if they are polite and on time. Most late payers simply forgot. A friendly message on the due date gets most bills paid."
      },
      {
        question: "Can I send these by SMS?",
        answer: "Yes. Copy the text and paste it into SMS or email."
      },
      {
        question: "What if the customer still doesn't pay?",
        answer: "Stop new work on credit, talk to them, and keep written records of the invoice and reminders. For large amounts, take advice on legal options."
      },
      {
        question: "How do I remind a housing society that pays late?",
        answer: "Message the treasurer or secretary, not the guard. Many societies pay after the monthly committee meeting, so send the firm reminder two days before it."
      }
    ],
    app: "TeamShastra lists pending collections customer by customer, records part payments, and shares the invoice PDF on WhatsApp, so you always know who to remind and for how much.",
    feature: "gst-billing-invoice",
    relatedGuides: ["collect-payments-faster-service-business", "gst-on-unpaid-invoices", "manage-business-expenses"],
    relatedTools: ["upi-qr-code-generator", "payment-receipt-generator", "whatsapp-link-generator"],
    datePublished: d,
    dateModified: expanded
  },
  {
    slug: "business-name-generator",
    category: "marketing",
    name: "Business name generator",
    title: "Business Name Generator for Service Firms | TeamShastra",
    metaDescription:
      "Get name ideas for your AC, CCTV, RO, electrical or repair business from your trade and city. Copy names you like and check them before you register.",
    h1: "Business name generator for service businesses",
    intro:
      "Type what you do and your city, and get name ideas in the styles Indian service businesses use. Press \"Show more names\" for a fresh list.",
    card: "Name ideas for AC, CCTV, RO, electrical and repair businesses.",
    steps: [
      "Type your trade in one or two words, such as CCTV or RO.",
      "Add your city if you want local names.",
      "Copy the names you like, or press \"Show more names\".",
      "Check the shortlist on Google Maps, the trademark register and domain sites."
    ],
    sections: [
      {
        heading: "What makes a good service business name",
        list: [
          "Says what you do: customers search \"AC repair\", not clever words",
          "Easy to say on the phone and spell in WhatsApp",
          "Short enough for a van and a visiting card",
          "Not too close to a competitor in your city",
          "Leaves room to grow if you add new services"
        ]
      },
      {
        heading: "Check before you print",
        paragraphs: [
          "Search the name on Google Maps in your city, on the trademark registry's public search, and on domain sites. If you will register a company or LLP, the name also has to pass the MCA name check. Do this before you order boards and uniforms."
        ]
      }
    ],
    faqs: [
      {
        question: "Should my city be in the business name?",
        answer: "It helps local search and trust, but limits you if you expand. Many firms use the city in their Google profile and ads instead."
      },
      {
        question: "Can I trademark a name with \"AC Service\" in it?",
        answer: "Common words like \"AC Service\" cannot be owned on their own. A distinctive part, like a made-up word, is easier to protect."
      },
      {
        question: "Are these names free to use?",
        answer: "The list is made from common words. Check that nobody else is using or has registered a name before you adopt it."
      }
    ],
    app: "Once the name is picked, set up your company in TeamShastra with your logo and GSTIN, and every quotation, invoice and service report goes out with your brand on it.",
    feature: "multi-company-management",
    relatedGuides: ["start-ac-service-business", "start-cctv-installation-business", "start-electrical-contracting-business"],
    relatedTools: ["visiting-card-generator", "letterhead-generator", "whatsapp-link-generator"],
    datePublished: d,
    dateModified: d
  }
];
