<script setup lang="ts">
import { ref } from 'vue';
import { onClickOutside } from '@vueuse/core';
import type { IOptionItem } from '~/interfaces';
import IconBellStatus from 'assets/icons/IconBellStatus.vue';
import IconTick from 'assets/icons/IconTick.vue';

const props = defineProps<{
    items: IOptionItem[];
    placeholder?: string;
}>();

const isOpen = ref(false);
const dropdownRef = ref(null);
const { statusValue } = storeToRefs(useUserStore());
const { getEventApplications } = useUserStore();
const activeItem = ref<IOptionItem | undefined>();

onClickOutside(dropdownRef, () => {
    isOpen.value = false;
});

const toggleDropdown = () => {
    isOpen.value = !isOpen.value;
};

function choiceSort(item: IOptionItem) {
    isOpen.value = false;
    activeItem.value = item;
    statusValue.value = activeItem.value.value;
    getEventApplications();
}
</script>

<template>
    <div
        class="dropdown"
        ref="dropdownRef"
    >
        <div
            class="dropdown__trigger"
            @click="toggleDropdown"
        >
            <div class="dropdown__trigger__element">
                <IconBellStatus />
                {{ activeItem?.label ?? props.placeholder }}
            </div>
        </div>

        <transition name="fade">
            <div
                v-if="isOpen"
                class="dropdown__list"
            >
                <div
                    v-for="(item, idx) in items"
                    :key="idx"
                    class="dropdown__item"
                    :class="{
                        'dropdown__item--active':
                            item.value === activeItem?.value,
                    }"
                    @click="choiceSort(item)"
                >
                    <span class="dropdown__label">{{ item.label }}</span>
                    <IconTick v-if="item.value === activeItem?.value" />
                </div>
            </div>
        </transition>
    </div>
</template>

<style scoped lang="scss">
.dropdown {
    position: relative;
    font-size: $text-size;
    cursor: pointer;
    min-width: 258px;

    &__trigger {
        display: flex;
        padding: 16px 24px 16px 20px;
        justify-content: space-between;
        align-items: center;
        border-radius: 99px;
        background-color: #fff;

        &__element {
            display: flex;
            align-items: center;
            gap: 12px;
            color: $text-primary;
        }
    }

    &__list {
        position: absolute;
        left: 0;
        top: calc(100% + 16px);
        background: white;
        border-radius: 24px;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
        z-index: 102;
        width: 100%;
        overflow: hidden;
    }

    &__item {
        padding: 20px 24px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        cursor: pointer;
        font-size: 20px;

        &:hover {
            background: #f0f0f0;
        }

        &:first-child {
            border-radius: 12px 12px 0 0;
            border-bottom: 1px solid #edeff1;
        }

        &:last-child {
            border-radius: 0 0 12px 12px;
            border-top: 1px solid #edeff1;
        }
    }
}

.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
