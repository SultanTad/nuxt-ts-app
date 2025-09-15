<script setup>
import bannerImage from '@/assets/images/banner-slider-bg.png';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const containerRef = ref(null);
const swiper = useSwiper(containerRef);
const completeBullet = ref(false);

const swiperContent = [
    {
        title: 'Стать волонтером просто',
        actionText: 'Зарегистрируйтесь',
        description: 'создайте профиль и расскажите о своих интересах.',
        button: 'Перейти 1',
        image: bannerImage,
    },
    {
        title: 'Стать волонтером просто',
        actionText: 'Зарегистрируйтесь',
        description: 'создайте профиль и расскажите о своих интересах.',
        button: 'Перейти 2',
    },
    {
        title: 'Стать волонтером просто',
        actionText: 'Зарегистрируйтесь',
        description: 'создайте профиль и расскажите о своих интересах.',
        button: 'Перейти 3',
    },
];
</script>

<template>
    <ClientOnly>
        <Swiper
            ref="containerRef"
            :modules="[Pagination, Autoplay]"
            :slides-per-view="'auto'"
            :loop="true"
            :speed="1000"
            :autoplay="{
                enabled: true,
                delay: 8000,
                disableOnInteraction: false,
            }"
            :pagination="{ clickable: true }"
            class="become-volunteer-swiper"
        >
            <SwiperSlide
                v-for="(slide, idx) in swiperContent"
                :key="idx"
                class="slide"
            >
                <div class="slide__content">
                    <h4>{{ slide.title }}</h4>
                    <h3>{{ slide.actionText }}</h3>
                    <p>{{ slide.description }}</p>
                </div>

                <img
                    v-if="slide.image"
                    :src="slide.image"
                    alt=""
                    class="slide__image"
                />

                <button class="button button--white">{{ slide.button }}</button>
            </SwiperSlide>
        </Swiper>
    </ClientOnly>
</template>

<style lang="scss">
.become-volunteer-swiper {
    border-radius: 64px;
    overflow: hidden;
    height: 640px;
    max-width: 1600px;
    width: 100%;

    .swiper-pagination {
        top: 38px;
        display: flex;
        padding: 0 60px;
        gap: 8px;

        .swiper-pagination-bullet {
            position: relative;
            height: 10px;
            border-radius: 10px;
            width: 100%;
            overflow: hidden;
            background: rgba(26, 29, 34, 0.2);
            opacity: 100%;

            &-active {
                &::after {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 0;
                    height: 100%;
                    background: #1a1d22; // Полностью непрозрачный прогресс
                    border-radius: 10px;
                    animation: progressBar 8s linear forwards;
                    z-index: 1000;
                }
            }
        }
    }
}

@keyframes progressBar {
    0% {
        width: 0;
    }
    100% {
        width: 100%;
    }
}
.slide {
    border-radius: 64px;
    background: linear-gradient(127deg, #60abff 24.87%, #0069e0 93.68%);
    padding: 96px 60px 60px 60px;
    color: $white;
    min-height: 640px;
    height: 100%;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;

    &__image {
        position: absolute;
        bottom: 0;
        right: 0;
        max-width: 667px;
        border-radius: 64px;
        height: 654px;
    }

    &__content {
        max-width: 574px;
        width: 100%;

        h4 {
            font-size: 44px;
            font-weight: 600;
            line-height: 100%;
            margin-bottom: 24px;
        }

        h3 {
            font-size: 28px;
            font-weight: 600;
            line-height: 114.286%;
            margin-bottom: 8px;
        }

        p {
            font-size: 24px;
            font-style: normal;
            font-weight: 500;
            line-height: 133.333%;
            opacity: 0.5;
        }
    }

    .button {
        max-width: 150px;
    }
}
</style>
