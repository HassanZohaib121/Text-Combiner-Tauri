# Text Combiner

![Text Combiner Preview](public/og-image.png)

## Overview

**Text Combiner** is a simple web application that allows you to upload and merge multiple `.txt` files into a single document, directly in your browser. No data is sent to any server—everything is processed locally for your privacy and security.

---

## Features

- 📁 Upload multiple `.txt` files at once
- 🔀 Combine all files into a single document
- 📝 Preview the combined content before downloading
- 💾 Download the merged file as `combined-files.txt`
- 🛡️ 100% client-side: your files never leave your device

---

## Preview

![App Preview](public/og-image.png)

---

## How to Use

1. **Choose Files:** Click the "Choose Files" button and select one or more `.txt` files from your computer.
2. **Combine Files:** Click the "Combine Files" button to merge all selected files.
3. **Review:** The combined content will appear in the preview area.
4. **Download:** Click "Download Combined File" to save the result as a `.txt` file.
5. **Clear All:** Use the "Clear All" button to reset and start over.

> **Note:** Only `.txt` files are supported. Files are never uploaded to any server.

---

## Local Development

To run this project locally:

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd text-combiner
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the development server:**
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Build for Production

To build a static export:

```bash
npm run build
npm run start
```

The static site will be output to the `out/` directory.

---

## Project Info

- **Author:** [Hassan Zohaib](https://techpulseukltd.com)
- **Website:** [textcombiner.techpulseukltd.com](https://textcombiner.techpulseukltd.com/)

---

## License

This project is licensed under the MIT License.
