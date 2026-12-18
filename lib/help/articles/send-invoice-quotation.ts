import type { HelpArticle } from "../types";

const published = "2026-12-19";

/** Source of truth: fieldflow docs/help/en/send-invoice-quotation-to-customer.md. Keep in sync. */
export const sendInvoiceQuotationArticle: HelpArticle = {
  slug: "send-invoice-quotation-to-customer",
  lang: "en",
  title: "Send an invoice or quotation to your customer | TeamShastra Help",
  metaDescription:
    "How to send an invoice, quotation or proforma to a customer as a PDF on WhatsApp from TeamShastra, or share it through another app.",
  h1: "Send an invoice or quotation to your customer",
  summary:
    "TeamShastra lets you send a quotation, invoice or proforma to a customer as a PDF. Send to customer goes straight to WhatsApp. Preview and Share lets you check the PDF first, then send it through any app on your phone.",
  whoCanUse: "Managers and owners, and anyone who can open quotations and invoices in your company.",
  datePublished: published,
  dateModified: published,
  relatedArticles: [],
  sections: [
    {
      id: "two-ways",
      heading: "Two ways to send a document",
      paragraphs: [
        "Send to customer sends the PDF straight to the customer on WhatsApp, to the mobile number saved for that customer.",
        "Preview and Share opens the PDF on the screen first, so you can check it. Then you share it through any app on the phone, such as WhatsApp, WhatsApp Business, Email, or another messaging app."
      ]
    },
    {
      id: "before-you-send",
      heading: "Before you send",
      paragraphs: [
        "Save the customer's mobile number in the customer's details. Send to customer uses that number. If there is no number, TeamShastra asks you to add one, or to share the PDF another way.",
        "To send through WhatsApp, the phone needs WhatsApp or WhatsApp Business installed.",
        "The web app cannot open WhatsApp directly the way a phone does. On the web app, the PDF is downloaded to your computer, and you attach it in the app you want to send it from."
      ]
    },
    {
      id: "send-to-customer",
      heading: "Send to customer (WhatsApp)",
      ordered: true,
      list: [
        "Open the quotation, invoice, or proforma.",
        "Tap Send to customer.",
        "TeamShastra opens WhatsApp with the PDF attached and the customer selected.",
        "Check the message and tap Send in WhatsApp."
      ],
      paragraphs: ["On iPhone, the app first asks you to choose WhatsApp, and then to pick the customer."]
    },
    {
      id: "preview-and-share",
      heading: "Preview and Share (any app)",
      ordered: true,
      list: [
        "Open the quotation, invoice, or proforma.",
        "Tap Preview. The PDF opens on the screen.",
        "Check the details on the PDF.",
        "Tap Share.",
        "Choose the app you want, for example WhatsApp, WhatsApp Business, Email, or another messaging app."
      ],
      paragraphs: [
        "On the web app, tapping Share downloads the PDF. Open the app you want to send it from, attach the downloaded file, and send it."
      ]
    },
    {
      id: "messages",
      heading: "Messages you may see",
      table: {
        caption: "What each message means and what to do",
        head: ["Message on the screen", "What it means", "What to do"],
        rows: [
          [
            "No mobile number saved for [customer name]. Add a number to send on WhatsApp.",
            "The customer record has no mobile number.",
            "Tap Add number, enter the number, and try again. Or tap Share another way."
          ],
          [
            "The mobile number for [customer name] doesn't look valid.",
            "The saved number is not a valid mobile number.",
            "Open the customer record, correct the number, and send again."
          ],
          [
            "WhatsApp isn't installed on this phone.",
            "WhatsApp is not on this phone.",
            "Install WhatsApp, or tap Share another way."
          ],
          [
            "This PDF is too large to send on WhatsApp.",
            "The PDF is larger than WhatsApp allows.",
            "Share the PDF another way, such as Email, from Preview and Share."
          ],
          [
            "Could not attach the PDF. Please try again.",
            "TeamShastra could not prepare the PDF to send.",
            "Try again. If it keeps failing, contact TeamShastra support."
          ],
          [
            "PDF downloaded. Attach it in the app you want to share with.",
            "You used the web app. The file is on your computer.",
            "Open your messaging or email app and attach the downloaded PDF."
          ]
        ]
      }
    },
    {
      id: "what-the-pdf-shows",
      heading: "What the PDF shows",
      list: [
        "Item codes and barcodes print under the item name, but only when you have set a code or barcode for that item in the catalog.",
        "Proforma documents are labelled as a proforma. The date, document number, duplicate, and delete actions on a proforma use the word Proforma, not Invoice."
      ]
    }
  ]
};
