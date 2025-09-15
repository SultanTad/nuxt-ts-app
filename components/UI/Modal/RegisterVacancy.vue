<script setup lang="ts">
import IconCross from '~/assets/icons/IconCross.vue';
import { FormPersonalData } from '#components';
import { FormPassportData } from '#components';

const { currentVacancyView } = storeToRefs(useEventStore());
const { fetchVacancyRegister } = useEventStore();
const { toggleModalCenter } = useUIStore();
import { useUserDataSave } from '~/composables/useUserDataSave';

const { saveProfileSettings } = useUserDataSave();
const eventVacancyDateIds = ref<number[]>([]);

function closeForm() {
    toggleModalCenter();
}

const emits = defineEmits<{
    (
        e: 'updatedDates',
        dates: { id: number; label: string; isChecked: boolean }[],
    ): void;
}>();

const helpDays = reactive<
    Record<string, { id: number; label: string; isChecked: boolean }>
>({});
currentVacancyView?.value.dates.forEach((date, index) => {
    helpDays[date.id] = {
        id: date.id,
        label: `${date.date} ${date.start_time} - ${date.end_time}`,
        isChecked: false,
    };
});

const agreedToTerms = ref<boolean>(false);

const selectAllChecked = computed({
    get() {
        const entries = Object.values(helpDays);
        return entries.length > 0 && entries.every(item => item.isChecked);
    },
    set(value: boolean) {
        for (const id in helpDays) {
            helpDays[id].isChecked = value;
        }
        updateDatesList();
    },
});

const result = ref(
    Object.entries(helpDays).map(([id, item]) => ({
        id: Number(id),
        label: item.label,
        isChecked: item.isChecked,
    })),
);

console.log(result.value);

const updateDatesList = () => {
    emits('updatedDates', result.value);
};

function selectDateId(currentDate: number) {
    eventVacancyDateIds.value?.push(currentDate);
}

const personalDataForm = ref<InstanceType<typeof FormPersonalData> | null>(
    null,
);
const passportDataForm = ref<InstanceType<typeof FormPassportData> | null>(
    null,
);

const isFormValid = computed(() => {
    const hasSelectedDate = Object.values(helpDays).some(day => day.isChecked);
    const isPersonalDataValid = personalDataForm.value?.isValid ?? false;
    const isPassportDataValid = passportDataForm.value?.isValid ?? false;
    const isAgreed = agreedToTerms.value;

    return (
        hasSelectedDate &&
        isPersonalDataValid &&
        isPassportDataValid &&
        isAgreed
    );
});

function submitEventRequest(eventId: number) {
    saveProfileSettings();
    console.log(eventVacancyDateIds.value);
    if (eventVacancyDateIds.value) {
        fetchVacancyRegister(String(eventId), eventVacancyDateIds.value);
    }
    toggleModalCenter();
}
</script>
<template>
    <div class="register__vacancy">
        <div class="register__vacancy-header">
            <h2 class="register__vacancy-title">Регистрация</h2>
            <h3 class="register__vacancy-sub-title">
                {{ currentVacancyView?.title }}
            </h3>
            <button
                @click="closeForm"
                class="button button--white button--cross"
            >
                <IconCross />
            </button>
        </div>
        <div class="register__vacancy-body">
            <div class="register__vacancy-help__days">
                <h2 class="help__days-title">
                    Дни в которые вы сможете оказывать помощь
                </h2>
                <ul class="help__days-list">
                    <li
                        class="help__days-item"
                        v-for="item in helpDays"
                    >
                        <UIInputCheckbox
                            :model-value="item.isChecked"
                            :label="item.label"
                            @update:modelValue="
                                (value: any) => {
                                    item.isChecked = value;
                                    updateDatesList();
                                }
                            "
                            @click="selectDateId(item.id)"
                        />
                    </li>
                </ul>
                <UIInputCheckbox
                    :model-value="selectAllChecked"
                    label="Выбрать все"
                    @update:modelValue="selectAllChecked = $event"
                />
            </div>
            <FormPersonalData ref="personalDataForm" />
            <FormPassportData ref="passportDataForm" />
            <UIInputCheckbox
                :model-value="agreedToTerms"
                class="agree-checkbox"
                @update:modelValue="agreedToTerms = $event"
            >
                <p class="agree-text">
                    Соглашаюсь с
                    <NuxtLink class="agree-link">условиями</NuxtLink> работы с
                    сайтом
                </p>
            </UIInputCheckbox>
            <button
                class="button button--gradient button--action"
                @click="submitEventRequest(currentVacancyView?.id)"
                :disabled="!isFormValid"
            >
                Подтвердить
            </button>
        </div>
    </div>
</template>

<style scoped lang="scss">
.register__vacancy {
    width: 100%;
    background-color: $bg-primary;
    border-radius: 64px;
    gap: 48px;
    padding: 64px 32px;
    max-width: 664px;
    position: relative;
    height: 600px;
    overflow-y: auto;
    &::-webkit-scrollbar {
        height: 0;
    }
    @media (min-width: 1550px) {
        @include defaultBackgroundColorWithShadow(96px 64px 96px 64px);
        max-width: 860px;
    }

    &-header {
        margin-bottom: 32px;
        @media (min-width: 1550px) {
            margin-bottom: 48px;
        }
    }

    &-title {
        font-weight: 600;
        font-size: 32px;
        line-height: 44px;
        vertical-align: middle;
        color: $text-primary;
        margin-bottom: 8px;
        @media (min-width: 1550px) {
            font-size: 44px;
        }
    }

    &-sub-title {
        font-weight: 500;
        font-size: 20px;
        line-height: 100%;
        vertical-align: middle;
        color: $text-tertiary;
        @media (min-width: 1550px) {
            line-height: 32px;
            font-size: 28px;
        }
    }

    &-body {
        display: flex;
        flex-direction: column;
        gap: 32px;
        @media (min-width: 1550px) {
            gap: 48px;
        }
    }

    .button--white {
        position: absolute;
        top: 64px;
        right: 64px;
        border-radius: 50%;
    }

    .help__days {
        &-title {
            font-weight: 600;
            font-size: 24px;
            line-height: 32px;
            vertical-align: middle;
            color: $text-primary;
            margin-bottom: 24px;
        }
        &-list {
            margin-bottom: 32px;
            display: flex;
            flex-direction: column;
            gap: 24px 0;
            @media (min-width: 1550px) {
                margin-bottom: 56px;
            }
        }
    }
    .agree-checkbox {
        &:deep(.ui-checkbox__box) {
            width: 52px;
            height: 52px;
            border-radius: 12px;
            background-color: #fff;
        }
        &:deep(.ui-checkbox__icon) {
            width: 32px;
        }
    }
    .agree-text,
    .agree-link {
        font-weight: 500;
        font-size: 24px;
        line-height: 32px;
        vertical-align: middle;
    }
    .agree-text {
        color: $text-primary;
        display: flex;
        align-items: center;
    }
    .agree-link {
        color: $text-link;
        display: block;
        margin: 0 5px;
    }
}
</style>
