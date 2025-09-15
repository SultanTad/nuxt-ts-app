<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import IMask from 'imask';
import { IconSearch } from 'assets/icons';

interface IUIInput {
    modelValue: string;
    placeholder?: string;
    error?: string;
    required?: boolean;
    type?: string;
    disabled?: boolean;

    mask?: string;
}

const props = withDefaults(defineProps<IUIInput>(), {
    type: 'text',
    disabled: false,
    required: false,
});

const emits = defineEmits<{
    (e: 'update:modelValue', value: string): void;
}>();

const inputRef = ref<HTMLInputElement | null>(null);
let maskInstance: any = null;

onMounted(() => {
    if (props.mask && inputRef.value) {
        maskInstance = IMask(inputRef.value, { mask: props.mask });

        maskInstance.on('accept', () => {
            emits('update:modelValue', maskInstance!.value);
        });
    }
});

onBeforeUnmount(() => {
    if (maskInstance) {
        maskInstance.destroy();
        maskInstance = null;
    }
});

watch(
    () => props.modelValue,
    newVal => {
        if (maskInstance && maskInstance.value !== newVal) {
            maskInstance.value = newVal;
        }
    },
);

function inputHandler(e: Event) {
    if (!props.mask) {
        emits('update:modelValue', (e.target as HTMLInputElement).value);
    }
}
</script>

<template>
    <div :class="['ui-input-wrapper']">
        <input
            ref="inputRef"
            :type="type"
            :class="[
                'ui-input',
                { 'ui-input--error': props.error },
                { 'ui-input--disabled': props.disabled },
            ]"
            :placeholder="placeholder"
            :value="modelValue"
            @input="inputHandler"
        />

        <IconSearch class="ui-input__icon" />
    </div>
</template>

<style scoped lang="scss">
.ui-input-wrapper {
    position: relative;
}

.ui-input {
    border-radius: 16px;
    background-color: $white;
    padding: 16px 16px 16px 60px;
    color: $text-primary;
    width: 100%;

    font-size: 24px;
    font-weight: 500;
    line-height: 133%;
    transition: all $transition-duration linear;

    &__icon {
        position: absolute;
        top: calc(50% - 16px);
        left: 16px;
    }

    &--error {
        border: 1px solid red;
    }

    &--disabled {
        pointer-events: none;
        opacity: 0.3;
    }
}
</style>
