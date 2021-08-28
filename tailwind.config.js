module.exports = {
    purge: [],
    darkMode: false, // or 'media' or 'class'
    theme: {
        extend: {
            colors: {
                minerband: {
                    DEFAULT: '#211361',
                    'cyan': '#6BC4CA',
                    'purple': '#422665'
                }
            },
            boxShadow: {
                'minerband': '0 0 50px 0 #6BC4CA',
            }
        },
    },
    variants: {
        extend: {
            borderWidth: ['hover'],
        },
    },
    plugins: [],
}
