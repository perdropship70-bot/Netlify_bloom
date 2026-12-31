/*
# Expand construction catalog (8 more products) + enable real-time-ish stock fields

1. Modified Tables
- `products`: 8 additional rows appended if their Uzbek name is not yet present:
  sand, gravel, rebar steel, PVC pipes, roof tiles, mineral-wool roll (insulation),
  electrical cable set, chrome faucet (plumbing), cordless drill.
  (9 total attempted; IDs generated, names stable for idempotency check.)

2. Security changes
- none (public read / staff write unchanged).

3. Notes
- Prices in UZS integers.
- Uzbek apostrophes escaped as '' inside SQL strings.
*/

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM products WHERE name_uz = 'Tog‘ Qumi (Cartosh)')
  THEN
    INSERT INTO products (name_uz, name_ru, name_en, name_tr, description_uz, description_ru, description_en, description_tr, category, price, old_price, image, images, stock, rating, reviews, sales, views, badge, created_at) VALUES
    ('Tog‘ Qumi (Cartosh)', 'Карьерный песок', 'Quarry Sand', 'Ocak Kumü',
     'Fondament va suvoq ishlari uchun yuvilmagan tog‘ qumi. 1 tonna, elakdan o‘tkazilgan, gil aralashmasi kam.',
     'Непромытый карьерный песок для фундамента и штукатурки. 1 тонна, просеянный, малое содержание глины.',
     'Unwashed quarry sand for foundations and plastering. 1 ton, sieved, low clay content.',
     'Temel ve sıva işleri için yıkanmamış ocak kumü. 1 ton, elenmiş, az kil içeriği.',
     'materials', 185000, NULL,
     'https://images.pexels.com/photos/38862399/pexels-photo-38862399.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
     '[]', 500, 4.6, 74, 1890, 9800, NULL, now() - interval '95 days'),
    ('Shag‘al 5-20mm', 'Гравий 5-20мм', 'Gravel 5-20mm', 'Çakıl 5-20mm',
     'Fondament va drenaj ishlari uchun duradgorlik shag‘ali. 1 tonna, yuvilgan, yaxlit fraksiya.',
     'Гравий для фундамента и дренажа. 1 тонна, промытый, однородная фракция.',
     'Gravel for foundations and drainage. 1 ton, washed, uniform grade.',
     'Temel ve drenaj için çakıl. 1 ton, yıkanmış, homojen fraksiyon.',
     'materials', 340000, NULL,
     'https://images.pexels.com/photos/11160727/pexels-photo-11160727.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
     '[]', 320, 4.7, 58, 940, 7400, NULL, now() - interval '88 days'),
    ('Armatura 12mm (Po‘lat)', 'Арматура 12мм (сталь)', 'Rebar Steel 12mm', 'İnşaat Demiri 12mm',
     'A500S markali armatura — fundament va monolit devorlar uchun. 12 mm diametr, 11.7 m shtanga.',
     'Арматура класса А500С — для фундамента и монолитных стен. Диаметр 12 мм, пруток 11.7 м.',
     'A500S grade rebar — for foundations and monolithic walls. 12 mm diameter, 11.7 m bar.',
     'A500S sınıfı inşaat demiri — temel ve monolit duvarlar için. 12 mm çap, 11.7 m çubuk.',
     'materials', 1290000, 1350000,
     'https://images.pexels.com/photos/46167/iron-rods-reinforcing-bars-rods-steel-bars-46167.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
     '[]', 450, 4.9, 203, 2760, 22100, 'Hit', now() - interval '110 days'),
    ('PVC Quvur 110mm', 'Труба ПВХ 110мм', 'PVC Pipe 110mm', 'PVC Boru 110mm',
     'Kanalizatsiya uchun PVC quvur — 110 mm diametr, 3 m uzunlik, kavshaklar bilan. Zanglamaydi, yengil.',
     'Канализационная труба ПВХ — диаметр 110 мм, длина 3 м, с фитингами. Не ржавеет, лёгкая.',
     'PVC sewage pipe — 110 mm diameter, 3 m length, with fittings. Rust-proof, lightweight.',
     'Kanalizasyon PVC boru — 110 mm çap, 3 m uzunluk, bağlantılı. Paslanmaz, hafif.',
     'materials', 96000, NULL,
     'https://images.pexels.com/photos/29301874/pexels-photo-29301874.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
     '[]', 210, 4.6, 91, 1120, 8600, NULL, now() - interval '72 days'),
    ('Metal Cherepitsa', 'Металлочерепица', 'Metal Roof Tiles', 'Metal Kiremit',
     'Tom yopish uchun metall cherepitsa — polimer qoplamali, rangi o‘chmaydi. 1 m², 0.5 mm po‘lat.',
     'Металлочерепица для кровли — с полимерным покрытием, не выцветает. 1 м², сталь 0.5 мм.',
     'Metal roof tiles — polymer coated, fade-resistant. 1 m², 0.5 mm steel.',
     'Çatı için metal kiremit — polimer kaplamalı, solmaz. 1 m², 0.5 mm çelik.',
     'finishing', 148000, 165000,
     'https://images.pexels.com/photos/29114658/pexels-photo-29114658.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
     '[]', 340, 4.7, 129, 1450, 12800, 'Aksiya', now() - interval '58 days'),
    ('Izolyatsiya Rollasi', 'Рулонная изоляция', 'Insulation Roll', 'Yalıtım Rulosu',
     'Tom va devorlar uchun folga qatlamli izolyatsiya rollasi — 10 m x 1.2 m, issiqlikni 40% gacha saqlaydi.',
     'Рулонная изоляция с фольгой для кровли и стен — 10 м × 1.2 м, сохраняет до 40% тепла.',
     'Foil-backed insulation roll for roofs and walls — 10 m × 1.2 m, retains up to 40% heat.',
     'Çatı ve duvarlar için folyo kaplamalı yalıtım rulosu — 10 m × 1.2 m, %40''a kadar ısı tutar.',
     'materials', 112000, NULL,
     'https://images.pexels.com/photos/4488351/pexels-photo-4488351.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
     '[]', 190, 4.5, 47, 680, 5900, NULL, now() - interval '40 days'),
    ('Elektr Kabeli 3x2.5', 'Электрический кабель 3x2.5', 'Electrical Cable 3x2.5', 'Elektrik Kablosu 3x2.5',
     'Bakar kabel — 3 xilaga, 2.5 mm kesim. Uy simlarini almashtirish uchun ideal, 100 m g‘altak.',
     'Медный кабель — 3 жилы, сечение 2.5 мм. Идеален для замены проводки, моток 100 м.',
     'Copper cable — 3 cores, 2.5 mm cross-section. Ideal for rewiring, 100 m spool.',
     'Bakır kablo — 3 damar, 2.5 mm kesit. Tesisatı değiştirmek için ideal, 100 m makara.',
     'tools', 940000, NULL,
     'https://images.pexels.com/photos/11404176/pexels-photo-11404176.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
     '[]', 95, 4.8, 66, 780, 9100, NULL, now() - interval '33 days'),
    ('Xrom Aralash Kvratka', 'Смеситель хром', 'Chrome Faucet', 'Krom Batarya',
     'Santexnika uchun xrom kvratka — keramik kranship, oqim tejovchi, 5 yil kafolat.',
     'Хромированный смеситель — керамический картридж, экономия воды, гарантия 5 лет.',
     'Chrome faucet — ceramic cartridge, water-saving, 5-year warranty.',
     'Krom batarya — seramik kartuş, su tasarrufu, 5 yıl garanti.',
     'tools', 178000, 210000,
     'https://images.pexels.com/photos/18071800/pexels-photo-18071800.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
     '[]', 64, 4.6, 88, 560, 7200, 'Aksiya', now() - interval '22 days'),
    ('Akkumulyator Burg‘i 21V', 'Аккумуляторный шуруповёрт 21В', 'Cordless Drill 21V', 'Akülü Matkap 21V',
     'Ikki batareyali burg‘i — 21V, 45 Nm moment, 2 tezlik rejimi, LED chiroq va lichka ko‘rpa bilan.',
     'Шуруповёрт с двумя батареями — 21В, момент 45 Н·м, 2 скорости, LED-фонарь и кейс в комплекте.',
     'Cordless drill with two batteries — 21V, 45 Nm torque, 2-speed, LED light and case included.',
     'İki akülü matkap — 21V, 45 Nm tork, 2 hız, LED ışık ve çanta dahil.',
     'tools', 560000, 690000,
     'https://images.pexels.com/photos/30413428/pexels-photo-30413428.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
     '[]', 38, 4.8, 152, 1320, 15400, 'Hit', now() - interval '15 days');
  END IF;
END $$;
