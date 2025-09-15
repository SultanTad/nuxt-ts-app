<script setup lang="ts">
import type { IUserCode } from '~/interfaces';
import { IconCross } from 'assets/icons';
import { useUserStore } from '~/store/useUserStore';
import { cleanPhone } from '~/utils/global';
const { toggleModalCenter } = useUIStore();
const { verifyCode, fetchUserData } = useUserStore();
const { statusCode, form, code } = storeToRefs(useUserStore());

const codeForm = ref<IUserCode>({
    code: '',
});
const isActionButtonDisabled = computed(() => {
    return !codeForm.value.code.trim();
});
function closeForm(e: Event) {
    e?.preventDefault();
    toggleModalCenter();
    codeForm.value = { code: '' };
}

async function codeSubmit() {
    await verifyCode(codeForm.value, { phone: cleanPhone(form.value.phone) });
    await fetchUserData();
    console.log(code.value);

    if (statusCode.value === 'success') {
        toggleModalCenter();
    }
}
</script>

<template>
    <form
        class="form form__login"
        @submit.prevent="codeSubmit"
    >
        <div class="form__header">
            <h2 class="form__title">Код из СМС</h2>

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
                    v-model="codeForm.code"
                    required
                    placeholder="Введите код"
                    mask="0000"
                />
            </div>
        </div>

        <div class="form__action">
            <button
                class="button button--gradient button--action"
                :disabled="isActionButtonDisabled"
            >
                отправить
            </button>
        </div>
    </form>
</template>

<style scoped lang="scss">
.form {
    @include defaultBackgroundColorWithShadow(96px 64px 96px 64px);
    background-color: $bg-primary;
    border-radius: 64px;
    min-width: 600px;
    font-family: inherit;
    font-size: $text-size;
    overflow-y: auto;
    // height: 700px;
    position: relative;
}
</style>
