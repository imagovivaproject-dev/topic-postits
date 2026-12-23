# 📌 ThreadPin *(by Imagoviva)*

> 🇬🇧 [English](README.md) | 🇮🇹 **Italiano** | 🇪🇸 [Español](README.es.md) | 🇫🇷 [Français](README.fr.md) | 🇩🇪 [Deutsch](README.de.md)

**Fissa ogni filo delle tue chat AI. Non perdere mai più un argomento.**

![ThreadPin board preview](docs/demo.gif)

Nelle conversazioni lunghe con l'AI è normale deviare su bug improvvisi, idee o domande laterali. **ThreadPin** offre al tuo assistente AI una **bacheca Post-it interattiva** e un sistema **Salva & Carica Conversazione** compatibile con **Google Antigravity, Claude Desktop / Code, Cursor, VS Code, Windsurf e Gemini CLI**.

---

## ✨ Cosa fa ThreadPin

- **📌 Post-it automatici ai cambi di argomento**: l'AI crea Post-it colorati (`Principale`, `Digressione`, `Idea`, `Decisione`, `Da riprendere`) e parcheggia automaticamente il filo precedente.
- **🔒 Modalità Focus accanto alla chat**: in Antigravity si apre focalizzato **solo sui Post-it del progetto corrente**, con 2 tab puliti (**`📌 Post-it`** | **`📁 Progetti`**).
- **📁 Progetti & Snapshot (`Salva su ThreadPin`)**: clicca **`💾 Salva chat`** (o scrivi `Salva su ThreadPin`) per salvare Post-it + riassunto con **`🧩 Cosa fa l'app`**, **`🔍 Esamina`**, **`📂 Carica in chat`** ed export/import `.json`.
- **⬇ Salva e ⬆ Importa (`.md` / `.json`)**: salva tutti i Post-it o il singolo Post-it in `~/Downloads` e reimporta `.md` o snapshot `.json` quando vuoi tramite **`⬆ Importa`**.
- **☁️ Vault Backup & Ripristino Completo**: in **`📁 Progetti`**, clicca **`☁️ Vault GitHub`** per salvare Post-it, Conversazioni e `PROGETTI.md` in `~/Documents/ThreadPin-Vault/` e sul tuo repo GitHub privato — poi usa **`⬇ Ripristina Vault`** su un nuovo computer o **`🔄 Ripristina Codice + Chat`** dentro **`🔍 Esamina`** per clonare il codice da GitHub e ricaricare tutta la conversazione.
- **🌐 Multilingua automatico**: rileva la lingua del computer (`IT`, `EN`, `ES`, `FR`, `DE`) con selettore manuale in **`?`**.

---

## 🚀 Scarica e Attiva in 3 Passi

### Requisiti
- [Node.js](https://nodejs.org/) `>= 20`

### Passo 1 — Ottieni la tua Beta Key gratuita
Vai su **[postits.imagoviva.dev](https://postits.imagoviva.dev)**, inserisci la tua email e copia la chiave (`IMV-...`).

### Passo 2 — Installazione in 1 Solo Comando (macOS / Linux)
```bash
curl -fsSL https://raw.githubusercontent.com/imagovivaproject-dev/topic-postits/main/install.sh | bash
```
Scarica ThreadPin, ti chiede la Beta Key, configura automaticamente tutte le AI installate (**Antigravity, Claude, Cursor, VS Code, Gemini CLI**) e crea backup `.bak` sicuri!

*(Oppure manualmente: `git clone https://github.com/imagovivaproject-dev/topic-postits.git && cd topic-postits && npm run setup`)*

---

## 💬 Community, Bug & Suggerimenti

- **[💬 Entra nella Community Discord](https://discord.gg/t5KUMQbF3)**
- **[🐛 Segnala un Bug (`beta@imagoviva.dev`)](mailto:beta@imagoviva.dev?subject=ThreadPin%20Bug%20Report)**
- **[💡 Suggerisci una Funzione (`beta@imagoviva.dev`)](mailto:beta@imagoviva.dev?subject=ThreadPin%20Feature%20Idea)**
- Oppure apri una [GitHub Issue](https://github.com/imagovivaproject-dev/topic-postits/issues).

---

## 📄 Licenza & Copyright

**Licenza Proprietaria "Solo Uso" — Tutti i diritti riservati.**
Copyright © 2026 **Franca Roscilli — Imagoviva** ([LICENSE](LICENSE)) · `imagovivaproject@gmail.com`.
