# Data sources and interpretation

The app contains no imported municipal service, population, safety or satisfaction dataset. Neighborhood quality scores, facility lists, people, posts and complaints are fictional seed records. Scores and issue counts are derived from those local SQLite rows only.

Area labels are recognizable local areas and districts, not a canonical boundary dataset; some correspond to formal mahalle names and some are locally used area names. Names were checked against municipal sources where available:

- Çankaya: the [municipal city guide](https://kentrehberi.cankaya.bel.tr/Harita) exposes geographic and neighborhood layers. Municipal records refer to Kavaklıdere and Yıldızevler as mahalle names; Bahçelievler is also listed in Çankaya municipal planning records.
- Keçiören: its [municipal market directory](https://www.kecioren.bel.tr/pazar-yerleri.html) labels Aşağı Eğlence as a mahalle.
- Yenimahalle: the [municipal neighborhood unit directory](https://www.yenimahalle.bel.tr/Icerik/semt-birimleri/48) lists Kentkoop Mahallesi within the Batıkent service area.
- Etimesgut: the [municipal assembly-area directory](https://etimesgut.bel.tr/etimesgut-toplanma-alanlari) lists Eryaman Mahallesi.
- Keçiören: municipal notices refer to Etlik and Ayvalı streets/areas; the [municipal market directory](https://www.kecioren.bel.tr/pazar-yerleri.html) also identifies local mahalle areas.
- Yenimahalle: municipal [service directories](https://www.yenimahalle.bel.tr/Icerik/pazar-yerleri/23) use Demetevler and Şentepe area names.
- Mamak: the [municipal muhtar directory](https://mamak.bel.tr/mamak/muhtarlarimiz/) lists Abidinpaşa; municipal records use Hüseyingazi Mahallesi.
- Altındağ: Ankara Büyükşehir Belediye records identify [Hacı Bayram and Anafartalar Mahallesi](https://s.ankara.bel.tr/bulten/2025_ocak_ayi_meclis_kararlari_e_dergi/files/basic-html/page29.html).

Map coordinates are approximate neighborhood-center points for navigation, not official boundary data or survey locations. The map uses OpenStreetMap standard tiles with visible attribution and should be used in accordance with the [OpenStreetMap tile usage policy](https://operations.osmfoundation.org/policies/tiles/). Complaint coordinates are illustrative seeded points; new resident reports remain private and do not appear on the public heat layer.

When adding real data, document its provider, date, license and geographic precision here, and keep it clearly separated from fictional records.
