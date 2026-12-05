import type { Dictionary } from "@/i18n";
import { ArrowRight, Spark } from "./icons";

type Props = {
  locale: string;
  dict: Dictionary;
};

export default function HeroQuick({ locale, dict }: Props) {
  const quick = dict.home.hero.quick;

  return (
    <form
      method="get"
      action={`/${locale}/contact`}
      className="rounded-3xl border border-line bg-white p-4 shadow-float sm:p-5"
      aria-label={quick.title}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <p className="inline-flex items-center gap-2 text-[0.82rem] font-semibold text-ink">
          <Spark className="h-4 w-4 text-clay" />
          {quick.title}
        </p>
        <p className="text-[0.7rem] text-forest/50">{quick.note}</p>
      </div>

      <div className="grid gap-3 border-t border-line pt-3 sm:grid-cols-[1.1fr_1fr_0.6fr_auto] sm:items-end sm:gap-0 sm:divide-x sm:divide-line sm:pt-0">
        <div className="sm:pr-4">
          <label
            htmlFor="quick-type"
            className="block text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-forest/45"
          >
            {quick.typeLabel}
          </label>
          <select
            id="quick-type"
            name="propertyType"
            defaultValue=""
            className="mt-1 w-full border-0 bg-transparent p-0 text-sm font-medium text-ink outline-none focus:ring-0"
          >
            <option value="">{quick.typePlaceholder}</option>
            {dict.form.propertyTypes.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:px-4">
          <label
            htmlFor="quick-city"
            className="block text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-forest/45"
          >
            {quick.cityLabel}
          </label>
          <input
            id="quick-city"
            name="city"
            type="text"
            autoComplete="address-level2"
            placeholder={quick.cityPlaceholder}
            className="mt-1 w-full border-0 bg-transparent p-0 text-sm font-medium text-ink outline-none placeholder:text-forest/35 focus:ring-0"
          />
        </div>

        <div className="sm:px-4">
          <label
            htmlFor="quick-units"
            className="block text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-forest/45"
          >
            {quick.unitsLabel}
          </label>
          <input
            id="quick-units"
            name="units"
            type="number"
            min={1}
            max={500}
            defaultValue={quick.unitsPlaceholder}
            className="mt-1 w-full border-0 bg-transparent p-0 text-sm font-medium text-ink outline-none focus:ring-0"
          />
        </div>

        <div className="sm:pl-4">
          <button type="submit" className="btn-accent w-full sm:w-auto">
            {quick.submit}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </form>
  );
}
