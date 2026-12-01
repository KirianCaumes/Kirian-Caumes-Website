/** @type {import('knip').KnipConfig} */
const config = {
    ignoreDependencies: ['sharp', 'postcss-scss'],
    ignoreExportsUsedInFile: {
        interface: true,
        type: true,
        member: true,
    },
}

export default config
