export function cleanPhone(phone: string) {
    return phone.match(/\d+/g)?.join('') || '';
}
