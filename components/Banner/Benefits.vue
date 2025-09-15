<script setup lang="ts">
import {
    IconBenefitSearch,
    IconBenefitRegister,
    IconBenefitHelp,
    IconBenefitExperience,
} from 'assets/icons/benefits';

const benefitsList = [
    {
        title: 'Поиск',
        description: 'Найдите мероприятие или проект в системе',
        icon: IconBenefitSearch,
    },
    {
        title: 'Регистрация',
        description: 'Оставьте заявку на участие в мероприятие',
        icon: IconBenefitRegister,
    },
    {
        title: 'Помощь',
        description: 'Станьте добровольцем в команде единомышленников',
        icon: IconBenefitHelp,
    },
    {
        title: 'Опыт',
        description: 'Ваш опыт сохранится в электронном портфолио',
        icon: IconBenefitExperience,
    },
];
</script>

<template>
    <section class="banner banner--benefits">
        <div class="banner__content">
            <div class="banner__content--left">
                <h2 class="banner__title">
                    Фонд "Инсан" — <br />
                    помощь,<br />
                    которая имеет значение
                </h2>

                <p class="banner__text">
                    Станьте волонтером, чтобы
                    <br />
                    помогать другим и получать <br />уникальный опыт
                </p>
            </div>

            <div class="banner__content--right">
                <div
                    v-for="(item, index) in benefitsList"
                    :key="index"
                    class="card benefit__card"
                >
                    <div class="card__header">
                        <p>{{ item.title }}</p>
                        <span>0{{ index + 1 }}</span>
                    </div>
                    <div class="card__content">
                        <p>{{ item.description }}</p>
                        <div
                            v-if="item.icon"
                            class="card__icon"
                        >
                            <Component :is="item.icon" />
                        </div>
                    </div>
                </div>

                <BannerCallSmall />
            </div>
        </div>
    </section>
</template>

<style scoped lang="scss">
.banner {
    max-height: unset;
    position: relative;

    &--benefits {
        border-radius: 64px;
        background: linear-gradient(127deg, #60abff 24.87%, #0069e0 93.68%);
    }

    &__content {
        display: flex;
        gap: 100px;
        min-height: 100vh;
        &--left {
            display: flex;
            flex-direction: column;
            gap: 100px;
            position: sticky;
            left: 0;
            top: 0;
            height: fit-content;
        }

        &--right {
            display: flex;
            flex-direction: column;
            gap: 24px;
        }
    }

    &__title {
        color: $white;
        font-size: 88px;
        line-height: 109.091%;
        font-weight: 600;
    }

    &__text {
        color: $white;
        font-size: 32px;
        line-height: 112.5%;
    }
}

.card {
    max-width: 770px;
    width: 100%;
    max-height: 310px;
    height: 100%;
    padding: 32px;
    display: flex;
    flex-direction: column;
    gap: 60px;

    border-radius: 48px;
    border: 2px solid #fff;
    background: rgba(255, 255, 255, 0.16);

    &__header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;

        color: $white;
        font-size: 24px;
        font-weight: 500;
        line-height: 133.333%;
    }

    &__content {
        display: flex;
        gap: 80px;
        align-items: flex-end;

        color: $white;
        font-size: 32px;
        font-weight: 600;
        line-height: 112.5%;
    }

    &__icon {
        border-radius: 40px;
        background: $white;
        padding: 24px;

        > svg {
            display: block;
        }
    }
}
</style>
