import type {Exercise} from './model.ts';
// Editorial additions from the 3.4 review. Original rules and IDs remain in bank.json.
// See EXERCISE_AUDIT_3.4.0.md and EXERCISE_CLARIFICATIONS.md for sources and limits.
export const exerciseReview:Record<string,{safety?:string;clarification?:string;tip?:string}>={
 'master-3':{clarification:'Avklar før start om heksene også har ball, og hvordan ballene håndteres når en spiller blir stiv og befris. Utstyrslisten oppgir bare ball til de frie spillerne.'},
 'master-11':{clarification:'Avtal hvor mange pasninger som gir poeng, og hvordan telling og ballbesittelse starter igjen ved brudd. Nummerrekkefølgen er fastlagt; poengregelen er ikke beskrevet.'},
 'master-17':{clarification:'Fire soner A/B er ikke en ferdig oppskrift: plasseringen av A/B og ballrekkefølgen 1 → 2 → 3 → 4 → 2 → 1 må avklares med kilden. Diagrammet viser bare mottak–flytt-prinsippet.'},
 'master-25':{safety:'Bruk matte-/gulvvarianten for en nybegynnergruppe. Varianten med konge på benk eller stol krever egen vurdering av stabilitet, fallrom og tilsyn; den er ikke sikkerhetsgodkjent av denne gjennomgangen.'},
 'master-30':{tip:'Fordel spillerne på flere arbeidsfelt når hall og tilsyn tillater det. Start neste forsøk først når landingsområdet er fritt. Øv rytmen rolig før fart; dette er en treneranbefaling, ikke en ny regel.'},
 'master-36':{safety:'«Stoppe eller låse» betyr ikke å holde fast, trekke i arm eller skyve spilleren ut av balanse. Vis kontrollert kontakt med bøyde armer og fotarbeid før dere øker intensiteten (IHF regel 8).'},
 'master-37':{safety:'Hånden mot armen skal ikke gripe, trekke eller slå i kastarmen. Unngå kontakt mot hode/hals og dytting. Øv møtet rolig med trenerstyrt motstand (IHF regel 8).'},
 'master-42':{clarification:'Avtal og demonstrer skytterens og keeperens plassering og trygg avstand til veggen før bruk. Kilden angir ingen avstand.',safety:'Bare ett kontrollert skudd om gangen. Vent til ny keeper er på plass og ser ballen før neste skudd.'},
 'master-48':{safety:'Bruk myk ball når løperen skal treffes. Behold kildens regel om treff under beltet; ikke kast hardt fra kort hold. Avtal trygg returvei med kjegla før start.'},
 'master-51':{clarification:'Avtal antall vellykkede pasninger før runden starter, og om poenget gir ny ballbesittelse eller videre spill. Kilden sier «avtalt antall», ikke en entydig poeng-/omstartsregel.'},
 'master-56':{safety:'Gå rolig med bind for øynene. Rydd ferdselsområdet, ha en seende voksen nær de som ikke ser, og stopp ved fare for sammenstøt. Konkurransefart skal ikke gå foran kontroll.'},
 'master-69':{safety:'Sperren settes med kroppen i kontrollert posisjon, uten dytting eller å gripe motspilleren. Ikke løp inn i forsvareren. Start med kjegle slik kilden foreslår (IHF regel 8).'},
 'master-81':{clarification:'Startplass, igangsetting av neste ball og hvem som venter hvor er ikke presist beskrevet. Treneren må vise rulleringen før øvelsen kan gå uten stopp.'},
 'master-88':{clarification:'Avklar ringens størrelse, antall forsvarere og trygg skuddavstand. Hit the box og Hit the trophy er navngitt, men har ikke en fullstendig egen oppskrift.',safety:'Forsvarerne skal være klare og se ballen. Bruk kontrollerte skudd og egnet myk ball når spillere står mellom ballfører og målet.'},
 'master-90':{clarification:'Velg én av de beskrevne matte-scoringene og vis den før start. «Avtalt scoring» alene er ikke en entydig regel.'},
 'master-96':{clarification:'Avklar hva som skjer når en angriper blir berørt, og hvor forsvarerne kan bevege seg. Disse reglene er ikke fastsatt i kilden.'},
 'master-104':{clarification:'Kilden sier at man skal lure andre til å tråkke/berøre en ball. Å tråkke på løse baller kan gi fall. Bruk ikke denne instruksjonen uten å avklare en trygg berøringsregel; ingen ny regel er lagt inn som originalinnhold.'},
 'master-110':{safety:'En seende voksen følger med på ferdselsområdet. Gå rolig og stopp ved kollisjonsfare; gi én tydelig beskjed om gangen.'},
 'master-113':{safety:'Avtal samme løpsretning rundt ringen og stopp ved trengsel. Unngå stup eller kroppskontakt i kampen om ballen i midten.'},
 'master-120':{tip:'Hold arbeidsfeltene adskilt, med fri plass bak den som rygger. Lagvarianten med én ball er fortsatt uavklart og er ikke erstattet med en gjettet bytteregel.'},
 'partner-hold-skulder-trakk-pa-taerne':{clarification:'Beskriv hva som teller som treff, kontaktkraft og bytte. Tittelen alene er ikke en trygg instruksjon om å tråkke på tær.'},
 'partner-utfall-mot-hverandre':{clarification:'Kilden beskriver bare startstilling. Skal partnerne holde hverandre, speile eller gi motstand? Gjennomføring må vises av trener før bruk.'},
 'partner-dra-ballen-ut-av-hendene':{clarification:'Avklar grep, motstand og stoppsignal. Dette er en partnerøvelse, ikke tillatt ballvinning i håndballkamp. Ingen rykk i ball, fingre eller armer.'},
 'partner-hoy-planke-trill-ball':{clarification:'Kilden beskriver startstilling og stabilitet, men ikke ballens rute eller rollebytte. Avtal og vis balltrillingen.'},
 'partner-kommandoplanke-med-ball-under-navlen':{clarification:'Hvilke kommandoer skal utføres? Kilden beskriver bare startstillingen og at ballen ikke skal berøres.'},
 'partner-superman-med-balltrill':{clarification:'Kilden beskriver startstilling og rolige løft, men ikke når eller hvordan ballen trilles mellom partnerne.'},
 'partner-benhev-med-partner':{clarification:'Kilden angir startstilling og kontrollert senking, men ikke partnerens aktive rolle. Ikke legg til dytt eller ytre belastning som antatt regel.'},
 'partner-makkerhopp-beina-inn-og-ut':{clarification:'Partnerens stilling og hoppmønster er ikke definert. Treneren må vise et trygt oppsett med plass til landing før bruk.'},
 'partner-arm-bein-hopp-rundt-makker':{clarification:'Det avtalte arm-/beinmønsteret og partnerens stilling mangler. Øvelsen trenger en demonstrasjon eller tydeligere kilde.'},
 'maalvakt-mageliggende-rotasjon':{clarification:'«Etter vist bevegelse» forutsetter en demonstrasjon som ikke følger med. Retning og kroppsstilling må avklares.'},
 'maalvakt-utfall-med-strikk':{clarification:'Festepunkt, hjelpere og kontroll av strikken er ikke beskrevet. Ikke gjennomfør ut fra teksten alene.'},
 'maalvakt-fjern-fluene':{safety:'Kilden sier myk ball og kontrollert kraft. Unngå kast mot ansikt/hode og vent til keeperen følger ballen før hvert kast.'}
};
export function withExerciseReview(e:Exercise):Exercise{
 const r=exerciseReview[e.id];if(!r)return e;
 return {...e,sections:[...e.sections,...(r.safety?[{label:'Sikkerhet – redaksjonell presisering',lines:[r.safety]}]:[]),...(r.clarification?[{label:'Treneravklaring',lines:[r.clarification]}]:[]),...(r.tip?[{label:'Organiseringstips – redaksjonell anbefaling',lines:[r.tip]}]:[])]};
}
