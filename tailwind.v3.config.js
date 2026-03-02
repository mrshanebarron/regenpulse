module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      colors: {
        exec: { bg: '#0B1120', surface: '#151D2E', card: '#1A2538', text: '#F1F5F9', muted: '#64748B', border: '#1E3A5F' },
        clinical: { bg: '#FFFFFF', surface: '#F8FAFC', card: '#FFFFFF', text: '#0F172A', muted: '#475569', border: '#E2E8F0' },
        primary: '#2563EB',
        'primary-light': '#3B82F6',
        accent: '#0EA5E9',
        'accent-light': '#38BDF8',
        success: '#10B981',
        warning: '#F59E0B',
      },
      fontFamily: {
        display: ['Georgia', "'Times New Roman'", 'serif'],
        sans: ['system-ui', '-apple-system', "'Segoe UI'", 'sans-serif'],
      },
    },
  },
}
