// Практика 12. async/await и параллельные задачи
console.log('Старт! Файл подключён');

// Ваш код — ниже.
function delay(value, ms, fail) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (fail === true) {
                reject(new Error('Сбой'));
            }
            else {
                resolve(value);
            }
        }, ms);
    });
}

async function loadTeam(name) {
    await delay(name, 2000, false);
    return name;
}

async function loadAll() {
    const results = await Promise.all([
        loadTeam('A'),
        loadTeam('B')
    ]);

    return results;
}

async function safeLoad() {
    try {
        await delay('404', 2000, true);
    } catch (error) {
        return error.message;
    }
}

async function inspect() {
    const results = await Promise.allSettled([
        loadTeam('A'),
        delay('B', 200, true)
    ]);

    return results;
}

async function first() {
    const result = await Promise.race([
        delay('A', 60, false),
        delay('B', 10, false)
    ]);

    return result;
}

async function fallback() {
    const result = await Promise.any([
        delay('Основной', 10, true),
        delay('Резерв', 40, false)
    ]);

    return result;
}

const output = document.querySelector('#result');
const loading = document.querySelector('#loading');

async function run(fail) {
    loading.textContent = 'Загрузка';
    output.textContent = '';

    try {
        if (fail === true) {
            await delay('', 40, true);
        } else {
            const teams = await loadAll();
            output.textContent = teams.join(', ');
        }
    } catch (error) {
        output.textContent = error.message;
    } finally {
        loading.textContent = 'Готово';
    }
}

document.querySelector('#load').addEventListener('click', () => {
    run(false);
});

document.querySelector('#fail').addEventListener('click', () => {
    run(true);
});