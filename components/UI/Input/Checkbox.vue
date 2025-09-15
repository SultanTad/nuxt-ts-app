<script setup lang="ts">
interface IUIInputCheckbox {
    modelValue: boolean;
    label?: string;
    error?: string;
    disabled?: boolean;
}

const props = defineProps<IUIInputCheckbox>();

const emits = defineEmits<{
    (e: 'update:modelValue', value: boolean): void;
}>();

const toggle = () => {
    if (!props.disabled) {
        emits('update:modelValue', !props.modelValue);
    }
};
</script>

<template>
    <div
        class="ui-checkbox"
        :class="{ disabled }"
        @click="toggle"
    >
        <div class="ui-checkbox__box">
            <svg
                v-if="modelValue"
                class="ui-checkbox__icon"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M6 12L10 16L18 8"
                    stroke="#000"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
        </div>
        <span
            v-if="$slots.default || label"
            class="ui-checkbox__label"
            :class="{ 'ui-checkbox__label--checked': modelValue }"
        >
            <slot>{{ label }}</slot>
        </span>
    </div>
</template>

<style scoped lang="scss">
.ui-checkbox {
    display: flex;
    align-items: center;
    cursor: pointer;
    gap: 8px;
    width: fit-content;
}

.ui-checkbox.disabled {
    opacity: 0.6;
    cursor: not-allowed;
}

.ui-checkbox__box {
    width: 24px;
    height: 24px;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #dbdee3;
    transition:
        background-color 0.2s ease,
        border-color 0.2s ease;
}

.ui-checkbox__label {
    color: #6e7a8f;
    font-size: $text-size;
    font-weight: 500;
    line-height: 133%;
    &--checked {
        color: #1a1d22;
    }
}
</style>
