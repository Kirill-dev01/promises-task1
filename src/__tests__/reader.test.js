import read from '../js/reader';

test('should read data from file', () => {
    // Вызываем реальную функцию read() и проверяем, что она вернула Promise с буфером
    return read().then((data) => {
        expect(data).toBeInstanceOf(ArrayBuffer);
    });
});