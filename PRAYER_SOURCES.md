# Sources of the prayer texts

Checked online on 2026-12-31. This covers all eighteen languages: the original eight in
`src/prayer-data.js` (English, Latin, Spanish, French, Italian, German, Portuguese, Polish)
and the ten in `src/lang/`.

"Compendium" is the Compendium of the Catechism of the Catholic Church on vatican.va, whose
appendix prints the common prayers in each language.

- **Changed**: the app's text was replaced or corrected to match the source.
- **Added**: the app had no text before.
- **Matches**: compared with the source and left as it was.
- **Earlier check**: compared by the session that added the language, against the source named; not compared again.

Texts are divided into lines to fit the app's panes. No native speaker has read them.
Weak sources are marked; replace those texts if a better edition turns up.

## English (en)
- Matches: Our Father, Hail Mary, Glory Be, Kyrie, Gloria, Sanctus, Agnus Dei, Lord I am not worthy, Memorare, Angelus, Act of Contrition. usccb.org (Texts for Order of Mass Settings, Prayers), Compendium
- Changed: Apostles' Creed, Nicene Creed and Confiteor, joining words and punctuation only. usccb.org/prayers, Roman Missal
- Changed: Salve Regina, "mourning and weeping" was missing. Compendium, vaticannews.va
- Changed: Regina Caeli. usccb.org
- Changed: Sub Tuum, "protection" (the app had "patronage", also in use). Compendium, vaticannews.va
- Changed: Anima Christi, "malignant enemy". corpuschristisouthriver.org, mysteriesoffaith.org

## Latin (la)
- Matches: everything but the lines below. Compendium, Missale Romanum
- Changed: Apostles' Creed, "ad inferos". Nicene Creed, "exspecto". Regina Caeli, ending "Per Christum". Compendium

## Spanish (es)
- Matches: Hail Mary, Glory Be, Apostles' Creed, Kyrie, Sanctus, Agnus Dei, Lord I am not worthy, Anima Christi. Ordinario de la Misa (bishops of Spain), Compendium
- Changed: Our Father, Nicene Creed, Confiteor, Gloria. Ordinario de la Misa (bishops of Spain)
- Changed: Salve Regina, Regina Caeli, Memorare, Sub Tuum, Angelus, Act of Contrition. Compendium, vaticannews.va

## French (fr)
- Matches: Hail Mary, Kyrie, Lord I am not worthy. Roman Missal of 2021
- Changed: Our Father, "ne nous laisse pas entrer en tentation", in use since 3 December 2017. eglise.catholique.fr, dioceseparis.fr
- Changed: Glory Be. Dioceses of Luçon (egliseenvendee.fr), Metz and Rimouski
- Changed: Apostles' Creed, Nicene Creed, Confiteor, Gloria, Sanctus, Agnus Dei. Roman Missal of 2021: eglise.catholique.fr, diocese-grenoble-vienne.fr. The Confiteor has no "through my most grievous fault" line, so one line stays empty
- Changed: Salve Regina, Regina Caeli, Memorare, Sub Tuum, Anima Christi, Angelus, Act of Contrition. Compendium

## Italian (it)
- Matches: Hail Mary, Kyrie, Sanctus, Agnus Dei, Lord I am not worthy. Messale Romano 2020
- Changed: Our Father ("non abbandonarci alla tentazione"), Nicene Creed, Confiteor, Gloria. Messale Romano 2020: chiesacattolica.it, diocesialessandria.it, updueville.it
- Changed: Glory Be, Apostles' Creed, Salve Regina, Regina Caeli, Memorare, Anima Christi, Angelus, Act of Contrition (now "Atto di dolore"). Compendium
- Changed: Sub Tuum. vaticannews.va

## German (de)
- Matches: Our Father, Hail Mary, Kyrie, Agnus Dei, Lord I am not worthy. Messbuch, Erzbistum Köln
- Changed: Apostles' Creed. The app had the Protestant wording "christliche Kirche". Messbuch, vaticannews.va
- Changed: Nicene Creed, Confiteor, Gloria, Sanctus. Messbuch texts at redemptoristen.com
- Changed: Glory Be, Salve Regina, Regina Caeli, Memorare, Sub Tuum, Anima Christi, Angelus, Act of Contrition. Compendium, vaticannews.va

## Portuguese (pt)
Portugal's texts, not Brazil's (John's choice, 2026-12-31). Spelling follows the current missal: "Vos" for the person
addressed, "vossa" in lower case, and "Ámen" throughout, which the missal prints as "Amen".
- Matches: Agnus Dei, Lord I am not worthy. Ordinário da Missa (2022), liturgia.pt/ordinario/ordinario.pdf
- Changed: Our Father, Apostles' Creed, Nicene Creed, Confiteor, Kyrie, Gloria, Sanctus. Ordinário da Missa (2022), liturgia.pt
- Changed: Hail Mary, Glory Be, Salve Regina, Regina Caeli, Memorare, Sub Tuum, Anima Christi, Angelus, Act of Contrition. Portuguese Compendium. The Act of Contrition is Portugal's usual one, not a translation of the Latin, so its lines match the other languages only loosely

## Polish (pl)
- Matches: Hail Mary, Glory Be, Sanctus, Agnus Dei, Lord I am not worthy. Polish bishops' unified prayer texts (2020), Order of Mass at opoka.org.pl
- Changed: Our Father, "odpuść" and "odpuszczamy". Polish bishops' unified prayer texts
- Changed: Apostles' Creed, Nicene Creed, Confiteor, Kyrie, Gloria. Polish bishops' unified prayer texts, opoka.org.pl
- Changed: Salve Regina, Regina Caeli, Memorare, Sub Tuum, Angelus. Polish bishops' unified prayer texts, diecezja.zamojskolubaczowska.pl
- Changed: Anima Christi, Act of Contrition. Polish Compendium (copy at parafiaizdebki.y0.pl)

## Czech (cs)
- Matches: Our Father, Hail Mary, Glory Be, Apostles' Creed, Confiteor, Sanctus, Agnus Dei, Lord I am not worthy. liturgie.cz (mešní řád), m.liturgie.cz/misal/mesnirad.htm, pastorace.cz, ado.cz, farnostrudoltice.cz/modlitby
- Changed: Act of Contrition. Rite of penance on liturgie.cz (Liturgie svátosti smíření krok za krokem). "(a)" marks the feminine ending, as printed there.
- Earlier check: the rest. Olomouc archdiocese (ado.cz), Kancionál

## Hungarian (hu)
- Matches: Hail Mary, Sanctus, Agnus Dei, Lord I am not worthy. katolikus.hu (A szentmise állandó részei), liturgia.hu, ppek.hu
- Changed: Our Father, first words only ("Mi Atyánk"). Same sources
- Changed: Glory Be. ppek.hu, katolikus.hu/lelkiseg/lelkiseg-40, hartinger.hu
- Changed: Act of Contrition. orszagutiferencesek.hu (gyóntatás), ppek.hu
- Earlier check: the rest. katolikus.hu, Magyar Katolikus Lexikon

## Slovak (sk)
- Matches: Hail Mary, Glory Be, and the Our Father except its last word, now "Zlého" as the bishops print it. liturgia.kbs.sk (Pobožnosti)
- Matches: Sanctus, Agnus Dei, Lord I am not worthy. misal.kbs.sk
- Matches: Act of Contrition (short form). tulipan.fara.sk, modrykostol.fara.sk, lietava.fara.sk
- Changed: Salve Regina. mojemodlitby.sk, tvlux.sk, milosrdenstvo.sk, farnostkanianka.sk
- Changed: Memorare. farnostkanianka.sk booklet (imprimatur, Bratislava, 20 September 2010, no. 320/2010), mojemodlitby.sk
- Changed: Anima Christi, three lines. sk.wikipedia.org (Duša Kristova), which cites the Jednotný katolícky spevník
- Earlier check: the rest. liturgie.cz, liturgia.kbs.sk

## Swahili (sw)
- Matches: Our Father, Hail Mary, Act of Contrition. mariademattias.or.tz/prayers (Bagamoyo, Tanzania)
- Matches: Kyrie (published litanies), Lord I am not worthy (stvpp.org, Swahili Order of Mass)
- Changed: Sanctus and Agnus Dei, one word each. stvpp.org, Swahili Order of Mass
- Changed: Sub Tuum, two words. mkatolikileo.com/sala/23
- Added: Nicene Creed. mkatolikileo.com/sala/22; agrees with stvpp.org, small differences from the text on sw.wikipedia.org
- Added: Memorare. Carmelites in Tanzania, ocarmtz.wordpress.com. One source
- Added: Anima Christi. katoliki.ackyshine.com, spelled "Kristu" as in the rest of the app. **Weak source**
- Earlier check: the rest. Swahili Catholic prayer pages

## Tagalog (tl)
- Matches: Confiteor. Opus Dei Tagalog Missalette (multimedia.opusdei.org). It has no "through my fault" lines, so two lines stay empty
- Added: Sub Tuum. Legion of Mary, legionofmary.ie (Filipino Tagalog Prayer)
- Added: Anima Christi. Opus Dei Tagalog Missalette, tl.wikipedia.org
- Added: Memorare. "Gabay sa Pamimintuho" booklet on pdfcoffee.com. **Weak source**: several versions are in use and none is standard
- Added: Act of Contrition. "Gabay sa Pangungumpisal" and similar Philippine confession guides. **Weak source**: publisher not known
- Earlier check: the rest. Parish Orders of Mass, katolsk.no

## Romanian (ro)
- Matches: Our Father (opusdei.org), Hail Mary, Glory Be (vatican.va Compendium, ercis.ro), Gloria (ercis.ro, Rânduiala sfintei Liturghii)
- Changed: Apostles' Creed, four lines. ercis.ro, vatican.va Compendium
- Changed: end of the Regina Caeli prayer, "bucuria vieții veșnice". ercis.ro (Preces), credinta-catolica.ro; the Compendium prints "bucuria învierii", which is further from the Latin
- Earlier check: the rest. ercis.ro, vatican.va Compendium

## Croatian (hr)
- Matches: Our Father, Hail Mary, Glory Be, Apostles' Creed. ofm.hr/osnovne-molitve, zdp.hr, prayer book of the military ordinariate (vojni-ordinarijat.hr)
- Matches: Sanctus, Agnus Dei, Lord I am not worthy. isusovcidubrovnik.com, arhiva.zupa-svkriz.hr, Zagreb ordination booklet (cdn-ika.hkm.hr)
- Earlier check: the rest. Croatian parish Orders of Mass, molitva.hr, hkm.hr

## Dutch (nl)
- Matches: Our Father, Hail Mary. rkliturgie.nl
- Matches: Glory Be. sintelisabethparochie.nl, erzdioezese-wien.at (Dutch basic prayers)
- Matches: Apostles' Creed, Nicene Creed. rkkerk.nl/geloof/geloofsbelijdenis
- Matches: Sanctus, Agnus Dei, Lord I am not worthy. sintjandenbosch.nl (Misboekje), kerknet.be, augustinusparochiebreda.nl
- Earlier check: the rest. rkliturgie.nl, diocesan Mass booklets

## Vietnamese (vi)
- Matches: Our Father, Confiteor, Kyrie, Gloria, Nicene Creed, Agnus Dei, Lord I am not worthy. Order of Mass at giaophanthanhhoa.net (diocese of Thanh Hóa) and cdcgvietnamlondon.org (translation approved by the Holy See, 10 May 2005)
- Matches: Sanctus. vntaiwan.catholic.org.tw, hddmvn.net
- Earlier check: the rest. Vatican News, Vietnamese parish prayer books

## Indonesian (id)
- Matches: Hail Mary, Glory Be, Angelus, Act of Contrition (Puji Syukur 25). majalahhidup.com, imankatolik.or.id, parokijetis.com
- Matches: Apostles' Creed. liturgikatolik.com
- Matches: Salve Regina, the sung form. katedral-pwt.or.id. The Puji Syukur also has a form closer to the Latin (id.wikipedia.org, Salve Regina)
- Changed: end of the Regina Caeli prayer, "pengantara kami". majalahhidup.com, parokipulogebang.org
- Changed: Memorare. Indonesian Compendium, vatican.va (archive_compendium-ccc_id.pdf)
- Changed: Anima Christi. Puji Syukur 212 (lagumisa.web.id) and the Compendium. It says "us", not "me", and has no line for "and bid me come to thee"
- Changed: Sub Tuum. Compendium text as quoted on id.wikipedia.org; katedral-pwt.or.id agrees except for "Bunda Kristus"
- Earlier check: the Mass texts. Published Tata Perayaan Ekaristi

# Guided Chaplet and Rosary (`src/guided-texts.js`)

Added from published sources on 2027-01-02, except where a line says otherwise. No native speaker has read them.
A prayer missing in a language had no reliable published text; do not fill it in from memory.

**Permission.** The Marian Fathers of the Immaculate Conception hold the copyright of the English and
Spanish translations of the Divine Mercy Chaplet and require written permission for websites and apps
(marian.org/house/copyright). Those two texts are therefore not in this public repository and must not go
on the website. Their sources: vaticannews.va, thedivinemercy.org, usccb.org (English); vaticannews.va,
ladivinamisericordia.org (Spanish).

**Missing.** Chaplet opening prayer: la, de, pt, hr, hu, cs, sk, ro. "O Blood and Water": la. Closing prayer:
la, de, hu, cs, ro. "Jesus, I trust in You": la. All four are optional parts of the Chaplet.

- **en**: Rosary: Compendium. Fatima prayer: rosaryconfraternity.org (Dominicans)
- **la**: Mysteries: Nationale Raad voor Liturgie (rkliturgie.nl). Closing prayer: Compendium. Fatima prayer: rosarycenter.org (Dominicans). Chaplet: preces-latinae.org, la.wikisource.org
- **es**: Rosary: Compendium. Fatima prayer: Shrine of Fatima (fatima.pt)
- **fr**: Rosary: Compendium. Fatima prayer: Shrine of Fatima. Chaplet: soeurfaustine.fr (imprimatur Cracow 1998), diocese-sion.ch; closing prayer from paroissedethiviers.diocese24.fr. The closing prayer and "O Blood and Water" say "vous", the others "tu", as in the sources
- **it**: Rosary: Compendium. Fatima prayer: dioceses of Trieste and Alessandria. Chaplet: suorfaustina.it, vaticannews.va. **Weak source**: opening prayer, preghiamo.org (a shorter form)
- **de**: Rosary: Compendium. Fatima prayer: rosarycenter.org, two commas added. Chaplet: vaticannews.va, kath-kirche-kaernten.at, abtei-maria-frieden.de
- **pt**: Rosary: Compendium, spelling updated to the current rules. Fatima prayer: Shrine of Fatima. Chaplet: closing prayer from the Mártires parish, Lisbon; the rest from Portuguese church pages
- **pl**: Mysteries: misyjne.pl and parish lists. Closing prayer: diocese of Zamość-Lubaczów. Fatima prayer: Polish bishops' unified prayers. Chaplet: faustyna.pl, Polish bishops' unified prayers (2020), the Diary
- **id**: Mysteries: Legio Maria Senatus Bejana Rohani, diocese of Surabaya, tirto.id. Fatima prayer: imankatolik.or.id. Chaplet: simo.kas.or.id, parokipik.org
- **tl**: Mysteries: parish of San Sebastian; **Weak source**: Mysteries of Light, a blog. Fatima and closing prayers: rosarycenter.org (Dominicans); this older Fatima wording prays for the souls in purgatory. Chaplet: apostleshipofprayerstpiusx and the San Lázaro de Betania prayer guide (imprimatur Manila 1982)
- **vi**: Mysteries: vaticannews.va. Fatima and closing prayers: diocese of Bùi Chu (gpbuichu.org), with the versicle of the app's Angelus. Chaplet: longchuathuongxot.vn (prayer book of 2024)
- **nl**: Mysteries: Nationale Raad voor Liturgie. Closing prayer: sintfranciscusparochie.com, with the versicle of the app's Angelus. Chaplet: sintelisabethparochie.nl, kerknet.be
- **hr**: Mysteries and Fatima prayer: dominikanci.hr, hkm.hr. Closing prayer: parish of Sts. Simon and Jude, Bokanjac (zupa-ssjta.hr). Chaplet: hkm.hr (imprimatur of the bishops' conference, 2014). **Weak source**: Chaplet closing prayer, krunica.com
- **hu**: Rosary: Hungarian bishops' conference (katolikus.hu). Chaplet: isteniirgalmassag.hu, diocese of Pécs; "O Blood and Water" from kattima.hu
- **cs**: Mysteries: kancional.cz (official hymnal). Fatima prayer: katolik.cz. Closing prayer: ruzence.cz, with the versicle of the app's Angelus. Chaplet: kmbm.cz (Sisters of Our Lady of Mercy)
- **sk**: Mysteries and Fatima prayer: parish of Rajecké Teplice. Closing prayer: First Catholic Slovak Union (fcsu.com), "Amen" added. Chaplet: milosrdenstvo.sk (approved by the bishops' liturgical commission, 2009); "O Blood and Water" from the parish of Udavské. **Weak source**: Chaplet closing prayer, slovenskydohovorzarodinu.sk
- **ro**: Rosary: ercis.ro (prayer book), Mysteries of Light from the parish Adormirea Maicii Domnului, Iași (amdis.ro). Chaplet: lumea.catholica.ro. Spelled with the comma-below letters
- **sw**: Mysteries: salazetu.blogspot.com, same list on nenolafaraja.wordpress.com. Fatima prayer: vaticannews.va. Chaplet: near-identical on vaticannews.va and cccfvijana.blogspot.com. **Weak source**: Rosary closing prayer (mycatholic.life, a translation) with the versicle of the app's Angelus; Chaplet opening and closing (nenolafaraja.wordpress.com); "O Blood and Water" (scribd.com)
- "Jesus, I trust in You" and the Chaplet's names: the sources above, jesustrust.info, and milosierdzieboze.pl for Latin
- The Rosary's names are the ordinary ones used by the same sources
