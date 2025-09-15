<script setup lang="ts">
import { IconJellybeans, IconLikeIllustrations } from 'assets/icons';
</script>

<template>
    <section class="banner">
        <UIHeader
            class="banner__header--landing"
            style="width: 100%"
        />

        <IconJellybeans class="banner__icon banner__icon--jellybeans" />
        <IconLikeIllustrations class="banner__icon banner__icon--like" />

        <h1 class="banner__title">
            Меняем мир <span>вместе</span> <br />
            станьте частью команды <br />
            <span>Фонда "Инсан"</span>
        </h1>

        <p class="banner__description">
            Присоединяйтесь к сообществу волонтеров: <br />
            помогайте тем, кто в этом нуждается
        </p>

        <button class="button button--gradient">Хочу помочь</button>
    </section>
</template>

<style scoped lang="scss">
.banner {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    max-height: unset;
    padding: 40px 40px 160px 40px;
    gap: 60px;

    &__title {
        font-size: 100px;
        font-weight: 600;
        line-height: 117%;

        span {
            background: linear-gradient(90deg, #50b3b1 0%, #3681b9 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text; // для поддержки Firefox
            color: transparent;
        }
    }

    &__icon {
        position: absolute;

        &--like {
            bottom: 250px;
            left: 120px;
        }

        &--jellybeans {
            right: 46px;
            bottom: 98px;
        }

        @media (max-width: 1600px) {
            display: none;
        }
    }

    &__description {
        text-align: center;

        font-size: 32px;
        font-weight: 500;
        line-height: 112.5%;
    }

    .button {
        max-width: 200px;
        margin: 0 auto;
    }

    :deep(.header) {
        padding: 0;
    }
}
</style>
