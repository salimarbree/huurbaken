"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import type { Dictionary } from "@/i18n";
import { ArrowRight, Check } from "./icons";

export type ExplorerProperty = {
  id: number;
  slug: string;
  title: string;
  address: string;
  city: string;
  price: string;
  rent: string | null;
  units: number;
  type: string;
  typeLabel: string;
  image: string;
  statusLabel: string;
  status: string;
};

type Props = {
  locale: string;
  properties: ExplorerProperty[];
  dict: Dictionary;
};

export default function PropertyExplorer({ locale, properties, dict }: Props) {
  const labels = dict.home.properties;
  const [type, setType] = useState("all");
  const [city, setCity] = useState("all");
  const [selected, setSelected] = useState<string | null>(null);

  const types = useMemo(() => {
    const found = new Map<string, string>();
    for (const property of properties) {
      found.set(property.type, property.typeLabel);
    }
    return Array.from(found.entries());
  }, [properties]);

  const cities = useMemo(
    () => Array.from(new Set(properties.map((property) => property.city))).sort(),
    [properties],
  );

  const filtered = properties.filter(
    (property) =>
      (type === "all" || property.type === type) &&
      (city === "all" || property.city === city),
  );

  const chosen = properties.find((property) => property.slug === selected) ?? null;

  return (
    <div>
      <div className="mt-8 flex flex-col gap-4 border-y border-line py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-forest/45">
            {labels.filterType}
          </span>
          <button
            type="button"
            onClick={() => setType("all")}
            aria-pressed={type === "all"}
            className={`rounded-full px-3.5 py-1.5 text-[0.8rem] font-semibold transition ${
              type === "all"
                ? "bg-forest text-cream"
                : "border border-line bg-white text-forest/70 hover:border-forest/40 hover:text-forest"
            }`}
          >
            {labels.all}
          </button>
          {types.map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setType(value)}
              aria-pressed={type === value}
              className={`rounded-full px-3.5 py-1.5 text-[0.8rem] font-semibold transition ${
                type === value
                  ? "bg-forest text-cream"
                  : "border border-line bg-white text-forest/70 hover:border-forest/40 hover:text-forest"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="property-city"
            className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-forest/45"
          >
            {labels.filterCity}
          </label>
          <select
            id="property-city"
            value={city}
            onChange={(event) => setCity(event.target.value)}
            className="rounded-full border border-line bg-white px-3.5 py-2 text-[0.82rem] font-medium text-forest outline-none"
          >
            <option value="all">{labels.allCities}</option>
            {cities.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <span className="text-[0.8rem] text-forest/50">
            {filtered.length} {labels.results}
          </span>
        </div>
      </div>

      {chosen && (
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-clay/30 bg-clay/5 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-forest/80">
            <span className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-forest/45">
              {labels.chosen}
            </span>
            <span className="mt-0.5 block font-bold text-ink">
              {chosen.title} · {chosen.city}
            </span>
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="rounded-full border border-line bg-white px-4 py-2.5 text-xs font-semibold text-forest/70 transition hover:text-forest"
            >
              {labels.clear}
            </button>
            <Link
              href={`/${locale}/contact?property=${chosen.slug}`}
              className="btn-accent px-5 py-2.5 text-xs"
            >
              {labels.continue}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-line bg-white/60 px-5 py-10 text-center text-sm text-forest/60">
          {labels.empty}
        </p>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((property) => {
            const active = property.slug === selected;
            return (
              <article
                key={property.id}
                className={`group overflow-hidden rounded-2xl border bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-float ${
                  active ? "border-clay ring-2 ring-clay/30" : "border-line"
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                  <Image
                    src={property.image}
                    alt={`${property.title}, ${property.address} ${property.city}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-forest/95 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-cream">
                    {property.statusLabel}
                  </span>
                  <span className="absolute bottom-3 left-3 rounded-lg bg-white/95 px-2.5 py-1.5 text-sm font-extrabold tracking-tight text-ink shadow-sm">
                    {property.price}
                  </span>
                  {active && (
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-clay text-white shadow-md">
                      <Check className="h-4 w-4" />
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <h3 className="text-[0.95rem] font-bold leading-snug text-ink">
                    {property.title}
                  </h3>
                  <p className="mt-1 text-[0.82rem] text-forest/60">
                    {property.address}, {property.city}
                  </p>

                  <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[0.72rem] text-forest/60">
                    <li className="inline-flex items-center gap-1.5">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-clay/60" />
                      {property.typeLabel}
                    </li>
                    <li className="inline-flex items-center gap-1.5">
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-clay/60" />
                      {property.units} {labels.units}
                    </li>
                    {property.rent && (
                      <li className="inline-flex items-center gap-1.5">
                        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-clay/60" />
                        {property.rent} {labels.rentSuffix}
                      </li>
                    )}
                  </ul>

                  <button
                    type="button"
                    onClick={() => setSelected(active ? null : property.slug)}
                    aria-pressed={active}
                    aria-label={`${labels.choose}: ${property.title}`}
                    className={`mt-4 inline-flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-[0.8rem] font-semibold transition ${
                      active
                        ? "border-clay bg-clay text-white"
                        : "border-line bg-cream/60 text-forest hover:border-forest/40 hover:bg-sand"
                    }`}
                  >
                    {active ? labels.selected : labels.choose}
                    {active ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <p className="mt-5 text-xs text-forest/45">{labels.note}</p>
    </div>
  );
}
