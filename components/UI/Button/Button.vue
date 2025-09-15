<script setup>
const { fetchEvents } = useEventStore();
const { currentPage } = storeToRefs(useEventStore());
function updatePage() {
    currentPage.value += 1;
    fetchEvents();
}
</script>

<template>
    <button
        class="show__more-btn"
        @click="updatePage"
    >
        Показать еще
    </button>
</template>

<style lang="scss">
.show__more-btn {
    border-radius: 12px;
    padding: 24px 0;
    max-width: 600px;
    width: 100%;
    background: #dbdee3;
    font-weight: 500;
    font-size: 24px;
    line-height: 32px;
    text-align: center;
    vertical-align: middle;
    color: #1a1d22;
}
</style>
