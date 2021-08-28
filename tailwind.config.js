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
        },
    },
    variants: {
        extend: {
            borderWidth: ['hover'],
        },
    },
    plugins: [],
}
