<script setup>
import { IconCross } from 'assets/icons';
const { toggleModalCenter } = useUIStore();
const { dateFrom, dateTo } = storeToRefs(useEventStore());
const { fetchEvents } = useEventStore();
const date = ref(null);

function closeModal(e) {
    e?.preventDefault();
    toggleModalCenter();
}

function sendDates() {
    fetchEvents();
    toggleModalCenter();
}

watch(date, val => {
    if (val?.from && val?.to) {
        dateFrom.value = val.from;
        dateTo.value = val.to;
    } else {
        dateFrom.value = val;
        dateTo.value = val;
    }
});
</script>
<template>
    <div class="datepicker">
        <div class="datepicker__header">
            <h2 class="datepicker__title">Когда</h2>
            <button
                @click="closeModal"
                class="button button--white button--cross"
            >
                <IconCross />
            </button>
        </div>
        <QDate
            v-model="date"
            :locale="ru"
            range
            minimal
        >
        </QDate>
        <div class="datepicker__action">
            <button
                class="button button--gradient button--action"
                @click="sendDates"
            >
                Подтвердить
            </button>
        </div>
    </div>
</template>

<style lang="scss">
.datepicker {
    @include defaultBackgroundColorWithShadow(96px 64px 96px 64px);
    min-width: 704px;
    width: 100%;
    background-color: $bg-primary;
    border-radius: 64px;
    gap: 48px;
    position: relative;
    min-height: 450px;
    padding-top: 56px;
    padding-bottom: 40px;
    @media (min-width: 1550px) {
        height: 842px;
        padding-top: 96px;
        padding-bottom: 96px;
    }
    &__header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 30px;
        .button--white {
            border-radius: 100%;
        }
        @media (min-width: 1550px) {
            margin-bottom: 48px;
        }
    }
    &__title {
        font-family: 'Inter', sans-serif;
        font-weight: 600;
        font-size: 44px;
        line-height: 44px;
        vertical-align: middle;
    }
    &__action {
        margin-top: 30px;
        display: flex;
        justify-content: center;
        .button--action {
            width: 100%;
        }
        @media (min-width: 1550px) {
            margin-top: 32px;
        }
    }
}

.q-date {
    box-shadow: none;
    background: transparent;
    max-width: 576px;
    width: 100%;
    @media (min-width: 1550px) {
        max-width: 576px;
    }
    &__navigation {
        margin-bottom: 16px;
        .items-center {
            &:nth-child(1) {
                button {
                    background: #dbdee3;
                    border-radius: 8px;
                    padding: 10px;
                    min-width: 80px;
                    min-height: 52px;
                    .q-btn__content {
                        position: relative;
                        &::after {
                            content: url(../../assets/images/Vector-datepicker.svg);
                            position: absolute;
                            top: -1px;
                            left: 20px;
                            transform: rotate(180deg);
                        }
                    }
                    .q-icon {
                        display: none;
                    }
                }
            }
            &:nth-child(3) {
                button {
                    background: #dbdee3;
                    border-radius: 8px;
                    padding: 10px;
                    min-width: 80px;
                    min-height: 52px;
                    .q-btn__content {
                        position: relative;
                        &::after {
                            content: url(../../assets/images/Vector-datepicker.svg);
                            position: absolute;
                            top: 4px;
                            left: 26px;
                        }
                    }
                    .q-icon {
                        display: none;
                    }
                }
            }
            &:nth-child(4) {
                display: none;
            }
            &:nth-child(6) {
                display: none;
            }
        }
        .relative-position {
            &:nth-child(2) {
                button {
                    font-weight: 600;
                    font-size: 28px;
                    line-height: 32px;
                    text-align: center;
                    color: #1a1d22;
                }
            }
            &:nth-child(5) {
                display: none;
            }
        }
    }
    &__calendar-item {
        font-weight: 500;
        line-height: 32px;
        text-align: center;
        color: #6e7a8f;
        .block {
            color: #1a1d22;
            font-weight: 500;
            line-height: 32px;
            font-size: 24px;
        }
        button {
            width: 72px;
            height: 48px;
            border-radius: 8px;
        }
        &::after {
            z-index: -1;
            border-style: solid;
        }
    }
    .text-primary {
        color: transparent !important;
    }
    .bg-primary {
        background: #1a1d22 !important;
        .block {
            color: #fff;
        }
    }
    &__calendar-weekdays {
        margin-bottom: 16px;
    }
    &__edit-range {
        &::after {
            background: #dbdee3;
        }
    }
    &__edit-range-from,
    &__edit-range-to {
        background: #dbdee3;
    }
    &__today {
        box-shadow: none;
    }
}
.q-date__navigation > div:first-child {
    width: unset;
}
.q-date__calendar-weekdays > div {
    opacity: 1;
    font-size: 24px;
}
.q-date__range:before,
.q-date__range-from:before,
.q-date__range-to:before {
    opacity: 1;
    background: #dbdee3;
}
</style>
