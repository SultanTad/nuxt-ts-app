<script setup lang="ts">
import IMask from 'imask';
import { IconInputCross, IconInputEye } from 'assets/icons';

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

const isPasswordVisible = ref(false);

const localType = computed(() => {
    return props.type === 'password'
        ? isPasswordVisible.value
            ? 'text'
            : 'password'
        : props.type;
});

const isFocused = ref(false);

// Инициализация маски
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

function clearInput() {
    emits('update:modelValue', '');
    inputRef.value?.focus();
}
</script>

<template>
    <div :class="['ui-input-wrapper']">
        <input
            ref="inputRef"
            :type="localType"
            :class="[
                'ui-input',
                { 'ui-input--error': props.error },
                { 'ui-input--disabled': props.disabled },
            ]"
            :placeholder="placeholder"
            :value="modelValue"
            :disabled="props.disabled"
            @input="inputHandler"
            @focus="isFocused = true"
            @blur="isFocused = false"
        />

        <button
            v-if="modelValue && !props.disabled && props.type !== 'password'"
            type="button"
            class="ui-input__icon"
            @click="clearInput"
            aria-label="Очистить"
        >
            <IconInputCross />
        </button>

        <button
            v-if="props.type === 'password'"
            type="button"
            class="ui-input__icon"
            @click="isPasswordVisible = !isPasswordVisible"
            aria-label="Показать/скрыть пароль"
        >
            <IconInputEye />
        </button>
    </div>
</template>

<style scoped lang="scss">
.ui-input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
}

.ui-input {
    border-radius: 16px;
    background-color: $white;
    padding: 32px;
    color: $text-primary;
    width: 100%;

    font-size: 24px;
    font-weight: 500;
    line-height: 133%;
    transition: all $transition-duration linear;

    &--error {
        border: 1px solid red;
    }

    &--disabled {
        pointer-events: none;
        opacity: 0.3;
    }
}

.ui-input__icon {
    position: absolute;
    right: 24px;
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;

    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;

    svg {
        width: 24px;
        height: 24px;
        flex-shrink: 0;
    }
}
</style>
