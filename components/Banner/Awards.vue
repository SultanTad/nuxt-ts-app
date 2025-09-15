<script setup lang="ts">
import type { IAward } from '~/interfaces/';
import { IconChevronDown } from 'assets/icons';

const props = defineProps<{
    data: IAward[];
}>();

const limitedUnfinishedAwards = computed(() => {
    if (props.data.length <= 0) return [];
    return props.data.filter(x => x?.progress !== 100).slice(0, 4);
});

const limitedCompetedAwards = computed(() => {
    if (props.data.length <= 0) return [];
    return props.data.filter(x => x?.progress === 100).slice(0, 4);
});
</script>

<template>
    <div class="banner">
        <div class="banner__header">
            <h2 class="banner__title">Награды</h2>
            <!-- <NuxtLink
                to="/profile/awards"
                class="link banner__link"
            >
                Все
                <IconChevronDown class="icon" />
            </NuxtLink> -->
        </div>

        <div class="banner__content">
            <div class="banner__content banner__content--left">
                <LazyEntityAwardGroup :data="limitedCompetedAwards" />
            </div>

            <div class="banner__content banner__content--right">
                <LazyEntityAward
                    v-for="(item, i) in limitedUnfinishedAwards"
                    :key="i"
                    :data="item"
                />
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
.banner {
    display: flex;
    flex-direction: column;
    gap: 24px;
    @media (max-width: 1550px) {
        padding: 30px;
    }

    &__header {
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
    }

    &__link {
        display: flex;
        align-items: center;
        gap: 4px;

        :deep(.icon) {
            width: 24px;
            height: 24px;

            transform: rotate(-90deg);

            path {
                fill: $text-link;
            }
        }
    }

    &__content {
        display: flex;
        gap: 16px;

        &--right {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
        }
        @media (min-width: 1550px) {
            &--right {
                display: grid;
                grid-template-columns: repeat(2, 434px);
                gap: 16px;
            }
        }
    }
}
</style>
