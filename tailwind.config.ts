import type { Config } from 'tailwindcss'

/**
 * Tasarım token'ları — değerler hedef sitenin ekran görüntülerinden ölçüldü.
 * Ana marka rengi (#EA004B) yıldız, fiyat ve birincil butonlarda kullanılıyor.
 */
export default <Partial<Config>>{
  content: [
    './components/**/*.{vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './composables/**/*.ts',
    './app.vue',
    './error.vue',
  ],
  theme: {
    // 3 kırılım: mobil (<768), tablet (768-1023), masaüstü (>=1024)
    screens: {
      sm: '480px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },
    container: {
      center: true,
      padding: { DEFAULT: '16px', md: '24px', xl: '0px' },
      screens: { xl: '1104px' },
    },
    extend: {
      colors: {
        brand: {
          DEFAULT: '#EA004B',
          dark: '#C70040',
          light: '#FDF2F5',
          soft: '#FCE4EC',
          50: '#FFF5F8',
          100: '#FDE7EE',
          200: '#F9C2D5',
          300: '#F6B2CF',
        },
        ink: {
          DEFAULT: '#333333',
          strong: '#1F1F1F',
          muted: '#707070',
          soft: '#9B9B9B',
        },
        line: {
          DEFAULT: '#E5E5E5',
          strong: '#D4D4D4',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F7F7F7',
          dim: '#EBEBEB',
        },
        success: '#00A35C',
        warning: '#F5A623',
        danger: '#D0021B',
        mint: '#5EF0B0',
      },
      fontFamily: {
        sans: ['"Open Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['11px', '14px'],
        xs: ['12px', '16px'],
        sm: ['14px', '20px'],
        base: ['16px', '24px'],
        lg: ['18px', '26px'],
        xl: ['20px', '28px'],
        '2xl': ['24px', '32px'],
        '3xl': ['28px', '36px'],
        '4xl': ['32px', '40px'],
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '20px',
        pill: '999px',
      },
      boxShadow: {
        header: '0 2px 8px rgba(0, 0, 0, 0.08)',
        card: '0 1px 4px rgba(0, 0, 0, 0.08)',
        pop: '0 4px 24px rgba(0, 0, 0, 0.16)',
        drawer: '-4px 0 24px rgba(0, 0, 0, 0.12)',
      },
      zIndex: {
        header: '40',
        dropdown: '50',
        overlay: '60',
        modal: '70',
        toast: '80',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
        'slide-in-right': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        'slide-in-left': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'pop-in': {
          from: { opacity: '0', transform: 'translateY(8px) scale(0.98)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.4s linear infinite',
        'slide-in-right': 'slide-in-right 0.25s ease-out',
        'slide-in-left': 'slide-in-left 0.25s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
        'pop-in': 'pop-in 0.2s ease-out',
      },
    },
  },
  plugins: [],
}
