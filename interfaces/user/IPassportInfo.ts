export interface IPassportInfo {
    series?: string; // Серия паспорта
    number?: string; // Номер паспорта
    issued_by?: string; // Кем выдан паспорт
    issue_date?: string; // Дата выдачи паспорта (формат: DD.MM.YYYY)
    department_code?: string; // Код подразделения
    residence_address?: string; // Адрес проживания
    registration_address?: string; // Адрес постоянной регистрации
}
