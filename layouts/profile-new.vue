<template>
    <UIHeader mode="profile" />

    <div class="profile container container--medium">
        <aside class="aside profile__aside">
            <ProfileMenu />
        </aside>

        <main class="main profile__main">
            <NuxtPage />
        </main>
    </div>

    <UIFooter />
</template>

<style scoped lang="scss">
.profile {
    display: flex;
    gap: 40px;
    padding: 40px 16px;

    &__aside {
        max-width: 380px;
        width: 100%;
    }

    &__main {
        width: 100%;
    }
}
</style>
