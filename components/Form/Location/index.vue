<script setup lang="ts">
import { useUIStore } from '~/store/useUIStore';
import { IconCross } from 'assets/icons';
import debounce from 'debounce';
import IconCheckMark from '~/assets/icons/IconCheckMark.vue';

const { toggleModalCenter } = useUIStore();
const { searchLocationForm, fiasId, addressValue } =
    storeToRefs(useEventStore());
const isActionButtonDisabled = computed(() => {
    return !fiasId.value;
});
const { addresses } = storeToRefs(useEventStore());
const { fetchAddresses, fetchEvents } = useEventStore();
const debounceSearch = debounce(() => fetchAddresses(), 2000);

function closeForm(e: Event) {
    e?.preventDefault();
    toggleModalCenter();
    searchLocationForm.value = '';
}

function submit() {
    toggleModalCenter();
    fetchEvents();
    searchLocationForm.value = '';
}

function choiceAddress(fias: string, cityName: string) {
    fiasId.value = fias;
    addressValue.value = cityName;
}

watch(searchLocationForm, newVal => {
    searchLocationForm.value = newVal;
    debounceSearch();
});
</script>

<template>
    <form
        class="form form__location"
        @submit.prevent="submit"
    >
        <div class="form__header">
            <h2 class="form__title">Местоположение</h2>

            <button
                @click="closeForm"
                class="button button--white button--cross"
            >
                <IconCross />
            </button>
        </div>

        <div class="form__content">
            <div class="form__item">
                <UIInput
                    :model-value="searchLocationForm"
                    required
                    placeholder="Поиск"
                    @update:model-value="
                        (value: any) => (searchLocationForm = value)
                    "
                />
            </div>
            <ul
                v-if="addresses?.data"
                class="form__addresses-list"
            >
                <li
                    class="form__address-item"
                    v-for="address in addresses.data"
                    @click="choiceAddress(address.fias_id, address.value)"
                >
                    {{ address.value }}
                    <IconCheckMark v-if="fiasId === address.fias_id" />
                </li>
            </ul>
        </div>

        <div class="form__action">
            <button
                class="button button--gradient button--action"
                :disabled="isActionButtonDisabled"
            >
                Подтвердить
            </button>
        </div>
    </form>
</template>

<style scoped lang="scss">
.form {
    width: 100%;
    background-color: $bg-primary;
    border-radius: 64px;
    gap: 48px;
    padding: 64px 32px;
    min-width: 664px;
    position: relative;
    @media (min-width: 1550px) {
        @include defaultBackgroundColorWithShadow(96px 64px 96px 64px);
        min-width: 728px;
    }
    &__action {
        margin-top: auto;
    }
    &__addresses-list {
        height: 200px;
        overflow-y: auto;

        // &::-webkit-scrollbar {
        //     height: 0;
        // }
    }
    &__address-item {
        font-weight: 500;
        font-size: 24px;
        line-height: 32px;
        vertical-align: middle;
        padding: 20px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
}
</style>
