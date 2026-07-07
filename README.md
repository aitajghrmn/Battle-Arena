# ⚔️ Battle Arena (RPG Logic Engine)

Bu layihə, kiçik bir rol-oyununun (RPG) daxili məntiq mühərrikini modelləşdirir. Sistem qrafik interfeys olmadan, sırf **JavaScript ES6 Class** strukturu üzərində qurulmuşdur. Layihə daxilində OOP (Obyektyönümlü Proqramlaşdırma) prinsipləri, Enkapsulyasiya, İrsi varislik (Inheritance), Statik metodlar və Gözlənilməz tip çevrilmələri (Symbol.toPrimitive) tətbiq olunub.

---

## 🚀 Xüsusiyyətlər (Features)

* **Baza Sinif (`Character`):** Bütün qəhrəmanların ortaq atributlarını (Ad, HP, Güc) idarə edir.
* **Təhlükəsiz Setterlər:** `TypeError` yoxlamaları ilə yanlış tipli məlumatların daxil edilməsinin qarşısını alır.
* **İrsi Varislik (Inheritance):** `Warrior` (Döyüşçü) və `Mage` (Sehrbaz) alt sinifləri `super()` vasitəsilə baza sinifdən törəyir və özünəməxsus mexanikalara malikdir.
* **Mərkəzi Döyüş Sistemi:** Sinif instansiyalarından asılı olmayan `static` döyüş məntiqi.
* **Ağıllı Tip Çevrilməsi:** `Symbol.toPrimitive` sayəsində obyekt sətir daxilində təsvir, rəqəm daxilində isə HP dəyərini qaytarır.

---

## 🛠️ Layihə Strukturu

```text
├── arena.js          # Bütün Class strukturlarını və döyüş məntiqini saxlayan əsas fayl
└── README.md         # Layihə haqqında sənədləşmə
