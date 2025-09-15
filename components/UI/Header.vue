<script setup lang="ts">
import IconLogo from 'assets/icons/IconLogo.vue';
import IconBellNotification from 'assets/icons/IconBellNotification.vue';

import { NAVIGATION_LIST } from '~/utils/mock-content/navigation';
import { useUserStore } from '~/store/useUserStore';
import UserAction from '~/components/UI/UserAction.vue';
import { AppModes } from '~/utils/global';
import { useUIStore } from '~/store/useUIStore';
import { FormLogin } from '#components';

const { user } = storeToRefs(useUserStore());

const { toggleModalCenter, setActiveModalCenterComponent } = useUIStore();

const props = withDefaults(
    defineProps<{
        mode?: keyof typeof AppModes;
    }>(),
    {
        mode: 'landing',
    },
);

function loginHandler() {
    setActiveModalCenterComponent(FormLogin);
    toggleModalCenter();
}
</script>

<template>
    <header
        :class="[
            'header',
            { 'header--landing': props.mode === AppModes.landing },
            { 'header--profile': props.mode === AppModes.profile },
        ]"
    >
        <div class="header__content container">
            <NuxtLink
                to="/"
                class="link"
            >
                <IconLogo />
            </NuxtLink>

            <nav class="header__navigation">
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
                                { 'link--disabled': item.disabled ?? false },
                            ]"
                            :target="item.newTab ? '_blank' : undefined"
                        >
                            {{ item.label }}
                        </NuxtLink>
                    </li>
                </ul>
            </nav>

            <div
                v-if="props.mode === AppModes.landing && !user"
                class="header__action"
            >
                <button
                    @click="loginHandler"
                    class="button button--gray"
                >
                    Войти
                </button>
            </div>

            <div
                v-if="props.mode === AppModes.landing && user"
                class="header__action"
            >
                <button>
                    <IconBellNotification />
                </button>

                <UserAction :user-image="user?.thumbnail_url" />
            </div>

            <div
                v-if="props.mode === AppModes.profile"
                class="header__action"
            >
                <button>
                    <IconBellNotification />
                </button>

                <UserAction :user-image="user?.thumbnail_url" />
            </div>
        </div>
    </header>
</template>

<style scoped lang="scss">
.header {
    background: $white;
    padding: 16px 0;

    &__navigation {
        display: flex;
        align-items: center;
    }

    &__content {
        display: flex;
        justify-content: space-between;
    }

    &__action {
        display: flex;
        align-items: center;
        gap: 16px;
    }

    &--landing {
        .button {
            color: $text-dark;
            font-size: $text-size;
            background-color: $bg-primary;
        }
    }
}

.nav {
    display: flex;
    gap: 32px;
    align-items: center;
}
</style>
