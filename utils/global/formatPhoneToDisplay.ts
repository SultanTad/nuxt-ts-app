export function formatPhoneToDisplay(phone: string) {
    if (!phone) return 'Номер не указан';

    let cleanedPhone = phone.replace(/\D/g, '');

    if (cleanedPhone.startsWith('8')) {
        cleanedPhone = '7' + cleanedPhone.slice(1);
    }

    if (cleanedPhone.length === 11) {
        return `+7 (${cleanedPhone.slice(1, 4)}) ${cleanedPhone.slice(4, 7)}-${cleanedPhone.slice(7, 9)}-${cleanedPhone.slice(9, 11)}`;
    }

    return phone;
}
