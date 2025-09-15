export function useUserDataSave() {
    const userStore = useUserStore();
    const { userProfile, userPassport } = storeToRefs(userStore);
    const { updateProfile, fetchUserData } = userStore;

    async function saveProfileSettings() {
        const newProfileData = {
            ...userProfile.value,
            passport: { ...userPassport.value },
        };

        const formData = new FormData();
        formData.append('_method', 'PATCH');

        for (const [key, value] of Object.entries(newProfileData)) {
            if (typeof value === 'object' && value !== null) {
                for (const [subKey, subValue] of Object.entries(value)) {
                    if (subValue !== undefined && subValue !== null) {
                        formData.append(`${key}[${subKey}]`, String(subValue));
                    }
                }
            } else if (value !== undefined && value !== null) {
                formData.append(key, String(value));
            }
        }

        try {
            await updateProfile(formData);
            await fetchUserData();
        } catch (error) {
            console.error('Ошибка сохранения профиля:', error);
            // Можешь ничего не делать, или просто логировать — как ты хочешь
        }
    }

    return {
        saveProfileSettings,
    };
}
