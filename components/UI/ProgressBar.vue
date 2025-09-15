<script setup lang="ts">
interface Props {
    progress: number;
}

const props = defineProps<Props>();

const normalizedProgress = computed(() => {
    return Math.min(100, Math.max(0, props.progress));
});
</script>

<template>
    <div class="progress-bar">
        <div
            class="progress-bar__fill"
            :style="{ width: `${normalizedProgress}%` }"
        ></div>
    </div>
</template>

<style scoped>
.progress-bar {
    width: 100%;
    height: 4px;
    background-color: #e1e3e6; /* серый фон */
    border-radius: 12px;
    overflow: hidden;
}

.progress-bar__fill {
    height: 100%;
    background: linear-gradient(90deg, #64b3c5, #4b79a1);
    width: 0;
    transition: width 0.3s ease;
    border-radius: 12px 0 0 12px;
}
</style>
