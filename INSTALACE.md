# Instalační návod

## Požadavky

- Node.js 16+ a npm
- Moderní webový prohlížeč (Chrome, Firefox, Safari, Edge)

## Instalace

### 1. Instalace závislostí

```bash
npm install
```

### 2. Spuštění vývojového serveru

```bash
npm run dev
```

Aplikace bude dostupná na: `http://localhost:5173`

### 3. Build pro produkci

```bash
npm run build
```

Build soubory budou v adresáři `dist/`

### 4. Náhled produkční verze

```bash
npm run preview
```

## První spuštění

1. **Otevřete prohlížeč** na `http://localhost:5173`
2. **Uvidíte registrační stránku** s dostupnými kurzy
3. **Přepněte na "Administrace"** pro admin panel

## Testování funkcionalit

### Test registrace
1. Klikněte na "Přihlásit se" u některého kurzu
2. Vyplňte formulář:
   - Jméno: Jan
   - Příjmení: Novák
   - Email: jan.novak@example.com
   - Oddělení: IT
3. Odešlete formulář
4. Sledujte změnu počtu (např. 0/20 → 1/20)

### Test kapacity
1. Přihlaste 20 účastníků na jeden kurz
2. Kurz by se měl automaticky uzavřít
3. Tlačítko "Přihlásit se" změní na "Kurz je plný"
4. Badge se změní z "Volné místa" na "Obsazeno"

### Test admin panelu
1. Přepněte na záložku "Administrace"
2. Klikněte na kurz pro rozbalení
3. Uvidíte seznam přihlášených
4. Vyzkoušejte "Odhlásit" účastníka
5. Sledujte změnu počtu

### Test exportu
1. V admin panelu klikněte na "Export CSV"
2. Stáhne se soubor s daty
3. Otevřete v Excelu/Google Sheets

### Test filtrace
1. Na hlavní stránce použijte filtry
2. "Volné" - zobrazí pouze kurzy s volnou kapacitou
3. "Obsazené" - zobrazí pouze plné kurzy
4. "Všechny" - zobrazí všechny kurzy

## Resetování dat

V admin panelu klikněte na "Reset dat" pro vymazání všech registrací.

## Řešení problémů

### Port 5173 je obsazený
```bash
# Vite automaticky zkusí další port (5174, 5175, ...)
# Nebo specifikujte port ručně:
npm run dev -- --port 3000
```

### Chyba při instalaci
```bash
# Smažte node_modules a zkuste znovu:
rm -rf node_modules package-lock.json
npm install
```

### Aplikace se nespustí
```bash
# Zkontrolujte verzi Node.js:
node --version  # Mělo by být 16+

# Zkuste vyčistit cache:
npm cache clean --force
npm install
```

## Podpora

Pro technickou podporu kontaktujte IT oddělení.
