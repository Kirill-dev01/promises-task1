import GameSavingLoader from '../js/GameSavingLoader';
import read from '../js/reader';

jest.mock('../js/reader');

beforeEach(() => {
    jest.resetAllMocks();
});

test('should load and parse data correctly', () => { // Убрали async, используем return promise
    const data = '{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}';

    const buffer = new ArrayBuffer(data.length * 2);
    const bufferView = new Uint16Array(buffer);
    for (let i = 0; i < data.length; i += 1) {
        bufferView[i] = data.charCodeAt(i);
    }

    read.mockResolvedValue(buffer);

    // Важно: возвращаем промис, чтобы Jest дождался выполнения
    return GameSavingLoader.load().then((result) => {
        const expected = {
            id: 9,
            created: 1546300800,
            userInfo: {
                id: 1,
                name: 'Hitman',
                level: 10,
                points: 2000,
            },
        };
        expect(result).toEqual(expected);
    });
});

test('should handle errors', () => {
    read.mockRejectedValue(new Error('Async error'));

    // Проверяем, что промис реджектится
    return expect(GameSavingLoader.load()).rejects.toThrow('Async error');
});