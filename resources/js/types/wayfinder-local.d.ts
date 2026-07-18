/*
 * Wayfinder generates concrete route modules during Composer setup and Vite
 * builds. These declarations keep editor and standalone TypeScript checks
 * useful before PHP dependencies have generated those ignored files.
 */
declare module '@/routes' {
    export const dashboard: any;
    export const home: any;
    export const login: any;
    export const logout: any;
    export const register: any;
}

declare module '@/routes/appearance' {
    export const edit: any;
}

declare module '@/routes/login' {
    export const store: any;
}

declare module '@/routes/password' {
    export const email: any;
    export const request: any;
    export const update: any;
}

declare module '@/routes/password/confirm' {
    export const store: any;
}

declare module '@/routes/profile' {
    export const edit: any;
}

declare module '@/routes/register' {
    export const store: any;
}

declare module '@/routes/security' {
    export const edit: any;
}

declare module '@/routes/two-factor' {
    export const confirm: any;
    export const disable: any;
    export const enable: any;
    export const qrCode: any;
    export const recoveryCodes: any;
    export const regenerateRecoveryCodes: any;
    export const secretKey: any;
}

declare module '@/routes/two-factor/login' {
    export const store: any;
}

declare module '@/routes/verification' {
    export const send: any;
}

declare module '@/actions/App/Http/Controllers/Settings/ProfileController' {
    const controller: any;
    export default controller;
}

declare module '@/actions/App/Http/Controllers/Settings/SecurityController' {
    const controller: any;
    export default controller;
}

declare module '@/actions/Laravel/Passkeys/Http/Controllers/PasskeyConfirmationController' {
    export const index: any;
    export const store: any;
}

declare module '@/actions/Laravel/Passkeys/Http/Controllers/PasskeyRegistrationController' {
    export const destroy: any;
}
