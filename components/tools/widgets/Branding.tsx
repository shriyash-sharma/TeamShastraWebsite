"use client";

import { useState } from "react";
import { BusinessFields, FieldGroup, MoreOptions, PrintBar, SelectField, TextField, ToolLayout, useBusiness, useStoredState } from "../ui";

const colours = [
  { value: "#176f58", label: "Green" },
  { value: "#1d4ed8", label: "Blue" },
  { value: "#b91c1c", label: "Red" },
  { value: "#c2410c", label: "Orange" },
  { value: "#6d28d9", label: "Purple" },
  { value: "#111827", label: "Black" }
];

export function VisitingCardGenerator() {
  const [business, setBusiness] = useBusiness();
  const [card, setCard] = useStoredState("ts_tools_card_v1", {
    person: "",
    role: "Owner",
    services: "AC repair · Installation · AMC",
    website: "",
    colour: "#176f58",
    layout: "left"
  });
  const [sheet, setSheet] = useState("10");
  const set = (key: keyof typeof card) => (value: string) => setCard({ ...card, [key]: value });
  const count = Number(sheet);

  const one = (
    <div className={`doc-card doc-card-${card.layout}`} style={{ borderTopColor: card.colour }}>
      <div className="doc-card-brand">
        {business.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={business.logo} alt="" />
        ) : null}
        <p className="doc-card-business" style={{ color: card.colour }}>
          {business.name || "Your business"}
        </p>
        {card.services ? <p className="doc-card-services">{card.services}</p> : null}
      </div>
      <div className="doc-card-contact">
        <p className="doc-card-person">{card.person || "Your name"}</p>
        <p className="doc-card-role">{card.role}</p>
        {business.phone ? <p>{business.phone}</p> : null}
        {business.email ? <p>{business.email}</p> : null}
        {card.website ? <p>{card.website}</p> : null}
        {business.address ? <p className="doc-card-address">{business.address.split("\n").join(", ")}</p> : null}
      </div>
    </div>
  );

  const form = (
    <>
      <BusinessFields business={business} setBusiness={setBusiness} showGstin={false} allVisible />
      <FieldGroup title="Card">
        <div className="tool-row">
          <TextField label="Your name" value={card.person} onChange={set("person")} />
          <TextField label="Role" value={card.role} onChange={set("role")} />
        </div>
        <TextField label="Services (one line)" value={card.services} onChange={set("services")} maxLength={60} />
        <MoreOptions label="Website, colour, layout, cards per sheet">
          <TextField label="Website or Instagram" value={card.website} onChange={set("website")} />
          <div className="tool-row">
            <SelectField label="Colour" value={card.colour} onChange={set("colour")} options={colours} />
            <SelectField
              label="Layout"
              value={card.layout}
              onChange={set("layout")}
              options={[
                { value: "left", label: "Side by side" },
                { value: "center", label: "Centred" }
              ]}
            />
          </div>
          <SelectField
            label="Cards on the A4 sheet"
            value={sheet}
            onChange={setSheet}
            options={[
              { value: "1", label: "1 (for sharing as PDF)" },
              { value: "10", label: "10 (print and cut)" }
            ]}
          />
        </MoreOptions>
      </FieldGroup>
    </>
  );

  return (
    <ToolLayout
      form={form}
      preview={
        <div className={count > 1 ? "doc-card-sheet" : "doc-card-single"}>
          {Array.from({ length: count }, (_, i) => (
            <div key={i}>{one}</div>
          ))}
        </div>
      }
      actions={<PrintBar tool="visiting-card-generator" fileName={`Visiting card ${business.name}`} />}
    />
  );
}

export function LetterheadGenerator() {
  const [business, setBusiness] = useBusiness();
  const [style, setStyle] = useStoredState("ts_tools_letterhead_v1", {
    colour: "#176f58",
    align: "left",
    tagline: "",
    footer: ""
  });
  const set = (key: keyof typeof style) => (value: string) => setStyle({ ...style, [key]: value });

  const form = (
    <>
      <BusinessFields business={business} setBusiness={setBusiness} allVisible />
      <MoreOptions label="Colour, tagline, footer line">
        <TextField label="Tagline" value={style.tagline} onChange={set("tagline")} placeholder="CCTV, intercom and home automation" />
        <div className="tool-row">
          <SelectField label="Colour" value={style.colour} onChange={set("colour")} options={colours} />
          <SelectField
            label="Header"
            value={style.align}
            onChange={set("align")}
            options={[
              { value: "left", label: "Logo left" },
              { value: "center", label: "Centred" }
            ]}
          />
        </div>
        <TextField label="Footer line (optional)" value={style.footer} onChange={set("footer")} placeholder="Registered office address, CIN or Udyam number" />
      </MoreOptions>
    </>
  );

  const preview = (
    <div className="doc-letterhead">
      <div className={`doc-letterhead-top doc-letterhead-${style.align}`} style={{ borderBottomColor: style.colour }}>
        {business.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={business.logo} alt="" />
        ) : null}
        <div>
          <p className="doc-letterhead-name" style={{ color: style.colour }}>
            {business.name || "Your business name"}
          </p>
          {style.tagline ? <p className="doc-small">{style.tagline}</p> : null}
          <p className="doc-small">{business.address.split("\n").join(", ")}</p>
          <p className="doc-small">{[business.phone, business.email, business.gstin ? `GSTIN ${business.gstin}` : ""].filter(Boolean).join(" · ")}</p>
        </div>
      </div>
      <div className="doc-letterhead-body" />
      <div className="doc-letterhead-foot" style={{ borderTopColor: style.colour }}>
        <p className="doc-small">{style.footer || business.name}</p>
      </div>
    </div>
  );

  return <ToolLayout form={form} preview={preview} actions={<PrintBar tool="letterhead-generator" fileName={`Letterhead ${business.name}`} />} />;
}
