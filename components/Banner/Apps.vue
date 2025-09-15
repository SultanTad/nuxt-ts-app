<script setup lang="ts">
import type { IBannerProps } from '~/interfaces/';
import { InsanOld } from 'assets/icons';

const props = defineProps<{
    data: IBannerProps;
    large?: boolean;
}>();

const getBackgroundImage = computed(() => {
    return `background-image: url(${props.data?.backgroundImage});`;
});
</script>

<template>
    <div
        :class="['banner', { large: props.large }]"
        :style="getBackgroundImage"
    >
        <InsanOld
            v-if="props.large"
            style="flex-shrink: 0; margin-bottom: 100px"
        />

        <div class="banner__header">
            <h2 v-if="props.data.title">{{ props.data.title }}</h2>
            <p v-if="props.data?.description">{{ props.data?.description }}</p>
        </div>

        <div
            v-if="props.data.action.length"
            class="banner__action"
        >
            <button
                v-for="(action, index) in props.data.action"
                :key="index"
                class="button banner__button"
            >
                <Component
                    :is="action.icon"
                    class="banner__button__icon"
                />
            </button>
        </div>
    </div>
</template>

<style scoped lang="scss">
.banner {
    padding: 84px 60px;

    background-image: url('/assets/images/mockup-apps.webp');
    background-repeat: no-repeat;
    background-position: calc(100% - 100px) 0;
    background-size: contain;

    &.large {
        display: flex;
        flex-direction: column;
        max-height: 640px;
        height: 100%;
        background-image: url('/assets/images/mockup.png');
        background-position: calc(100% - 100px) 10%;
    }

    &__header {
        max-width: 558px;
    }

    &__action {
        display: flex;
        flex-direction: row;
        gap: 24px;
        margin-top: 40px;
    }

    &__button {
        border-radius: 8px;
        background: $text-dark;
        max-width: 172px;
        width: 100%;
        max-height: 48px;
        height: 100%;

        &__icon {
            max-width: 133px;
            height: 20px;

            &:last-child {
                height: 32px;
            }
        }
    }
}
</style>
