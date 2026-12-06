import { useMemo } from "react";
import { buildCatalog, type Catalog } from "./content/localize";
import { useLang } from "./i18n";

export function useCatalog(): Catalog {
  const lang = useLang();
  return useMemo(() => buildCatalog(lang), [lang]);
}
