<script setup lang="ts">
import IconLogo from 'assets/icons/IconLogo.vue';
import {
    CONTACT_NUMBER,
    NAVIGATION_LIST,
} from '~/utils/mock-content/navigation';
import { formatPhoneToDisplay, formatPhoneToLink } from '~/utils/global/';
</script>

<template>
    <footer class="footer">
        <div class="footer__content container">
            <div class="footer__card">
                <div class="card__column">
                    <h4>Навигация</h4>

                    <nav class="footer__nav">
                        <ul class="nav">
                            <li
                                v-for="(item, index) in NAVIGATION_LIST"
                                :key="index"
                                class="nav__item"
                            >
                                <NuxtLink
                                    :to="item.href"
                                    :class="[
                                        'link',
                                        {
                                            'link--disabled':
                                                item.disabled ?? false,
                                        },
                                    ]"
                                >
                                    {{ item.label }}
                                </NuxtLink>
                            </li>
                        </ul>
                    </nav>
                </div>
                <div class="card__column">
                    <h4>Контакты</h4>
                    <nav class="footer__nav">
                        <ul class="nav">
                            <li>
                                <a :href="formatPhoneToLink(CONTACT_NUMBER)">
                                    {{ formatPhoneToDisplay(CONTACT_NUMBER) }}
                                </a>
                            </li>
                        </ul>
                    </nav>
                </div>
                <div class="card__column">
                    <IconLogo class="logo" />
                </div>
            </div>

            <div class="footer__description">
                <p>© 2023, «БФ Инсан»</p>
                <p>18+</p>
            </div>
        </div>
    </footer>
</template>

<style scoped lang="scss">
.footer {
    margin-top: 68px;
    font-size: 24px;
    font-weight: 500;
    line-height: 133%;
    padding-bottom: 60px;

    &__content {
        display: flex;
        flex-direction: column;
        gap: 24px;
    }

    &__card {
        @include defaultBackgroundColorWithShadow(60px);

        display: flex;
        justify-content: space-between;
        align-items: flex-start;

        h4 {
            color: $text-light-gray;
            font-size: 20px;
            line-height: 120%;
        }
    }

    &__description {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 60px;

        color: $text-dark-gray;
    }
}

.card {
    &__column {
        .logo {
            opacity: 0.1;
        }
    }
}

.nav {
    &__item {
        .link {
            font-size: $text-size;
            line-height: 133%;
            font-weight: 500;
            color: $text-dark;
        }
    }
}
</style>
