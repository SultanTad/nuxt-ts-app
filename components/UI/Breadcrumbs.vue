<script setup lang="ts">
import { IconChevronDown } from 'assets/icons';

const router = useRouter();

function goBack() {
    return router.back();
}
</script>

<template>
    <div class="breadcrumbs">
        <button
            @click="goBack"
            class="link breadcrumbs__link"
        >
            <IconChevronDown class="icon breadcrumbs__icon" />
            Назад
        </button>
    </div>
</template>

<style scoped lang="scss">
.breadcrumbs {
    &__link {
        display: flex;
        align-items: center;
        gap: 4px;
        color: $text-link;

        font-weight: 500;
        line-height: 133%;
    }

    &__icon {
        width: 24px;
        height: 24px;
        transform: rotate(90deg);
    }

    :deep(svg) {
        width: 16px;

        path {
            fill: $text-link;
        }
    }
}
</style>
