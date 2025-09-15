<script setup lang="ts">
const error = useError();
const router = useRouter();

function goHome() {
    router.push('/');
}

definePageMeta({
    layout: 'clear',
});
</script>

<template>
    <div class="container error">
        <h1>
            {{ error?.statusCode || 404 }}
        </h1>
        <p>
            {{ error?.message || 'Страница не найдена' }}
        </p>
        <button
            @click="goHome"
            class="button button--gradient"
        >
            На главную
        </button>
    </div>
</template>

<style scoped lang="scss">
.error {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 30px;
    text-align: center;
    height: 100vh;

    h1 {
        font-size: calc(4 * $text-size);
    }

    button {
        max-width: 500px;
        width: 100%;
        margin: 0 auto;
    }
}
</style>
