import {nextui} from '@nextui-org/theme';
import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/components/(date-picker|button|ripple|spinner|calendar|date-input|popover).js"
  ],
  theme: {
  	extend: {
  		colors: {
			background: 'var(--background)', // #F9F9F9 || Dark
			foreground: 'var(--foreground)', // #000000 || Dark
			primaryShade: 'var(--primary-shade)', // #F7F7F7 || Dark
			secondaryShade: 'var(--secondary-shade)', // #F7F7F7 || Dark
			highlight: 'var(--highlight)', // #2391db || Dark
			dull: 'var(--dull)', // #DEDEDE || Dark
			active: 'var(--active)', // #2c657b || Dark
  		},

  		fontFamily: {
  			poppins: 'var(--font-poppins)'
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		}
  	}
  }
	
};
export default config;
