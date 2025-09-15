<script setup lang="ts">
import Checkbox from '~/components/UI/Input/Checkbox.vue';
import { useEventStore } from '~/store/useEventsStore';

const { benefitsIdsArr } = storeToRefs(useEventStore());
const { fetchEvents } = useEventStore();
interface Condition {
    label: string;
    value: string;
    isChecked: boolean;
}

const props = defineProps<{
    conditions: Condition[];
}>();

const emits = defineEmits<{
    (e: 'updatedConditions', conditions: Condition[]): void;
}>();

const conditionsRef = ref<Condition[]>([...props.conditions]);

function updateConditionsList() {
    emits('updatedConditions', conditionsRef.value);
}

function filterConditions(value: string) {
    const index = benefitsIdsArr.value.indexOf(value);
    if (index === -1) {
        benefitsIdsArr.value?.push(value);
        fetchEvents();
    } else {
        benefitsIdsArr.value.splice(index, 1);
        fetchEvents();
    }
}
</script>

<template>
    <div class="conditions">
        <h2 class="conditions__title">Условия</h2>
        <ul class="conditions__list">
            <li
                v-for="condition in conditionsRef"
                :key="condition.value"
                @click="filterConditions(condition.value)"
                class="conditions__item"
            >
                <Checkbox
                    :model-value="condition.isChecked"
                    :label="condition.label"
                    @update:modelValue="
                        (value: boolean) => {
                            condition.isChecked = value;
                            updateConditionsList();
                        }
                    "
                />
            </li>
        </ul>
    </div>
</template>

<style scoped lang="scss">
.conditions {
    background-color: $white;
    border-radius: 16px;
    padding: 24px;
    font-size: 24px;

    &__title {
        font-weight: 600;
        font-size: 28px;
        line-height: 32px;
        vertical-align: middle;
        color: #1a1d22;
        margin-bottom: 32px;
    }

    &__list {
        display: flex;
        flex-direction: column;
        gap: 24px;
    }

    &__item {
        display: flex;
        align-items: center;
        gap: 12px;
    }
}
</style>
