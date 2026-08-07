export function generateRandomUser() {

    const randomNumber = Date.now();

    return {
        firstName: "John",
        lastName: "Smith",
        address: "123 Main Street",
        city: "Austin",
        state: "Texas",
        zipCode: "78701",
        phone: "5121234567",
        ssn: "123456789",
        username: `john${randomNumber}`,
        password: "Password123"
    };

}