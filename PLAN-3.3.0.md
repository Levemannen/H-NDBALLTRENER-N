# Plan for 3.3.0 – trenerflyt

Bestilling: 26. november 2026. Utgangspunkt er ren lokal 3.2.1. Ingen publisering eller Git-mutasjoner.

1. Full referansekjøring før appendringer. Mål samme planleggings-, delings- og hallsekvens før/etter ved 390 px. Skjermbilder og rå måltall i qa/3.3.0.
2. Sikre illustrasjonsutkast separat fra lagrede illustrasjoner; konfliktkontroll ved lagring og vern ved lagringsfeil. Bevar avgrenset angre i minnet ved navigasjon, med eksisterende feltkonfliktkontroll. Synlig lokal-/sky-/nettstatus uten endring av synkroniseringsprotokollen.
3. Kompakt hurtigplanlegger og forhåndskontroll. Kort deling med ett trykk, tidsintervaller inkludert overganger og kildebasert innhold.
4. Samle hallens primærkontroller nær øvelse og tid. Kort kildeinstruksjon og progresjonsvalg. Tre Plan B-forslag og vis flere. Lagforslag viser konkrete endringer og må brukes uttrykkelig.
5. Historikk med periodevalg og målt aktivitetsfordeling. Test 15–20 spillere, 2–4 lag og avbrudd. Full regresjon, 3.2.1→3.3.0-oppdatering, nye mobile arbeidsflyter, visuell kontroll og sluttmåling.
6. Versjon 3.3.0 fra package.json, README, CHANGELOG og rapport med kjente begrensninger.

Førmåling: standardforslag/lagring 2 klikk og 2098 px automatisk scrolling; kort deling 2 klikk og 1336 px; hall start/+2/neste 3 klikk og 0 px. Hallmålingen starter øverst i begge versjoner; tidligere registrert scrolling fra bevart scrollposisjon er korrigert. Dette er ett deterministisk nettleserforløp, ikke en måling med mennesker eller fysisk Samsung.

Fullført lokalt 27. november 2026. Sluttkjøring: 127/127 enhetstester, produksjonsbygg 3.3.0, full nettleserpakke, alle 11 mobilkombinasjoner og faktisk lokal PWA-oppdatering fra 3.2.1 bestod. Se RAPPORT-3.3.0.md for leveranse, målinger og begrensninger. Ingen commit, push eller publisering er utført.
