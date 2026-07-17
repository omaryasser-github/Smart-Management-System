
export const log = (msg) => {
    console.log(`✅ ${new Date().toISOString()} - ${msg}`);
};

export const error = (msg) => {
    console.error(`❌ ${new Date().toISOString()} - ${msg}`);
};