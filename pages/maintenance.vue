<template>
    <div class="container">
        <h1><v-icon>mdi-account-hard-hat-outline</v-icon>Theses.fr est en maintenance.</h1>
        <span v-html="maintenanceMsg" class="maintenance-text"></span>
    </div>
</template>

<script setup>
const config = useRuntimeConfig();
const maintenanceMsg = config.public.MAINTENANCE_MESSAGE;
</script>

<style scoped lang="scss">
@use 'sass:map';
@use 'vuetify/settings';

header {
    padding: 0 !important;
}

h1 {
    padding-top: 20px;
    padding-bottom: 20px;
    font-size: 3rem;
    width: 80%;
    display: flex;
    align-items: center;
    gap: 10px;

    @media #{ map.get(settings.$display-breakpoints, 'sm-and-down')} {
        font-size: 2rem;
    }
}

.container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    margin: auto 0;
    padding: 2rem 0;
}

.maintenance-text {
    width: 90%;
    padding: 20px;
    font-size: 1.1rem;

    @media #{ map.get(settings.$display-breakpoints, 'md-and-up')} {
        font-size: 1.3rem;
    }
}
</style>