const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    expect(userController.getUsers()).toContain(user);
  });

test('remove user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });

// user.service.test.js

test('debe regresar el usuario cuando el email existe', () => {
    const result = userService.findByEmail('juan@example.com');
    expect(result).toEqual({ id: 1, email: 'juan@example.com', name: 'Juan' });
});

test('debe regresar undefined cuando el email no existe', () => {
    const result = userService.findByEmail('inexistente@example.com');
    expect(result).toBeUndefined();
});

test('debe regresar el usuario cuando el id existe', () => {
    const result = userService.findById(1);
    expect(result).toEqual({ id: 1, email: 'juan@example.com', name: 'Juan' });
});

test('debe regresar undefined cuando el id no existe', () => {
    const result = userService.findById(999);
    expect(result).toBeUndefined();
});