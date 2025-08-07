# Kazmain Shah - Portfolio Website

A high-end, modern portfolio website built with Next.js 14, TypeScript, and advanced animations. Features a tech-savvy design with 3D effects, smooth transitions, and an elegant dark/light theme system.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14, TypeScript, Tailwind CSS
- **Advanced Animations**: Framer Motion, Three.js for 3D effects, GSAP
- **Interactive Particle Background**: Dynamic particle system with connections
- **3D Hero Section**: Rotating wireframe geometry with particle effects
- **Smooth Scrolling**: Intersection Observer for scroll-triggered animations
- **Dark/Light Theme**: Seamless theme switching with persistence
- **Project Filtering**: Interactive category-based project showcase
- **Timeline Experience**: Animated work experience timeline
- **Contact Form**: EmailJS integration for direct messaging
- **Responsive Design**: Mobile-first, fully responsive layout
- **Performance Optimized**: Lazy loading, code splitting, and optimized assets

## 🛠️ Technologies Used

### Frontend
- Next.js 14 (App Router)
- TypeScript
- React 18
- Tailwind CSS

### Animations & 3D
- Framer Motion
- Three.js / React Three Fiber
- GSAP
- React Type Animation
- TSParticles

### Utilities
- EmailJS (Contact Form)
- React Icons
- React Intersection Observer

## 📦 Installation

1. Clone the repository:
```bash
cd kazmain-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file and add your EmailJS credentials:
```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_USER_ID=your_user_id
```

4. Add required assets:
- Add your profile image to `/public/images/LinkedinKaz2.jpg`
- Add your resume to `/public/Kazmain_Resume_2025.pdf`

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css        # Global styles and Tailwind directives
│   ├── layout.tsx         # Root layout with theme provider
│   ├── page.tsx           # Main portfolio page
│   ├── loading.tsx        # Loading state
│   ├── error.tsx          # Error boundary
│   └── not-found.tsx      # 404 page
├── components/
│   ├── sections/
│   │   ├── Hero.tsx       # 3D hero section with particles
│   │   ├── About.tsx      # Skills and education
│   │   ├── Experience.tsx # Work timeline
│   │   ├── Projects.tsx   # Project showcase with filters
│   │   └── Contact.tsx    # Contact form and info
│   └── ui/
│       ├── Navigation.tsx # Responsive navbar
│       └── Footer.tsx     # Site footer
├── contexts/
│   └── ThemeContext.tsx   # Dark/light theme management
├── data/
│   └── portfolio.ts       # Portfolio data and content
└── hooks/
    └── useScrollAnimation.ts # Scroll-triggered animations
```

## 🎨 Customization

### Update Personal Information
Edit `src/data/portfolio.ts` to update:
- Personal details
- Education
- Work experience
- Projects
- Skills
- Contact information

### Theme Colors
Modify the color palette in `tailwind.config.ts`:
- Primary colors
- Accent colors
- Background/foreground colors

### Animations
Adjust animation settings in:
- `tailwind.config.ts` for CSS animations
- Individual component files for Framer Motion animations
- `src/app/page.tsx` for particle configuration

## 📧 EmailJS Setup

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Create a new service (Gmail, Outlook, etc.)
3. Create an email template
4. Get your Service ID, Template ID, and User ID
5. Update the IDs in `src/components/sections/Contact.tsx`

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel
```

### Other Platforms
```bash
npm run build
npm start
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🔧 Development Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm start         # Start production server
npm run lint      # Run ESLint
```

## 📄 License

This project is open source and available under the MIT License.

## 👤 Contact

**Kazmain Shah**
- Email: kshah228@illinois.edu
- Location: Hoffman Estates, Illinois
- GitHub: [kazshah23](https://github.com/kazshah23)
- LinkedIn: [kazmainshah](https://www.linkedin.com/in/kazmainshah)

---

Built with ❤️ using Next.js and modern web technologies
