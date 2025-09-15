<script setup lang="ts">
import { useUIStore } from '~/store/useUIStore';
import { useUserStore } from '~/store/useUserStore';
import { IconCross } from 'assets/icons';
import { FormCode } from '#components';
import { cleanPhone } from '~/utils/global';

const { toggleModalCenter, setActiveModalCenterComponent } = useUIStore();
const { register } = useUserStore();
const { status, form } = storeToRefs(useUserStore());

async function submit() {
    await register({ phone: cleanPhone(form.value.phone) });

    if (status.value === 'success') {
        setActiveModalCenterComponent(FormCode);
    }
}

function closeForm(e: Event) {
    e?.preventDefault();
    toggleModalCenter();
    form.value = { phone: '' };
}

const isActionButtonDisabled = computed(() => {
    return !form.value.phone.trim();
});
</script>

<template>
    <form
        class="form form__login"
        @submit.prevent="submit"
    >
        <div class="form__header">
            <h2 class="form__title">Вход</h2>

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
                    v-model="form.phone"
                    required
                    placeholder="Ввод номера телефона"
                    :mask="'+7 (000) 000-00-00'"
                />
            </div>
        </div>

        <div class="form__action">
            <button
                class="button button--gradient button--action"
                :disabled="isActionButtonDisabled"
            >
                Войти
            </button>
        </div>
    </form>
</template>

<style scoped lang="scss">
.form {
    @include defaultBackgroundColorWithShadow(96px 64px 96px 64px);
    min-width: 728px;
    width: 100%;
    background-color: $bg-primary;
    border-radius: 64px;
    gap: 48px;
    position: relative;
}
</style>
