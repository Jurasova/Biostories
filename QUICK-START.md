# Quick Start Guide - GitHub Copilot Školení

Rychlý průvodce pro správce systému.

## 🚀 5 kroků k úspěchu

### Krok 1: Instalace (5 minut)
```bash
npm install
npm run dev
```

### Krok 2: Konfigurace termínů (10 minut)
Upravte soubor `src/data/coursesData.js`:
- Nastavte reálná data
- Upravte časy
- Zadejte místnosti
- Zkontrolujte kapacity

### Krok 3: Otestujte systém (15 minut)
- [ ] Vytvořte testovací registraci
- [ ] Ověřte email validaci
- [ ] Otestujte admin panel
- [ ] Vyzkoušejte export CSV
- [ ] Zkontrolujte responzivitu na mobilu

### Krok 4: Spusťte registraci (2 minuty)
- [ ] Odešlete email zaměstnancům
- [ ] Zveřejněte na intranetu
- [ ] Sdílejte odkaz na systém

### Krok 5: Monitoring (denně 10 minut)
- [ ] Zkontrolujte obsazenost
- [ ] Řešte problémy
- [ ] Odpovězte na dotazy

## 📊 Checklist před spuštěním

### Týden před
- [ ] Systém nainstalován a funkční
- [ ] Termíny nakonfigurovány
- [ ] Testování dokončeno
- [ ] Komunikační email připraven

### Den spuštění
- [ ] Systém běží
- [ ] Email odeslán
- [ ] Intranet aktualizován
- [ ] Helpdesk informován

### Během registrace
- [ ] Denní kontrola obsazenosti
- [ ] Odpovědi na dotazy
- [ ] Řešení problémů
- [ ] Týdenní report pro management

### Den před školením
- [ ] Export účastníků
- [ ] Reminder email
- [ ] Příprava materiálů
- [ ] Kontrola místností

## 🎯 Klíčové metriky

**Sledujte:**
- Počet registrovaných / 100
- Obsazenost jednotlivých termínů
- Počet neregistrovaných
- Technické problémy

**Cíl:**
- 100% registrovaných do 2 týdnů
- Rovnoměrné rozložení účastníků
- Minimální technické problémy

## ⚡ Rychlé akce

### Účastník chce změnit termín
1. Admin panel → rozbalte kurz
2. Najděte účastníka → Odhlásit
3. Účastník se přihlásí na nový termín

### Kurz je plný, potřebujeme více míst
1. Upravte `capacity` v `coursesData.js`
2. Nebo přidejte nový termín
3. Restartujte aplikaci

### Export dat pro školení
1. Admin panel → "Export CSV"
2. Otevřete v Excelu
3. Filtrujte podle termínu
4. Vytiskněte prezenční listinu

## 📞 Kontakty

**Technická podpora**: IT oddělení
**Organizační dotazy**: HR oddělení
**Lektoři**: [jména a kontakty]

## 🔗 Odkazy

- **Registrace**: http://localhost:5173
- **Admin panel**: http://localhost:5173 → Administrace
- **Dokumentace**: README.md
- **Strategie**: STRATEGIE-SKOLENI.md

---

**Pro více informací** viz README.md a STRATEGIE-SKOLENI.md
