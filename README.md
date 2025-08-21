# ALGEOSYS Fleet Management System

A modern, cosmic-themed fleet management application built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Cosmic UI Design**: Beautiful dark theme with galaxy-inspired aesthetics
- **Fleet Management**: Comprehensive vehicle tracking and management
- **Real-time Monitoring**: Live diagnostics and alerts
- **Responsive Design**: Works seamlessly on all devices
- **Modern Tech Stack**: Built with React 18, TypeScript, and Vite

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + CSS Modules
- **UI Components**: Radix UI + shadcn/ui
- **Routing**: React Router DOM
- **State Management**: React Context + Hooks
- **Icons**: Lucide React

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd "ALGEOSYS Fleet"
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 🌐 Deployment

### Netlify Deployment (Recommended)

#### Option 1: Automatic Deployment via Git

1. **Push your code to GitHub/GitLab/Bitbucket**
2. **Connect to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Choose your repository
   - Set build command: `npm run build`
   - Set publish directory: `dist`
   - Click "Deploy site"

#### Option 2: Manual Deployment

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**:
   ```bash
   # Install Netlify CLI
   npm install -g netlify-cli
   
   # Deploy
   netlify deploy --prod --dir=dist
   ```

#### Option 3: Drag & Drop

1. **Build the project**: `npm run build`
2. **Drag the `dist` folder** to Netlify's deploy area

### Vercel Deployment

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_APP_TITLE=ALGEOSYS Fleet
VITE_API_URL=your-api-url
```

### Build Configuration

The project is configured with:
- **Base path**: `/` (for root domain deployment)
- **Output directory**: `dist`
- **Source maps**: Disabled for production
- **Code splitting**: Optimized vendor and UI chunks

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── auth/           # Authentication components
│   ├── layout/         # Layout components
│   ├── modules/        # Feature modules
│   └── ui/             # Base UI components
├── contexts/           # React contexts
├── data/              # Mock data and API calls
├── hooks/             # Custom React hooks
├── pages/             # Page components
├── types/             # TypeScript type definitions
└── lib/               # Utility functions
```

## 🎨 Customization

### Colors and Themes

The cosmic theme can be customized in:
- `src/index.css` - Global styles and animations
- `tailwind.config.ts` - Tailwind configuration
- Component-specific CSS files

### Icons and Layout

- **Icons**: Replace Lucide React icons in the Dashboard component
- **Layout**: Modify positioning in `src/pages/Dashboard.tsx`
- **Animations**: Customize cosmic effects in `src/index.css`

## 🚀 Performance

- **Code Splitting**: Automatic chunk splitting for better loading
- **Lazy Loading**: Components load on demand
- **Optimized Builds**: Production builds are minified and optimized
- **CDN Ready**: Static assets are optimized for CDN delivery

## 🔒 Security

- **Content Security Policy**: Configured in Netlify headers
- **XSS Protection**: Enabled with strict mode
- **Frame Options**: Prevents clickjacking attacks
- **Content Type Sniffing**: Disabled for security

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Built with ❤️ by the ALGEOSYS Team**
