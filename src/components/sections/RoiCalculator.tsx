"use client";
/**
 * Interactive SEO growth estimator.
 * Purely illustrative maths (clearly labelled) — helps visitors see the value of extra organic traffic.
 */
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { whatsappLink } from "@/data/site";

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

function Slider(props: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; format: (v: number) => string }) {
  const pct = ((props.value - props.min) / (props.max - props.min)) * 100;
  return (
    <label className="slider">
      <span className="slider-top">
        <span>{props.label}</span>
        <output>{props.format(props.value)}</output>
      </span>
      <input
        type="range" min={props.min} max={props.max} step={props.step} value={props.value}
        onChange={(e) => props.onChange(Number(e.target.value))}
        style={{ ["--pct" as string]: `${pct}%` }}
      />
    </label>
  );
}

export function RoiCalculator() {
  const [visitors, setVisitors] = useState(1500);
  const [growth, setGrowth] = useState(60);
  const [conv, setConv] = useState(2);
  const [value, setValue] = useState(15000);

  const r = useMemo(() => {
    const extraVisitors = (visitors * growth) / 100;
    const extraLeads = (extraVisitors * conv) / 100;
    const closeRate = 0.25; // assume 1 in 4 leads becomes a customer
    const extraRevenue = extraLeads * closeRate * value;
    return { extraVisitors, extraLeads, extraRevenue, yearly: extraRevenue * 12 };
  }, [visitors, growth, conv, value]);

  return (
    <div className="roi reveal">
      <div className="roi-inputs">
        <span className="kicker">SEO growth calculator</span>
        <h2>What could more organic traffic be worth?</h2>
        <p className="muted">Move the sliders to estimate the extra enquiries and revenue that SEO growth could bring your business.</p>
        <Slider label="Monthly website visitors today" value={visitors} min={200} max={20000} step={100} onChange={setVisitors} format={(v) => v.toLocaleString("en-IN")} />
        <Slider label="Organic traffic growth" value={growth} min={10} max={200} step={5} onChange={setGrowth} format={(v) => `+${v}%`} />
        <Slider label="Visitor-to-enquiry rate" value={conv} min={0.5} max={10} step={0.5} onChange={setConv} format={(v) => `${v}%`} />
        <Slider label="Average customer value" value={value} min={1000} max={200000} step={1000} onChange={setValue} format={inr} />
      </div>
      <div className="roi-result">
        <div className="roi-metric"><span>Extra visitors / month</span><b>{Math.round(r.extraVisitors).toLocaleString("en-IN")}</b></div>
        <div className="roi-metric"><span>Extra enquiries / month</span><b>{r.extraLeads.toFixed(r.extraLeads < 10 ? 1 : 0)}</b></div>
        <div className="roi-metric big"><span>Potential extra revenue / year</span><b>{inr(r.yearly)}</b></div>
        <p className="roi-note">Illustrative estimate only. Assumes 1 in 4 enquiries becomes a customer. Real results depend on your market, website and competition.</p>
        <a className="btn btn-primary" href={whatsappLink(`Hi Sachin, I used the SEO calculator on your website. I get about ${visitors} visitors a month – can we discuss a growth plan?`)} target="_blank" rel="noopener noreferrer">
          Discuss my growth plan <Icon name="arrow" size={18} />
        </a>
      </div>
    </div>
  );
}
