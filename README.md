# GitHub Copilot Training - Registrační systém

Komplexní webová aplikace pro správu registrací na školení GitHub Copilot.

## 🎯 Funkce

### Pro účastníky:
- **Přehled kurzů** - zobrazení všech dostupných termínů školení
- **Real-time obsazenost** - živé zobrazení počtu volných míst (např. 15/20)
- **Automatické uzavírání** - kurz se automaticky uzavře při naplnění kapacity
- **Jednoduchá registrace** - intuitivní formulář s validací
- **Filtrování** - možnost filtrovat kurzy podle dostupnosti
- **Responzivní design** - funguje na všech zařízeních

### Pro administrátory:
- **Přehled registrací** - kompletní seznam všech přihlášených účastníků
- **Export do CSV** - možnost exportovat data pro další zpracování
- **Správa účastníků** - možnost odhlásit účastníka z kurzu
- **Statistiky** - přehled obsazenosti a celkových čísel
- **Reset dat** - možnost resetovat všechna data

## 🚀 Rychlý start

### Instalace

```bash
npm install
```

### Spuštění aplikace

```bash
npm run dev
```

Aplikace bude dostupná na `http://localhost:5173`

### Build pro produkci

```bash
npm run build
```

## 📋 Strategie školení

### Plán pro 100 zaměstnanců

1. **5 základních termínů** - každý s kapacitou 20 lidí
2. **Offline školení** - osobní interakce, praktické cvičení
3. **Různé časové sloty** - ráno i odpoledne pro flexibilitu
4. **Různá místa** - rozložení po budově pro pohodlí

### Průběh registrace

1. **Otevření registrace** - zaměstnanci vidí všechny dostupné termíny
2. **Zobrazení kapacity** - každý termín ukazuje obsazenost (např. 12/20)
3. **Přihlášení** - vyplnění jednoduchého formuláře
4. **Potvrzení** - okamžité potvrzení registrace
5. **Automatické uzavření** - při dosažení 20/20 se termín automaticky uzavře

### Kontrola účastníků

- Jeden účastník může být přihlášen pouze na jeden termín
- Validace emailu - duplicitní registrace není možná
- Admin může odhlásit účastníka v případě potřeby

## 🏗️ Architektura

### Technologie
- **React 18** - moderní UI framework
- **Context API** - globální state management
- **LocalStorage** - perzistence dat (lze nahradit backend API)
- **CSS3** - moderní styling s gradientya animacemi

### Struktura projektu

```
src/
├── components/
│   ├── CourseCard.jsx          # Karta jednotlivého kurzu
│   ├── CourseList.jsx          # Seznam všech kurzů
│   ├── RegistrationForm.jsx    # Registrační formulář
│   └── AdminPanel.jsx          # Administrační rozhraní
├── context/
│   └── CourseContext.jsx       # State management
├── data/
│   └── coursesData.js          # Definice kurzů
├── styles/
│   ├── App.css                 # Hlavní styly
│   ├── CourseCard.css          # Styly karet
│   ├── CourseList.css          # Styly seznamu
│   ├── RegistrationForm.css    # Styly formuláře
│   └── AdminPanel.css          # Styly admin panelu
├── BioStories.jsx              # Hlavní komponenta
├── main.jsx                    # Entry point
└── index.css                   # Globální styly
```

## 🔧 Konfigurace

### Úprava kurzů

Kurzy lze upravit v souboru `src/data/coursesData.js`:

```javascript
export const initialCourses = [
  {
    id: 1,
    name: "GitHub Copilot - Základy",
    date: "2024-01-15",
    time: "9:00 - 12:00",
    location: "Místnost A1",
    capacity: 20,
    registered: 0,
    registrations: []
  },
  // další kurzy...
];
```

### Přidání nového kurzu

1. Otevřete `src/data/coursesData.js`
2. Přidejte nový objekt do pole `initialCourses`
3. Uložte a restartujte aplikaci

### Změna kapacity

Upravte hodnotu `capacity` u jednotlivých kurzů.

## 📊 Workflow

### 1. Příprava (před spuštěním registrace)
- Nastavte termíny kurzů
- Zkontrolujte kapacity
- Otestujte formulář

### 2. Registrace (otevřená pro zaměstnance)
- Zaměstnanci se přihlašují přes hlavní stránku
- Systém automaticky aktualizuje počty
- Plné kurzy se automaticky uzavřou

### 3. Monitoring (průběžně)
- Sledujte obsazenost v admin panelu
- Kontrolujte přihlášené účastníky
- Exportujte data podle potřeby

### 4. Den před školením
- Exportujte seznam účastníků
- Připravte prezenční listinu
- Pošlete připomenutí účastníkům

### 5. Po školení
- Označte účastníky jako proškolené
- Archivujte data
- Připravte další kolo (pokud potřeba)

## 🔐 Doporučení pro produkci

### Backend
Pro produkční nasazení doporučujeme nahradit LocalStorage:

1. **Firebase/Firestore** - rychlé nasazení, real-time synchronizace
2. **Supabase** - open-source alternativa Firebase
3. **Vlastní API** - Node.js + PostgreSQL/MongoDB

### Autentizace
- Přidat přihlášení přes firemní SSO
- Omezit admin panel pouze pro autorizované uživatele
- Implementovat role (admin, user)

### Notifikace
- Email potvrzení po registraci
- Připomenutí den před školením
- SMS notifikace (volitelně)

### Reporting
- Dashboard s grafy obsazenosti
- Export do více formátů (Excel, PDF)
- Automatické reporty pro management

## 🎨 Customizace

### Změna barev
Upravte CSS proměnné v `src/styles/App.css`:

```css
/* Primární barva */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Úspěch */
--success-color: #48bb78;

/* Chyba */
--error-color: #f56565;
```

### Přizpůsobení formuláře
Přidejte pole v `src/components/RegistrationForm.jsx`:

```javascript
const [formData, setFormData] = useState({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  department: '',
  // přidejte vlastní pole...
});
```

## 📱 Responzivita

Aplikace je plně responzivní a podporuje:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## 🐛 Řešení problémů

### Data se nemažou po restartu
- Data jsou uložena v LocalStorage
- Pro reset použijte tlačítko "Reset dat" v admin panelu
- Nebo v konzoli prohlížeče: `localStorage.clear()`

### Formulář nelze odeslat
- Zkontrolujte validaci všech povinných polí
- Ujistěte se, že email je ve správném formátu
- Zkontrolujte, že kurz není plný

### Chybí styly
- Ujistěte se, že jsou všechny CSS soubory importovány
- Zkontrolujte cestu k CSS souborům
- Restartujte dev server

## 📄 Licence

MIT License - použijte volně pro vaše potřeby.

## 🤝 Podpora

Pro otázky a podporu kontaktujte IT oddělení.

---

**Vytvořeno pro efektivní správu školení GitHub Copilot** 🚀
