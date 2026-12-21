import Image from "next/image";
import { appScreenshots, heroScreenshots, proofScreenshots } from "@/lib/screenshots";

export function HeroAppPreview() {
  return (
    <div className="hero-shots" aria-label="TeamShastra app screenshots" data-testid="hero-app-preview">
      {heroScreenshots.map((shot, index) => (
        <figure
          key={shot.src}
          className={`phone-frame${index === 0 ? " phone-frame-left" : ""}${index === 1 ? " phone-frame-front" : ""}${index === 2 ? " phone-frame-right" : ""}`}
        >
          <Image
            src={shot.src}
            alt={shot.alt}
            width={714}
            height={1599}
            sizes="(max-width: 920px) 220px, 248px"
            priority={index === 1}
            style={{ width: "100%", height: "auto" }}
          />
        </figure>
      ))}
    </div>
  );
}

export function AppProofSection({ locale = "en" }: { locale?: "en" | "hi" }) {
  const hi = locale === "hi";
  return (
    <section className="section proof-section" id="app-proof" aria-labelledby="app-proof-heading">
      <div className="section-inner">
        <div className="section-head">
          <h2 id="app-proof-heading">{hi ? "ऐप 20 सेकंड में देखें" : "See the app in 20 seconds"}</h2>
          <p className="section-copy">
            {hi
              ? "WhatsApp पर जॉब रिपोर्ट और GST इनवॉइस, हिंदी और दूसरी भारतीय भाषाओं में।"
              : "A WhatsApp job report and a GST invoice, with the app in Hindi and other Indian languages."}
          </p>
        </div>
        <div className="proof-grid">
          <div className="proof-video" data-testid="app-demo-video">
            <div className="proof-video-frame" role="img" aria-label={hi ? "डेमो वीडियो जल्द आएगा" : "Demo video placeholder"}>
              <span className="proof-video-play" aria-hidden="true">▶</span>
              <strong>{hi ? "15–30 सेकंड का डेमो वीडियो" : "15–30 second demo video"}</strong>
              <span>{hi ? "जल्द आएगा: WhatsApp जॉब रिपोर्ट और GST इनवॉइस" : "Coming soon: WhatsApp job report and GST invoice"}</span>
            </div>
          </div>
          <div className="proof-shots" data-testid="app-proof-shots">
            {proofScreenshots.map((shot) => (
              <figure className="shot-card" key={shot.src}>
                <div className="phone-frame phone-frame-gallery">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={714}
                    height={1599}
                    sizes="(max-width: 640px) 42vw, 180px"
                    style={{ width: "100%", height: "auto" }}
                  />
                </div>
                <figcaption>
                  <strong>{hi ? (shot.title === "WhatsApp job report" ? "WhatsApp जॉब रिपोर्ट" : "GST इनवॉइस") : shot.title}</strong>
                  <span>{shot.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <p className="proof-note">
          {hi
            ? "ऐप हिंदी, गुजराती, मराठी और बंगाली में चलता है। क्षेत्रीय स्क्रीनशॉट यहाँ जुड़ेंगे।"
            : "The app runs in Hindi, Gujarati, Marathi, and Bengali. Regional screenshots will sit in this row."}
        </p>
      </div>
    </section>
  );
}

export function AppScreenshotGallery() {
  return (
    <section className="section alt shot-section" aria-labelledby="app-screens-heading">
      <div className="section-inner">
        <div className="section-head">
          <h2 id="app-screens-heading">The real TeamShastra app.</h2>
          <p className="section-copy">
            Live screens from the product — home, work orders, attendance, sales, expenses, team, customers, and reports.
          </p>
        </div>
        <div className="shot-gallery" data-testid="app-screenshot-gallery">
          {appScreenshots.map((shot) => (
            <figure className="shot-card" key={shot.src}>
              <div className="phone-frame phone-frame-gallery">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={714}
                  height={1599}
                  sizes="(max-width: 640px) 42vw, 180px"
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
              <figcaption>
                <strong>{shot.title}</strong>
                <span>{shot.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
