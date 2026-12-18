export default defineNuxtRouteMiddleware((to) => {
    const config = useRuntimeConfig();

    // Debug: afficher la valeur dans la console
    console.log('[Middleware] IS_MAINTENANCE:', config.public.IS_MAINTENANCE, typeof config.public.IS_MAINTENANCE);

    const isMaintenance = config.public.IS_MAINTENANCE;

    // Gestion des deux types: boolean true ou string "true"
    const isMaintenanceActive = isMaintenance === true || isMaintenance === 'true';

    if (isMaintenanceActive && to.path !== '/maintenance') {
        return navigateTo('/maintenance');
    }

    if (!isMaintenanceActive && to.path === '/maintenance') {
        console.log('[Middleware] Redirection vers /');
        return navigateTo('/');
    }
});
