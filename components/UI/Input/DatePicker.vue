<script setup lang="ts">
import { ref, watch } from 'vue';
import DatePicker from '@vuepic/vue-datepicker';
import IconCalendar from 'assets/icons/IconCalendar.vue';
import dayjs from 'dayjs';

const { dateFrom, dateTo } = storeToRefs(useUserStore());
const { getEventApplications } = useUserStore();
const props = withDefaults(
    defineProps<{
        modelValue: string;
        placeholder?: string;
        iconCalendarVisible?: boolean;
    }>(),
    {
        iconCalendarVisible: false,
    },
);

const emits = defineEmits<{
    (e: 'update:modelValue', value: string): void;
}>();

const selectedDate = ref(new Date(props.modelValue));

watch(
    () => props.modelValue,
    newVal => {
        if (newVal !== dayjs(selectedDate.value).format('YYYY-MM-DD')) {
            selectedDate.value = new Date(newVal);
        }
    },
);

watch(selectedDate, (newDate: Date) => {
    if (newDate) {
        dateFrom.value = dayjs(newDate).format('YYYY-MM-DD');
        dateTo.value = dayjs(newDate).format('YYYY-MM-DD');
        getEventApplications();
    }
    emits('update:modelValue', dayjs(newDate).format('YYYY-MM-DD'));
});
</script>

<template>
    <div class="ui-datepicker">
        <ClientOnly>
            <DatePicker
                v-model="selectedDate"
                format="dd.MM.yyyy"
                text-input
                locale="ru"
                auto-apply
                :enable-time-picker="false"
                :placeholder="props.placeholder ?? ''"
            >
                <template #input-icon>
                    <IconCalendar
                        v-if="iconCalendarVisible"
                        style="width: 32px; height: 32px"
                    />
                </template>
                <template #clear-icon></template>
            </DatePicker>
        </ClientOnly>
    </div>
</template>

<style scoped lang="scss">
:deep(.dp__input) {
    padding: 16px 24px 16px 20px;
    border: none;
    border-radius: 99px;
    font-size: $text-size;
    background: #fff;
}
</style>
