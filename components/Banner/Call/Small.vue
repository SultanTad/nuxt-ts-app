<script setup lang="ts">
import { IconRewardToBanner } from 'assets/icons/nav';
import { FormLogin } from '#components';

const { toggleModalCenter, setActiveModalCenterComponent } = useUIStore();

function loginHandler() {
    setActiveModalCenterComponent(FormLogin);
    toggleModalCenter();
}
</script>

<template>
    <div class="banner">
        <div class="banner__header">
            <p>Хотите помогать осознанно? Присоединяйтесь к нам!</p>
        </div>

        <div class="banner__content">
            <div class="banner__action">
                <button
                    @click="loginHandler"
                    class="button button--gradient"
                >
                    Стать волонтером
                </button>
            </div>

            <div class="banner__icon">
                <IconRewardToBanner />
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
.banner {
    @include defaultBackgroundColorWithShadow(32px 32px 32px 32px);
    min-height: 304px;
    height: 100%;

    display: flex;
    flex-direction: column;
    justify-content: space-between;

    &__header {
        p {
            color: $text-dark;
            font-size: 32px;
            font-style: normal;
            font-weight: 600;
            line-height: 112.5%;
        }
    }

    &__content {
        display: flex;
        justify-content: space-between;

        button {
            font-size: 24px;
            font-style: normal;
            font-weight: 500;
            line-height: 32px; /* 133.333% */
        }
    }

    &__icon {
        border-radius: 40px;
        background: $bg-primary;
        padding: 24px;
    }

    &__action {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        justify-content: flex-end;
    }
}
</style>
