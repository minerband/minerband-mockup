module.exports = {
    purge: [],
    darkMode: false, // or 'media' or 'class'
    theme: {
        extend: {
            colors: {
                minerband: {
                    'dark': '#030512',
                    DEFAULT: '#211361',
                    'cyan': '#6BC4CA',
                    'purple': '#422665'
                }
            },
            boxShadow: {
                'minerband': '0 0 50px 0 #6BC4CA',
            }
        },
        fontFamily: {
            'grandis-bold': ['GrandisBold', 'system-ui'],
            'grandis': ['GrandisMedium', 'system-ui'],
            'gilroy-bold': ['GilroyExtraBold', 'system-ui'],
            'gilroy': ['GilroyLight', 'system-ui'],
        },
    },
    variants: {
        extend: {
            borderWidth: ['hover'],
        },
    },
    plugins: [],
}
