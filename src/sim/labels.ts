import type { Account } from "../content/sim/types";
import type { Lang } from "../i18n";

export function accountLabel(account: Account, lang: Lang): string {
  return `${account.id} ${account.name[lang]}`;
}
