import { sayHello } from "../src/say-hello";

describe('sayHello', function () {
    it('should return hello zaif', function () {
        expect(sayHello('zaif')).toBe(('Hello zaif'));
    });
});