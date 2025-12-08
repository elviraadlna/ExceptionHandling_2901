const readline = require("readline");

class LoginError_2901 extends Error {
    constructor(message) {
        super(message);
        this.name = "LoginError_2901";
    }
}

class ValidationError_2901 extends LoginError_2901 {
    constructor(message) {
        super(message);
        this.name = "ValidationError_2901";
    }
}

class AuthError_2901 extends LoginError_2901 {
    constructor(message) {
        super(message);
        this.name = "AuthError_2901";
    }
}

class SystemError_2901 extends LoginError_2901 {
    constructor(message) {
        super(message);
        this.name = "SystemError_2901";
    }
}

class LoginService_2901 {
    static validateInput_2901(username, password) {
        if (typeof username !== "string" || typeof password !== "string") {
            throw new ValidationError_2901("Input harus berupa string.");
        }
        if (username.trim() === "" || password.trim() === "") {
            throw new ValidationError_2901("Username atau password tidak boleh kosong.");
        }
        if (username.length < 4) {
            throw new ValidationError_2901("Username minimal 4 karakter.");
        }
        if (password.length < 6) {
            throw new ValidationError_2901("Password minimal 6 karakter.");
        }
    }

    static authenticate_2901(username, password) {
        // Simulasi user database
        const USERS = {
            "admin": "admin123",
            "user2901": "password2901"
        };

        if (!(username in USERS)) {
            throw new AuthError_2901("Username tidak terdaftar.");
        }

        if (USERS[username] !== password) {
            throw new AuthError_2901("Password salah");
        }

        return true;
    }
}


const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function askQuestion_2901(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

async function loginPage_2901() {
    console.log("=== LOGIN TERMINAL 2901 ===");

    while (true) {
        let username, password;

        try {
            username = await askQuestion_2901("Username: ");
            password = await askQuestion_2901("Password: ");

            // VALIDATION
            LoginService_2901.validateInput_2901(username, password);

            // AUTHENTICATION
            LoginService_2901.authenticate_2901(username, password);

            console.log("Login berhasil → Selamat datang!");
            break;

        } catch (error) {

            if (error instanceof ValidationError_2901) {
                console.error("Validasi gagal:", error.message);

            } else if (error instanceof AuthError_2901) {
                console.error("Autentikasi gagal:", error.message);

            } else {
                // Unexpected error
                console.error("Error sistem:", error.message);
                throw new SystemError_2901("Terjadi kesalahan tidak terduga.");
            }

        } finally {
            console.log("Proses login selesai.\n");
        }
    }

    rl.close();
}

loginPage_2901();
