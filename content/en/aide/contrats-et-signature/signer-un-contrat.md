---
title: "Sign a contract (contributor)"
module: "Contracts and signature"
moduleSlug: contrats-et-signature
order: 5
actors: ["Contributor"]
enBref: "Sign online the contract (or amendment) that the manager sent you, without creating an account: you open the link received by email, complete your information and your supporting documents if asked, then certify that you have read the contract."
where: "Link received by email › Signature du contrat (Contract signature)"
status: review
needs: ["creer-une-souscription", "envoyer-un-contrat-en-signature"]
glossary: ["adresse-de-facturation", "annexes-au-contrat", "avenant", "contrat", "contributeur", "documents-justificatifs", "signataire"]
video: ""
videoStatus: none
---

## Before you start

- You don't need a Cascade account: you act only from the link received by email. It arrives when the manager sends you the contract (or amendment) for signature: see [Send a contract for signature](/en/aide/contrats-et-signature/envoyer-un-contrat-en-signature). If you lost the email, ask the manager to resend the invitation: see [Resend the invitation to sign](/en/aide/contrats-et-signature/relancer-l-invitation-a-signer).
- Your link is valid for 10 days after the subscription's effective date; if that date has already passed when it is sent (for example, an amendment that takes effect retroactively), you have 10 days from when it is sent. After that, the page refuses to open: you then need to ask the manager for a new link.
- If the subscription model requires supporting documents, prepare them as PDF, JPEG or PNG. See [Define the supporting documents required](/en/aide/modeles-de-souscription/definir-les-documents-justificatifs-demandes).

## Steps

### 1. Open the link received by email

Click the link in the invitation email. A page opens, with no sign-in, with the Cascade logo. Its tab title is **Signature du contrat** (Contract signature), or **Signature de l'avenant** (Amendment signature) when the subscription has already been signed and is being modified (see [Make an amendment](/en/aide/souscriptions/faire-un-avenant)).

Depending on the state of the contract, the page shows you step 2 or goes straight to step 3.

### 2. Complete your information (if asked)

If the manager left some information for you to fill in, the page starts with **Complétez vos informations** (Complete your information): you cannot read the contract until you have validated it. It is organized in two blocks:

- **Facturation** (Billing): the first question is **Qui est facturé ?** (Who is invoiced?): choose **Une organisation avec un numéro d'entreprise** (An organization with a company number) or **Un particulier, ou une structure sans numéro d'entreprise** (An individual, or an organization without a company number). The question is greyed out if the manager has already answered it. Next comes **Raison sociale ou nom** (Company name or name), never required, then, for an organization only, **SIRET** (required) and **Numéro de TVA** (VAT number), and finally **Adresse** (Address), **Code postal** (Postal code), **Ville** (City) and **Pays** (Country). For an individual or an organization without a company number, the SIRET and the VAT number are not requested.
- **Informations complémentaires** (Additional information): the custom fields that the contract template entrusts to you. They are all required.

The fields already filled in by the manager are displayed greyed out, and you cannot edit them. Click **Valider** (Validate): the page reloads with the contract, already completed with your information.

### 3. Read the contract

The full text of the contract (or amendment) is displayed. If it has attachments, an **Annexes envoyées** (Attachments sent) block lists them: click their name to open them in a new tab.

### 4. Upload the supporting documents (if the model asks for them)

A **Justificatifs à fournir** (Supporting documents to provide) block offers one field per document requested, all required. Upload each file in PDF, JPEG or PNG format. As long as some are missing, a message reminds you: « Envoyez d'abord tous les justificatifs requis ci-dessus pour pouvoir signer. » (First send all the required supporting documents above to be able to sign.) You sign and upload in one go, on the same page.

A **Justificatifs** (Supporting documents) block, at the bottom of the page, lists the documents already uploaded with their status (**En attente** (Pending), **Accepté** (Accepted) or **Rejeté** (Rejected)). A rejected document is displayed there with the reason for the refusal: you upload it again right here (see [Upload supporting documents](/en/aide/documents-justificatifs/deposer-des-documents-justificatifs)).

### 5. Sign

Turn on the **Je certifie avoir lu le contrat** (I certify that I have read the contract) switch (**Je certifie avoir lu l'avenant** (I certify that I have read the amendment) for an amendment), then click **Signer** (Sign). There is no signature to draw: the switch and the button count as a signature.

## What happens next?

For a contract with supporting documents or a signer, the page reloads on an **En attente** (Pending) card: you have nothing more to do, and your signature cannot be cancelled from this page. What follows depends on the supporting documents:

- **With supporting documents**: the contract changes to **Documents à valider** (Documents to approve). The manager is notified by email, and so are you (your email tells you that your supporting documents are being approved). If they reject a document, you receive an email with a new link: the same form then only asks you for the missing or rejected documents, and you sign again. See [Approve or reject supporting documents](/en/aide/documents-justificatifs/valider-ou-rejeter-des-documents-justificatifs).
- **With a signer, without supporting documents or once all the documents are accepted**: the contract changes to **À signer par le signataire** (To be signed by the signer). The signer(s) receive an email with their own link. Without supporting documents, you also receive an email telling you the contract is being signed. See [Countersign a contract (signer)](/en/aide/contrats-et-signature/contresigner-un-contrat).
- **Once the signer has signed**: the contract is **Signé** (Signed). You receive the signed contract as a PDF by email. If you reopen your link, the page displays **C'est signé !** (It's signed!), with no download button: keep the email.
- **Adhésion sous conditions (Membership with terms), without supporting documents or signer**: your membership takes effect as soon as you sign. You receive the signed conditions as a PDF by email.
- **If your membership is paid by direct debit**: the end-of-signature email also contains a **Renseigner mon IBAN** (Enter my IBAN) button. It opens, with no account, a page that summarizes your membership, then takes you to Stripe's secure page. This link is valid for 30 days, not 10 like the signature link; if it has expired, ask the manager for a new link. A new IBAN replaces the old one.

For a contract with a signer, the subscription's contributions are created by Cascade once the contract is signed on both sides (see [What Cascade does every day](/en/aide/general/ce-que-cascade-fait-chaque-jour)).

## Good to know

- A single link serves for your whole journey: completing your information, signing, then re-uploading a rejected supporting document. Each new invitation-to-sign email contains a new link, valid under the same rule: 10 days after the effective date, or 10 days after the email is sent if the effective date has already passed.
- You cannot sign if a required piece of information or a supporting document is missing: the **Signer** (Sign) button stays blocked or the page points out the required document (« Ce justificatif est requis. » (This supporting document is required.)).
- You cannot edit the contract text. For any correction, contact the manager: they correct the subscription, as long as you have not signed, then send you the invitation again.
- Once you have signed, a change to the subscription goes through an amendment, which you will sign the same way.
- The manager can also record a contract already signed on paper, without going through this page: see [Add a contract without a signature (already signed on paper)](/en/aide/contrats-et-signature/ajouter-un-contrat-sans-signature).

## Frequently asked questions

::accordion
:::accordion-item{label="The link no longer opens."}
If the page displays **Ce contrat a été annulé** (This contract has been cancelled), the manager has cancelled the contract or the amendment: your link can no longer be used and you have nothing to do. If a signature is still expected, the manager will send you a new link. Otherwise, the link has probably expired (10 days after the subscription's effective date, or 10 days after the link was sent if that date had already passed) or was copied incorrectly. Ask the manager to send you a new invitation.
:::
:::accordion-item{label="I don't see the Sign button."}
Either you have already signed (the **En attente** (Pending) or **C'est signé !** (It's signed!) card is displayed), or you still have information to validate in step 2, or your supporting documents are being approved.
:::
:::accordion-item{label="Can I download the signed contract?"}
Not from the page. You receive it as a PDF by email once the signer has signed.
:::
::
