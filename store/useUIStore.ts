import { defineStore } from 'pinia';
import type { Component } from 'vue';

export const useUIStore = defineStore('uiStore', () => {
    /**
     * Флаг активности модального окна по центру.
     */
    const isModalCenterActive = ref(false);

    /**
     * Активный компонент (слот), отображаемый в модальном окне по центру.
     */
    const activeModalCenterComponent = shallowRef<Component | null>(null);

    /**
     * Переключает видимость центрального модального окна.
     *
     * Если передано `true`, модалка откроется. Если `false` — закроется и
     * произойдёт очистка активного компонента (`activeModalCenterComponent`),
     * чтобы завершить его жизненный цикл и освободить ресурсы.
     *
     * Если значение не передано, флаг будет инвертирован.
     *
     * @param value - Принудительное значение (true/false). По умолчанию — инверсия текущего.
     */
    function toggleModalCenter(value?: boolean): void {
        const newValue = value ?? !isModalCenterActive.value;
        isModalCenterActive.value = newValue;
        document.body.style.overflow = 'hidden';
        if (!newValue) {
            activeModalCenterComponent.value = null;
            document.body.style.overflow = 'inherit';
        }
    }

    /**
     * Устанавливает активный компонент для модального окна по центру.
     *
     * @param component - Компонент Vue, который нужно отобразить в модалке.
     */
    function setActiveModalCenterComponent(component: Component): void {
        activeModalCenterComponent.value = component;
    }

    return {
        isModalCenterActive,
        toggleModalCenter,
        activeModalCenterComponent,
        setActiveModalCenterComponent,
    };
});
