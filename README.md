# 🚀 Rohit Chourey — Full Stack Web Developer Portfolio

A modern, responsive, and recruiter-ready **Full Stack Web Developer Portfolio** built with **Next.js 15**, **React 19**, **Tailwind CSS v4**, and **Framer Motion**.

It features a **dual-theme switcher (Cyber Cyan / Obsidian Gold)**, an interactive **ATS-friendly Resume page (`/resume`) with 1-page A4 PDF export**, professional & personal project showcases, a timeline of work experience, technical skills with proficiency bars, GitHub stats, and direct recruiter contact options.

---

## 🌐 Live Demo

- **Portfolio:** [rohit-chourey-next-portfolio0809.vercel.app](https://rohit-chourey-next-portfolio0809.vercel.app/)
- **Resume Page:** [`/resume`](https://rohit-chourey-next-portfolio0809.vercel.app/resume) *(View & Download 1-Page ATS PDF)*

---

## 📸 Preview

![Portfolio Preview](https://github.com/user-attachments/assets/7727bdbc-adc5-4d93-8318-4e2840daa7a1)

---

## ✨ Key Features

- **🎨 Dual-Theme Switcher** — Switch seamlessly between **Cyber Cyan** (`#050816`) and **Obsidian Gold** (`#09090b`) themes using CSS custom properties with `localStorage` persistence.
- **📄 Built-in ATS Resume (`/resume`)** — Clean, single-page A4 resume built with `Geist`/`Inter` typography and print CSS (`@media print`) for **header/footer-free PDF download** straight from the browser, plus a Google Drive backup link.
- **🧭 Smart Navigation** — Glassmorphic sticky navbar with active section tracking, smooth scroll progress indicator, mobile drawer, and theme toggle.
- **🦸 Interactive Hero Section** — Typewriter role animation, live availability badge, stats overview, animated tech badges, and direct resume/project CTAs.
- **👨‍💻 About, Education & Certifications** — Professional summary, key strengths, MBA & B.E. education cards, and Masai School certification.
- **⚡ Technical Skills** — Categorized skill grid with animated proficiency bars across Frontend, State Management, Backend & Databases, and Tools.
- **💼 Work Experience Timeline** — Expandable career timeline covering **Aizen Algo Pvt. Ltd.**, **Ziptrrip**, **Indus Net Technologies**, and **Fusion Microfinance Pvt. Ltd.**
- **🚀 Projects Showcase** — Separate sections for **Professional Experience Projects** (QualZen, Ziptrrip Corporate Travel Platform, SBI General Customer & Rural Portals) and filterable **Personal & Showcase Projects**.
- **📊 GitHub Activity** — Integrated streak stats, top languages, and GitHub overview cards.
- **📬 Recruiter-Ready Contact** — Working **Formspree** contact form with loading & success states, plus direct **Email**, **Phone**, **WhatsApp**, **GitHub**, and **LinkedIn** links.
- **📱 Responsive & SEO Optimized** — Smooth across all screen sizes with Open Graph & Twitter metadata.

---

## 🛠️ Tech Stack

| Category | Technologies |
| --- | --- |
| **Framework** | Next.js 15 (App Router, Turbopack), React 19 |
| **Styling** | Tailwind CSS v4, CSS Custom Properties (Dual Theme), Print CSS (`@media print`) |
| **Animations** | Framer Motion |
| **Icons** | React Icons |
| **Contact Form** | Formspree |
| **Deployment** | Vercel |

---

## 📂 Project Structure

```text
src/
├── app/
│   ├── about/
│   │   └── page.js            # About, Education & Certifications section
│   ├── resume/
│   │   └── page.js            # ATS-friendly 1-page A4 resume + PDF export
│   ├── globals.css            # Theme variables, scrollbar & A4 print styles
│   ├── layout.js              # Root layout, SEO metadata & ThemeProvider
│   └── page.js                # Main portfolio landing page
├── components/
│   ├── ContactForm.js         # Contact info + Formspree form
│   ├── Footer.js              # 3-column footer + scroll-to-top
│   ├── Github.js              # GitHub activity stats
│   ├── NavMenu.js             # Sticky nav, active tracking & theme switcher
│   ├── Profile.js             # Hero section with typewriter role
│   ├── Projects.js            # Enterprise & filterable personal projects
│   ├── ScrollProgress.js      # Top gradient scroll progress bar
│   ├── Skills.js              # Categorized skills with proficiency bars
│   └── WorkExperience.js      # Expandable career timeline
├── context/
│   └── ThemeContext.js        # Cyber Cyan / Obsidian Gold theme provider
└── utils/
    ├── data.js                # Personal/featured projects data
    └── ResumeProfilePhotos.png

public/
└── images/
```

---

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/rohitchourey0809/rohitchoureynextportfio0809.git
   ```

2. **Navigate to the project folder**
   ```bash
   cd rohitchoureynextportfio0809
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   - Portfolio: `http://localhost:3000`
   - Resume (PDF Download): `http://localhost:3000/resume`

---

## 📬 Contact

**Rohit Chourey** — *Full Stack Web Developer*

- **Email:** [tech.rohitchourey@gmail.com](mailto:tech.rohitchourey@gmail.com)
- **Phone / WhatsApp:** [+91 9074052483](https://wa.me/919074052483)
- **GitHub:** [github.com/rohitchourey0809](https://github.com/rohitchourey0809)
- **LinkedIn:** [linkedin.com/in/rohitchourey0809](https://www.linkedin.com/in/rohitchourey0809/)
- **Portfolio:** [rohit-chourey-next-portfolio0809.vercel.app](https://rohit-chourey-next-portfolio0809.vercel.app/)
- **Location:** Itarsi, Madhya Pradesh (Working in Hyderabad)

---

## ⭐ Support

If you find this portfolio helpful, consider giving it a ⭐ on GitHub!

## 📄 License

This project is open source and available under the **MIT License**.
