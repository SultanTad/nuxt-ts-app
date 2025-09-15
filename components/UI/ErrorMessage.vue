<script setup lang="ts">
const props = defineProps<{
    text: string;
    icon?: Component;
}>();
</script>

<template>
    <div class="message">
        <div class="message__icon">
            <Component
                v-if="props.icon"
                :is="props.icon"
            />
        </div>
        <p class="message__text">
            {{ props.text }}
        </p>
    </div>
</template>

<style scoped lang="scss">
.message {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;

    &__icon {
        padding: 16px;
        background-color: $white;
        border-radius: 40px;

        display: flex;
        align-items: center;
        justify-content: center;

        svg {
            flex-shrink: 0;
        }
    }

    &__text {
        color: $text-dark-gray;
        text-align: center;

        font-size: 24px;
        line-height: 133.333%;
    }
}
</style>
