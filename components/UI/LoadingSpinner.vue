<template>
    <div class="loading-spinner"></div>
</template>

<style lang="scss">
.loading-spinner {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    border: 6px solid gray;
    border-bottom-color: transparent;
    animation: spinner 0.6s infinite linear;
}

@keyframes spinner {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}
</style>
