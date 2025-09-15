<script setup lang="ts">
import { useUIStore } from '~/store/useUIStore';
const { fetchUserData } = useUserStore();
const UIStore = useUIStore();
import dayjs from 'dayjs';
const { user, userProfile, userPassport } = storeToRefs(useUserStore());

const token = useCookie<string | null>('token');

onMounted(() => {
    if (token.value) {
        fetchUserData().then(() => {
            userProfile.value = {
                last_name: user.value?.last_name ?? '',
                first_name: user.value?.first_name ?? '',
                patronymic_name: user.value?.patronymic_name ?? '',
                date_of_birth:
                    dayjs(user.value?.date_of_birth).format('YYYY-MM-DD') ?? '',
                phone: user.value?.phone ?? '',
            };

            userPassport.value = {
                series: user.value?.passport?.series ?? '',
                number: user.value?.passport?.number ?? '',
                issued_by: user.value?.passport?.issued_by ?? '',
                issue_date:
                    dayjs(user.value?.passport?.issue_date).format(
                        'YYYY-MM-DD',
                    ) ?? '',
                department_code: user.value?.passport?.department_code ?? '',
                residence_address:
                    user.value?.passport?.residence_address ?? '',
                registration_address:
                    user.value?.passport?.registration_address ?? '',
            };
        });
    }
});
</script>

<template>
    <Transition name="fade">
        <UIModalCenter
            v-if="UIStore.isModalCenterActive"
            @close="UIStore.toggleModalCenter(false)"
        >
            <Transition
                name="fade"
                mode="out-in"
            >
                <Component :is="UIStore.activeModalCenterComponent" />
            </Transition>
        </UIModalCenter>
    </Transition>

    <NuxtLayout>
        <RouterView />
    </NuxtLayout>
</template>

<style lang="scss">
.fade-enter-active,
.fade-leave-active {
    transition: opacity $transition-duration linear;
}

.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
