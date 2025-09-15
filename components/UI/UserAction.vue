<script setup lang="ts">
import { IconChevronDown } from 'assets/icons';
import IconProfileDefault from '~/assets/icons/IconProfileDefault.vue';

const props = defineProps<{
    userImage?: string;
}>();
</script>

<template>
    <NuxtLink
        to="/profile"
        class="action"
    >
        <div class="action__image">
            <NuxtImg
                v-if="props.userImage"
                :src="props.userImage"
                class="image"
            />
            <IconProfileDefault v-if="!props.userImage" />
        </div>

        <!-- <div class="action__wrapper">
            <IconChevronDown class="icon" />
        </div> -->
    </NuxtLink>
</template>

<style scoped lang="scss">
.action {
    display: flex;
    gap: 16px;
    align-items: center;
    background-color: #edeff1;
    padding: 6px;
    border-radius: 99px;
    width: 60px;
    justify-content: space-between;

    &__image {
        max-width: 52px;
        aspect-ratio: 1;
        overflow: hidden;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center;
        }
    }

    &__button {
        padding: 0;
    }
}
</style>
