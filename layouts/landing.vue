<script setup lang="ts">
const showHeader = ref<boolean>(false);
let lastScrollY = 0;
let scrolledDownOnce = false;

const handleScroll = () => {
    const currentScroll = window.scrollY;

    if (currentScroll > lastScrollY) {
        scrolledDownOnce = true;
    }

    if (scrolledDownOnce) {
        if (currentScroll < lastScrollY) {
            showHeader.value = true;
        } else {
            showHeader.value = false;
        }
    }

    if (currentScroll <= 92) {
        showHeader.value = false;
    }

    lastScrollY = currentScroll;
};

onMounted(() => {
    lastScrollY = window.scrollY;

    window.addEventListener('scroll', handleScroll);
});

onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
    <UIHeader
        :class="['landing-hidden', { 'landing-show-animation': showHeader }]"
    />
    <NuxtPage />
    <div class="container--medium"><UIFooter /></div>
</template>

<style scoped lang="scss">
.landing-hidden {
    position: fixed;
    top: -92px;
    opacity: 0;
    z-index: 1000;
    width: 100%;
    transition:
        top 0.3s ease,
        opacity 0.3s ease;
}
.landing-show-animation {
    top: 0;
    opacity: 1;
}
</style>
