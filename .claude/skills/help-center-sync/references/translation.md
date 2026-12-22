# Traduire une fiche d'aide en anglais

Brief à suivre tel quel (et à copier dans le brief d'un sous-agent). Ne jamais modifier les fichiers français.

Cascade is a platform where "gérants" (managers) of collective organisations manage "souscriptions" (subscriptions) of "contributeurs" (contributors) to a "modèle de souscription" (subscription model), generating "contributions", "factures" (invoices), "avoirs" (credit notes), "avenants" (amendments), contracts and payments.

For each French file `content/fr/aide/<moduleSlug>/<articleSlug>.md`, create or overwrite `content/en/aide/<moduleSlug>/<articleSlug>.md`:

- **Front matter**: same keys, same order, same values for `moduleSlug`, `order`, `status`, `needs`, `glossary`, `video`, `videoStatus`. Translate `title`, `module`, `enBref`, `where` (keep "›"), `actors` (Gérant→Manager, Contributeur→Contributor). Double-quote strings. If an English twin already exists, KEEP its English `title` exactly (other pages link to it).
- **Module names**: Général→General; Cascade et organisation→Cascade and organization; Modèles de souscription→Subscription models; Souscriptions→Subscriptions; Contrats et signature→Contracts and signature; Documents justificatifs→Supporting documents; Contributions→Contributions; Facturation→Invoicing; Paiements→Payments; Accès et compte→Access and account.
- **Style**: read two finished English articles first (e.g. `paiements/marquer-une-contribution-comme-payee.md`, `souscriptions/faire-un-avenant.md`) and match their tone. "tu" → "you". Reuse the existing English wording of a sentence that did not change in French.
- **Body**: translate fully; keep Markdown structure, headings, lists, bold, blockquotes, inline code, image paths `/aide/<articleSlug>/<file>` unchanged (translate the alt text).
- **Internal links**: `[Titre](/aide/<module>/<slug>)` → `[English title](/en/aide/<module>/<slug>)`, the English title being the `title` of the target's English twin.
- **Headings**: Avant de commencer→Before you start (exact, the site styles it as a callout); Étapes→Steps; Et ensuite ?→What happens next?; Bon à savoir→Good to know; Questions fréquentes→Frequently asked questions; numbered step headings keep their number.
- **FAQ**: keep the MDC syntax byte for byte (`::accordion`, `:::accordion-item{label="…"}`, `:::`, `::`), translate label and answer, no double quotes inside a label.
- **On-screen French labels**: the app and screenshots are in French. Keep a French button/field/status/menu label in bold and add the English meaning in parentheses at its first mention in the paragraph: **Créer une contribution** (Create a contribution). Quoted on-screen messages stay in French « … » with an English gloss in parentheses.
- **Terminology**: Cascade; Subscription model; Subscription; Contribution; Contributor; Manager; Signer; Organization; Payment; Credit note; Amendment; Stripe account; Prefix; Billing address; VAT number; Amount excl. VAT; Invoicing lead time (Délai avant facturation); Direct debit lead time (Délai de prélèvement); Invoice description (Désignation); Supporting documents (Documents justificatifs); Cheque; SEPA transfer / SEPA direct debit; Simple membership (Adhésion simple); one-off (ponctuel), recurring (récurrent), permanent. Times: "5 h" → 5 a.m.
- Do not add, remove or reinterpret information.
- Finish by running `python3 .claude/skills/help-center-sync/scripts/check.py`.
