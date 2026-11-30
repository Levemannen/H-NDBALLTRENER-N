# HÅNDBALLTRENER’N 3.3.0 – trenerflyt

Lokal leveranse, 27. november 2026. Utgangspunkt: eksisterende 3.2.1. Ingen commit, push, merge eller publisering er utført. Versjonsnummeret kommer fortsatt bare fra package.json.

## Hva som er forbedret

### Stabilitet og databevaring

- Illustrasjonseditoren lagrer et separat lokalt arbeidsutkast per øvelse, variant og trinn. Når editoren åpnes igjen, kan treneren gjenoppta utkastet. Den lagrede illustrasjonen endres først ved «Lagre illustrasjon».
- Utkastet beholder en kopi av grunnlaget det ble laget fra. Dersom den lagrede illustrasjonen er endret i mellomtiden, krever erstatning uttrykkelig bekreftelse. Uleselige utkast beholdes og kan lastes ned som reserve.
- Sammenligning før skriving beskytter mot at et annet vindus nyere illustrasjonsutkast overskrives. Ved lagringsfeil vises en tydelig melding og nedlasting av arbeidsutkast tilbys. Navigasjon, variantbytte og manuell PWA-oppdatering kontrollerer om editoren kan forlates. Nettleserens lukkevarsel brukes ved ulagrede endringer som ikke kunne skrives.
- Avgrenset angrehistorikk beholdes i minnet ved navigasjon i samme åpne app. Historikken er skilt mellom øktplanlegging, oppmøte/lag og halltilpasninger og beholder eksisterende feltvise konfliktkontroll. Maksimalt 30 endringer per historikk og 50 historikker beholdes. Den overlever ikke full omlasting; dette er et bevisst valg for å unngå å gjenbruke gamle angreoperasjoner etter import eller ekstern synkronisering.
- Lagrings-/synkroniseringsstatus er synlig øverst: lagrer utkast, lagret lokalt, synkroniserer, synkronisert, ventende endringer, frakoblet, feil eller konflikt. «Detaljer» åpner det eksisterende synkroniseringspanelet. Synkroniseringsprotokoll, revisjonskontroll og sikkerhetskopi før konfliktvalg er beholdt.
- Timeren bruker fortsatt absolutt sluttid og måler maksimalt tiden frem til fristen. Ved retur fra bakgrunnen oppdateres visningen straks. En kildebasert progresjonsendring pauser timeren og bevarer tidligere gjennomføring som egen forekomst.

Relevante filer: Court.tsx, Illustration.tsx, illustrationDraft.ts, Bank.tsx, main.tsx, Updates.tsx, useSessionEdits.ts, SyncPanel.tsx og SessionRunner.tsx.

### Hurtigplanlegging og deling

- Lagets eksisterende standardinnstillinger brukes fortsatt. Foreslå, lagre, start og ny trening er samlet øverst. Avansert planlegging, parallellutkast, tidslinje og gjenbruk er tilgjengelige uten å fylle standardvisningen.
- Hurtigvisningen beholder øvelsesnavn, minutter, flytting og sletting. Valgte varianter og eksisterende kommentarer skjules ikke. Avanserte valg åpnes med den eksisterende knappen.
- Kompakt forhåndskontroll viser planlagt tid, registrerte avvik og uavklarte krav. Utfyllende hall-, trener-, utstyrs- og organiseringskontroll er tilgjengelig under «Øktkontroll og utstyr». Usikre metadata blokkerer ikke lagring.
- «Kopier kort treningstekst» kopierer direkte, med tekstfelt som reserve når utklippstavlen ikke er tilgjengelig. Eksisterende detaljert eksport og deling med andre apper beholdes.
- Deling viser start–slutt for hver øvelse, overgangstid, organisering og kildebaserte regler/progresjoner. Overgangstid inngår også i totalsummen. Regler kappes ikke midt i en nødvendig instruksjon for å gjøre teksten kortere.
- Ordinær kort deling inkluderer ikke oppmøtelister, lagfordeling, nivåvurderinger eller frie spillerkommentarer. Valgt kildebasert tilpasning kan følge teksten. Detaljert eksport beholder egne kommentarer og viser fortsatt beskjed om å kontrollere dem før deling.

Relevante filer: Training.tsx, ShareSession.tsx, variants.ts og style.css.

### Hall, lag og Plan B

- Start/pause, +2 minutter og Neste står samlet i øverste rad. Flere tidsvalg og tidligere treningshandlinger beholdes. En kort kildeinstruksjon vises direkte, mens illustrasjon, oppmøte, lag og Plan B åpnes ved behov.
- Kildebaserte varianter kan velges uten å velge en annen øvelse. Appen dikter ikke opp nye øvelsesregler.
- Minimal lagendring viser konkrete navn, hvilket lag spilleren forlater/kommer til, ankomster og avganger før forslaget brukes. Først «Bruk forslaget» endrer oppsettet. Forslaget avvises dersom oppmøtet eller oppsettet er endret siden forhåndsvisningen ble laget. Godkjenning/låsing er fortsatt et eget valg.
- Gruppekortene viser spillerknapper kompakt. Navn, vestfarge og manuelle flyttevalg åpnes med «Juster manuelt». Eksisterende bytte mellom to spillerknapper beholdes.
- Gjenbruk henter et tidligere godkjent oppsett. Ny jevn fordeling, minimal endring, nivåinndeling og manuelt arbeid er forklart hver for seg.
- Balanseringsalgoritmen er beholdt etter gjennomgang og utvidet testing. Den gir forutsigbare forslag uten en ny, dyr optimaliseringsmotor. Forslag er heuristiske og må fortsatt vurderes av treneren.
- Plan B viser tre forslag først og kan utvides til inntil tolv relevante forslag. Flere spillere, lav aktivitet og endret hall er tydelige situasjoner i tillegg til eksisterende valg.

Relevante filer: SessionRunner.tsx, SessionPlayers.tsx, allocationProposal.ts og sessionPlanning.ts.

### Historikk og sesong

Den eksisterende treningshistorikken har periodefilter og månedsoversikt som skiller planlagte minutter, målte minutter og registrerte gjennomføringer. Ferdighetsfordelingen bygger på målt aktivitet. Samme historikk brukes fra sesongoversikten; den er ikke erstattet av en parallell modul. Sesongens fokustelling bruker registrerte gjennomføringer, ikke bare at en plan er merket ferdig.

Relevante filer: SessionHistory.tsx, activitySummary.ts og SeasonPanel.tsx.

## Konkrete feil og funn

| Funn | Rettelse / kontroll |
| --- | --- |
| Ulagret illustrasjon gikk tapt ved navigasjon. | Separat lokalt utkast, gjenopptakelse og vern ved lagringsfeil. Nettlesertest med navigasjon, omlasting, konflikt og simulert full lagring. |
| Angre forsvant ved bytte av visning. | Avgrenset historikk i minnet per økt og arbeidsområde; senere timer og andre felter beskyttes fortsatt. |
| Kort eksport manglet fullstendige tidsintervaller, og overgangstid ble utelatt. | Start–slutt og rigging beregnes eksplisitt; enhetstest kontrollerer 18:00–18:05, 18:05–18:07 og 18:07–18:15. |
| Frie kommentarer kunne følge ordinær kort deling. | De utelates i kortversjonen; kildebasert tilpasning kan fortsatt deles. Detaljert eksport beholder kommentarene. |
| Minimal lagendring endret oppsett før treneren så flyttingene. | Forhåndsvisning med konkret endringsliste og uttrykkelig bruk av forslaget. |
| Skjulte skjemaelementer kunne bli synlige fordi generell CSS overstyrte hidden. | Felles hidden-regel sikrer at sammenfoldet innhold faktisk er skjult. |
| Fast handlingslinje dekket innhold ved 320 px i første implementasjon. | Løsningen ble fjernet etter mobiltesten. Handlingene ligger i vanlig dokumentflyt. Ingen overlappstest ble svekket. |
| Nettverksblokkering i Chromium ble feilaktig likestilt med navigator.onLine=false i testen. | Transportblokkering og nettleserens offline-signal testes hver for seg. Appen fungerer under blokkert transport; status testes med eksplisitt offline-signal. |
| Sesongens «gjennomført»-tall bygget på planinnhold. | Aktivitetskolonnen teller registrerte øvelsesforekomster i relevante økter. Planstatus holdes separat. |

## Systematisk UX-gjennomgang

| Hovedvisning | Funn og beslutning |
| --- | --- |
| Forside | Dagens/pågående trening var allerede prioritert i 3.2.1; beholdt. Lagringsstatus er nå synlig uten å åpne innstillinger. |
| Øvelsesbank | Felles søk, flervalg og filtre finnes allerede; beholdt. Ingen parallell øvelsesvelger er laget. |
| Øvelsesdetalj | Kildeinnhold beholdt. Utkast, gjenoppretting, konflikt og feil ved skriving er håndtert i eksisterende editor. |
| Planlegger | Gjentatte lagringsmeldinger redusert, parallelle utkast og tidslinje sammenfoldet, sjeldne valg flyttet til avansert visning. |
| Hall | Primærkontroller samlet, kort instruksjon synlig og progresjonsvalg nær øvelsen. Eksisterende valg beholdt. |
| Lagdeling | Lange kort med ett flyttefelt per spiller erstattet av kompakte spillerknapper og valgfri manuell justering. Flytteforslag vises før bruk. |
| Mine treninger | Eksisterende filtre og handlinger beholdt; historikken utvidet med periode og tydelig plan/måling. |
| Mitt lag / sesong | Ingen endring i spillerdata eller nivåskala. Historikk gjenbrukes, og sesongens aktivitetsbegrep er korrigert. |
| Synkronisering / oppdatering | Status løftet frem; eksisterende sikkerhetsmekanismer beholdt. Illustrasjonsvern inngår også før manuell oppdatering. |

## Klikk, scrolling og skjermbilder

Samme skript (`node tests/ux330.mjs`) kjører mot det isolerte 3.2.1-bygget og 3.3.0. Viewport er 390×844. «Scrolling» er summen av vertikal automatisk scrolling ved de målte klikkene, ikke antall fingerbevegelser. Hallmålingen starter øverst i begge versjoner. Skjermhøyden gjelder hele plansiden med det samme genererte forslaget.

| Målt forløp | 3.2.1 | 3.3.0 |
| --- | --- | --- |
| Fra åpen planlegger: foreslå med standardverdier og lagre | 2 klikk, 2098 px scrolling | 2 klikk, 0 px scrolling |
| Høyde på plansiden etter forslaget | 5094 px | 2992 px |
| Kort deling fra åpen hallvisning | 2 klikk, 1336 px scrolling | 1 klikk, 947 px scrolling |
| Hall: start, +2 minutter, neste | 3 klikk, 0 px scrolling | 3 klikk, 0 px scrolling |

Målingene dokumenterer disse avgrensede forløpene, ikke at alle oppgaver går raskere. Å kontrollere lagendringer krever nå et ekstra, bevisst klikk før bruk. Det prioriterer databevaring og forutsigbarhet.

Lokale før-/etterbilder:

- `qa/3.3.0/before/planlegger.png` og `qa/3.3.0/after/planlegger.png`
- `qa/3.3.0/before/hall.png` og `qa/3.3.0/after/hall.png`
- Full arbeidsflyt: bilder med prefiks `321-390-` og `321-1280-` i før-/ettermappene.
- Mobiltestenes øvrige bilder: `qa/3.0.1/after-*.png`.

QA-mappene er git-ignorert. De er lokale leveranseartefakter, ikke publisert dokumentasjon på Pages. Skjermbilder av planlegger, hall, lagdeling og evaluering er gjennomgått visuelt. Ingen fysisk Samsung er brukt.

## Lagring, synkronisering og oppdatering

Gjennomgåtte mekanismer: useWorkspace, checkedWrite/storage, sessionMerge, useSessionEdits, SyncPanel, Updates og absolutt timer i sessionFlow. Eksisterende eksklusiv skrivelås, sammenligning av lagringssnapshot, validering, konfliktbevaring, PWA-vern under pågående trening og eksport før destruktivt synkroniseringsvalg er beholdt.

Arbeidsområdets datamodell er ikke migrert til et nytt format. 3.2.1-data brukes direkte. Nye illustrasjonsarbeidsutkast ligger separat på denne enheten; de er ikke med i vanlig arbeidsområdebackup eller Supabase-synkronisering før illustrasjonen lagres. De kan lastes ned separat fra editoren. Vanlige lagrede illustrasjoner følger fortsatt eksisterende backup og synkronisering.

Offentlig spillerfil, øvelsesbank, logo, kildeillustrasjoner og låsefil er uendret. Tester bruker syntetiske spillere og tilfeldige lokale porter; brukerens egentlige applagring er ikke omskrevet.

## Testresultater

Før implementering: 103 enhetstester, produksjonsbygg, full nettleserpakke og full mobilpakke bestod. Førbilder og logger ligger i `qa/3.3.0/before/`.

Nye enhetstester: 24, totalt 127. De omfatter deling/personvern/tidsintervaller, validering av illustrasjonsutkast, konkrete lagendringer, månedsstatistikk og Plan B-utvidelse. Matrisen med 15–20 spillere og 2–4 lag prøver ankomst og avgang med nivå 1–4 samt sammen-, fra hverandre- og låseregler.

`browser-flow330.mjs` er integrert i den ordinære nettleserpakken. Den tester illustrasjonsutkast, navigasjon, omlasting, konfliktvalg, simulert full lagring, angre etter navigasjon, direkte kopiering, kildevariant, bevart timer, Plan B, offlinebruk og evaluering. Eksisterende 3.2/3.2.1-flyter dekker fortsatt 17 fremmøtte, tre lag, sen spiller, minimal endring, femminuttersøvelse og historikk. Teststeg som åpner avansert planlegging eller bruker et lagforslag er oppdatert til den nye arbeidsflyten; datakontrollene er beholdt.

Sluttkjøring 27. november 2026 bestod:

- `pnpm test`: 127 av 127 tester, ingen feil eller utelatte tester.
- `pnpm build`: produksjonsbygg og versjonskontroll for 3.3.0 bestod.
- `pnpm test:browser`: hele nettleserpakken, inkludert eksisterende arbeidsflyter og den nye 3.3-flyten, bestod.
- `pnpm test:mobile`: alle 11 kombinasjoner bestod, inkludert 320/360/390/412 px, nettbrett/PC, mørk modus og stor tekst.
- `node tests/browser-upgrade330.mjs`: faktisk lokalt PWA-bygg oppdatert fra 3.2.1 til 3.3.0. Spillere, utkast, historikk og vurderinger var uendret; offline omlasting bestod.

Logger: `qa/3.3.0/final-{unit,build,browser,mobile,upgrade}.log`. Oppdateringstesten bruker isolerte lokale bygg og bekrefter ikke publisering på GitHub Pages. Offline transport og nettleserens offline-hendelse simuleres separat i den nye arbeidsflyttesten, siden Chromium ikke alltid endrer navigator.onLine ved transportemulering.

## Begrensninger og videre kontroll

- Samsung/Android er prioritert gjennom mobilbredder og store trykkflater, men fysisk skjermlås, lyd/vibrasjon, tastatur, strømstyring og installert app må prøves på telefonen.
- Bakgrunnstid testes med tidsstempler og navigasjon. Det er ikke en fysisk test av Androids prosessavslutning.
- Synkronisering testes mot simulert tjeneste, ikke en reell Supabase-konto eller live RLS-oppsett. Nettstatus bygger på det nettleseren rapporterer; Wi-Fi uten fungerende internett kan fortsatt rapporteres som online. Synkroniseringsfeil vises separat.
- Angrehistorikken beholdes ved navigasjon i samme appøkt, men ikke etter omlasting eller lukking. Feltkonflikt stopper angre fremfor å overskrive nyere arbeid.
- Illustrasjonsutkast er lokale og separate fra vanlig backup frem til «Lagre illustrasjon». Ved full lagring må treneren lagre illustrasjonen eller laste ned utkastet før det forlates.
- Lagbalansering er fortsatt en heuristikk. Plan B avhenger av tilgjengelige kildedata og metadata; ukjente krav må vurderes av treneren.
- Kort deling kan være lengre for en øvelse med mange nødvendige regler. Detaljert eksport kan inneholde egne kommentarer, som må kontrolleres før deling.
- Ingen publisering er utført. Etter eierens publisering må både Pages/version.json og synlig appversjon kontrolleres.
