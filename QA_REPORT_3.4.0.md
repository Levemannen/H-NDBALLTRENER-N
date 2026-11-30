# Kvalitetsrapport 3.4.0

Dato: 30. november 2026. Arbeidet er lokalt. Ingen commit, push, merge eller publisering er utført.

## Utgangspunkt og datavern

Utgangspunktet var lokal 3.3.1, commit b6e9713. Kildetreet samsvarte med undersøkt main. Baseline bestod 127 enhetstester, nettleserflytene og de daværende 11 mobilkombinasjonene. Tester bruker egne nettleserprofiler og syntetiske data.

Original bank, øvelses-ID-er, spillerfil og avhengigheter er bevart. Det nye aktivitetsfilteret normaliseres ved innlesing av gamle filterfavoritter. Eksportmodellen inneholder ikke spillerlister eller nivåer. Frivillige notater kan likevel inneholde opplysninger brukeren selv skriver.

## Verifikasjon

- 133 enhetstester bestod; inkluderer eksportvalg, tidsintervaller over midnatt, personvern, norske tegn, kildebeskrivelse, synonymer og migrering av eldre filterfavoritter.
- pnpm build bestod TypeScript, produksjonsbygg og kontroll av 3.4.0 i package.json, bygget appkode og dist/version.json.
- Eksisterende nettleserflyter bestod ved 360, 390, 768 og 1280 px: utkast, historikk, flere lag, import, oppmøte, konfliktvern, timer, Plan B, backup, offline og simulert synkronisering.
- Tilleggstestene for feilrettinger og synkroniseringsvalg bestod separat. En gammel test måtte åpne «Avansert planlegging» før oppmøte, som nå er skjult i hurtigvisningen.
- Ny eksportflyt bestod i Chromium ved 320, 390, 430 og 1280 px. Firefox og WebKit ble også testet ved 390 og 1280 px. WebKits offline-lesing av SVG ble rettet med selvstendig data-URL.
- Lang økt: 24 øvelser og 144 minutter, flersidig PDF/PNG, norske tegn, tekst som ligner HTML, avvist utklippstavle og simulert Web Share bestod. Deling av filer er simulert; fysisk delingsmeny på Samsung er ikke testet.
- Eksporteksempler: kort PDF 2 sider, detaljert PDF 7 sider og lang PDF 27 sider. Poppler bekreftet A4/PDF-format. Førstesiden av detaljert PDF og PNG ble visuelt kontrollert; ikke alle PDF-sider er manuelt kontrollert.
- Alle 122 hovedillustrasjoner ble kontrollert automatisk gjennom alle diagramtrinn. Syv oversiktsbilder med første trinn for samtlige 122 ble visuelt gjennomgått. Senere trinn er ikke alle manuelt kontrollert.

- Sluttkontrollen bestod alle 12 mobilkombinasjoner: lys 320/360/390/412/430/768/1280, mørk 320/390, 200 % tekst 320/390 og simulert tvungen mørk visning 390. Både lukket og åpen full øvelsesbeskrivelse kontrolleres. Skjult tekst i lukkede details-elementer tas ikke feilaktig med i geometrimålingen.
- Faktisk lokalt PWA-bygg ble oppdatert fra 3.3.1 til 3.4.0. Spillere, utkast, historikk, vurderinger og offlinebruk ble bevart.
- git diff --check bestod. Git varsler om vanlig LF/CRLF-konvertering på Windows.

Sluttlogger og bilder ligger i qa/3.4.0 (git-ignorert). Mobilbilder ligger i qa/3.0.1. Den første samlede nettleserkommandoen stoppet på den gamle oppmøtetesten; denne og alle etterfølgende deltester ble kjørt separat og bestod etter testtilpasningen. Det er ikke påstått at den opprinnelige loggen endte grønt.

## Dekning av arbeidsflyten

En økt kan lages uten registrert spillerstall, justeres, omorganiseres, kopieres, lagres og åpnes igjen. Beskrivelse åpnes inne i planen. Summer inkluderer overgangstid. Kopi til ny dato bevarer originalen. Kort deling skjuler private trenernotater også etter tidligere detaljert eksport. Filene genereres lokalt; illustrasjoner fungerer offline.

Automatisert oppretting av seks øvelser tok omtrent 1–2 sekunder etter sidelasting. Dette er ikke en menneskelig brukertest og dokumenterer ikke at en ny trener klarer oppgaven på to minutter.

## Åpent og ikke levert

- Kildegrunnlag for 21 parøvelser / 30 individuelle, master-17 og øvrige faglige spørsmål er listet i EXERCISE_CLARIFICATIONS.md. Ingen regler er oppfunnet for å lukke spørsmålene.
- Styrke- og målvakttillegg mangler flere doseringsopplysninger og kroppstekniske illustrasjoner. Full faglig kvalitetssikring krever treneravklaring.
- DOCX-eksport er ikke implementert. PDF er rasterisert og ikke tekstsøkbar eller tagget.
- Ingen fysisk Samsung/iPhone-test, live Supabase/RLS-test eller publiseringskontroll av Pages er gjennomført.
- Hele bestillingen kan derfor ikke regnes som ubetinget ferdig faglig godkjent, selv når de tekniske testene består.
