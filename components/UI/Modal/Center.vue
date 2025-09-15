<script setup lang="ts">
const emits = defineEmits<{
    (e: 'close'): void;
}>();
</script>

<template>
    <div
        @click="emits('close')"
        class="modal"
    >
        <div
            @click.stop
            class="modal__content"
        >
            <slot />
        </div>
    </div>
</template>

<style scoped lang="scss">
.modal {
    position: fixed;
    top: 0;
    left: 0;
    z-index: $modal-index;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    overflow: hidden;
}
</style>
