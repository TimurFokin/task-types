// 1. Интерфейс для обычного пользователя
interface IPerson {
    name: string;
    age: number;
    gender: 'male' | 'female';
}

// 2. Интерфейс для сотрудника (расширяет пользователя)
interface IEmployee extends IPerson {
    company: string;
}

// 3. Функция getPersons возвращает массив пользователей
export function getPersons(): IPerson[];

// 4. Функция personToString принимает пользователя ИЛИ сотрудника и возвращает строку
export function personToString(person: IPerson | IEmployee): string;
