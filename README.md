# 🟨 Neo-Brutalist Portfolio Generator

A loud, extremely unapologetic mobile portfolio generator. This app takes boring, unstructured resume data and violently parses it through an AI engine (OpenAI / OpenRouter) to instantly generate a high-contrast, strictly brutalist mobile portfolio.

> **Design Origin:** The precise HTML & TailwindCSS mockups were originally ideated and generated using **Stitch**, and then brought to life natively on mobile (React Native + Expo) via **AntiGravity**. 

---

## 👁️ Side-by-Side Comparison

<table align="center">
  <tr>
    <th align="center">Stitch Layouts (Web / Tailwind)</th>
    <th align="center">AntiGravity Build (Native Mobile)</th>
  </tr>
  <tr>
    <td align="center">
      <b>Input Screen</b><br/>
      <img src="./mockups/input/screen.png" width="300"/>
    </td>
    <td align="center" rowspan="5" valign="top">
      <br/>
      <video src="./real-app.webm" width="350" autoplay loop muted playsinline></video>
    </td>
  </tr>
  <tr>
    <td align="center">
      <b>Processing Screen</b><br/>
      <img src="./mockups/processing/screen.png" width="300"/>
    </td>
  </tr>
  <tr>
    <td align="center">
      <b>Portfolio Screen</b><br/>
      <img src="./mockups/portfolio/screen.png" width="300"/>
    </td>
  </tr>
  <tr>
    <td align="center">
      <b>Editor Screen</b><br/>
      <img src="./mockups/editor/screen.png" width="300"/>
    </td>
  </tr>
  <tr>
    <td align="center">
      <b>Share Screen</b><br/>
      <img src="./mockups/share/screen.png" width="300"/>
    </td>
  </tr>
</table>

---

## ⚡ Features

- **AI-Powered Extraction (OpenAI):** Dump raw resume text. The app uses LLMs under the hood to completely extract, structure, and categorize arbitrary information (Experience, Projects, Quirks, Skills) into structured JSON—bypassing empty templates.
- **Aggressive Brutalist UI:** Built on an unflinching design system. `4px` solid `#000000` borders, `0px` border radii, stark `#FFEC00` and `#FF00E6` offset shadows, and zero soft edges.  
- **Interactive Drag & Drop:** Uses heavily optimized `react-native-reanimated` and `react-native-draggable-flatlist`. Press and hold any portfolio section to collapse it and smoothly yank it up or down the page natively.
- **Live Inline Editing:** Don't like what the AI generated? Tap literally any text box, header, or project description on the final layout to edit it live in place.
- **Theme Editor Drawer:** Pop open the bottom drawer to aggressively swap out the entire color configuration (Yellow/Pink, Green/Blue, Dark Mode) instantly.

---

## 🛠️ Tech Stack

- **Framework:** React Native / Expo
- **AI Processing:** OpenRouter (`gpt-4o-mini` or equivalent JSON-structured models)
- **Animations:** `react-native-reanimated`, `react-native-gesture-handler`
- **Typography:** `Space Grotesk` (Headers), `IBM Plex Mono` (Body/Stats)

---

## 🚀 Running the App Locally

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Add API Keys:**
   Open `src/screens/ProcessingScreen.js` and insert your OpenRouter or OpenAI API key.

3. **Start Expo:**
   ```bash
   npx expo start --clear
   ```
   *Note: Because this relies on heavy native gesture handler modules, ensure you restart the bundler cleanly.*

---

*Built with raw energy. Stop making boring apps.*
