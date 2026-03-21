/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Poppins"', 'sans-serif'],
        body: ['"Poppins"', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#FFFBEB',
          100: '#FFF3C4',
          200: '#FFE066',
          300: '#FFD12E',
          DEFAULT: '#FFBE00',
          500: '#F5A800',
          600: '#E09100',
          700: '#B87300',
        },
        ink: {
          DEFAULT: '#1A1A2E',
          700: '#2D2D44',
          500: '#555570',
          300: '#9090A8',
          100: '#C8C8D8',
        },
        cream: '#FAFAF5',
        surface: '#FFFFFF',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'card':    '0 4px 20px rgba(0,0,0,0.08)',
        'card-lg': '0 8px 40px rgba(0,0,0,0.12)',
        'yellow':  '0 8px 30px rgba(255,190,0,0.4)',
        'nav':     '0 -4px 30px rgba(0,0,0,0.1)',
      },
      keyframes: {
        pop:      { '0%':{'transform':'scale(1)'},'50%':{'transform':'scale(1.25)'},'100%':{'transform':'scale(1)'} },
        slideUp:  { from:{'opacity':'0','transform':'translateY(24px)'}, to:{'opacity':'1','transform':'translateY(0)'} },
        fadeIn:   { from:{'opacity':'0'}, to:{'opacity':'1'} },
        wiggle:   { '0%,100%':{'transform':'rotate(0deg)'},'25%':{'transform':'rotate(-6deg)'},'75%':{'transform':'rotate(6deg)'} },
        bounceIn: { '0%':{'transform':'scale(0.7)','opacity':'0'},'60%':{'transform':'scale(1.08)'},'100%':{'transform':'scale(1)','opacity':'1'} },
        float:    { '0%,100%':{'transform':'translateY(0)'},'50%':{'transform':'translateY(-10px)'} },
        shimmer:  { '0%':{'backgroundPosition':'-200% 0'},'100%':{'backgroundPosition':'200% 0'} },
      },
      animation: {
        pop:      'pop 0.3s cubic-bezier(0.34,1.56,0.64,1)',
        slideUp:  'slideUp 0.45s cubic-bezier(0.22,1,0.36,1) both',
        fadeIn:   'fadeIn 0.3s ease both',
        wiggle:   'wiggle 0.4s ease',
        bounceIn: 'bounceIn 0.5s cubic-bezier(0.34,1.56,0.64,1) both',
        float:    'float 3s ease-in-out infinite',
        shimmer:  'shimmer 2s linear infinite',
      },
    },
  },
  plugins: [],
}
