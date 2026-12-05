export function pageAlternates(locale: string, path = "") {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      nl: `/nl${path}`,
      en: `/en${path}`,
      "x-default": `/nl${path}`,
    },
  };
}
