export function formatPhoneToLink(phone: string) {
    if (!phone) return;

    let cleanedPhone = phone.replace(/\D/g, '');

    if (cleanedPhone.startsWith('8')) {
        cleanedPhone = '+7' + cleanedPhone.slice(1);
    } else if (cleanedPhone.startsWith('7')) {
        cleanedPhone = '+7' + cleanedPhone.slice(1);
    } else if (!cleanedPhone.startsWith('+7')) {
        cleanedPhone = '+' + cleanedPhone;
    }

    return `tel:${cleanedPhone}`;
}
