class ValidationError_2901 extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError_2901";
    }
}

class DatabaseError_2901 extends Error {
    constructor(message) {
        super(message);
        this.name = "DatabaseError_2901";
    }
}

class UserService_2901 {
    static validateEmail_2901(email) {
        if (typeof email !== "string" || !email.includes("@") || !email.includes(".")) {
            throw new ValidationError_2901("Email tidak valid. Harus berisi @ dan domain.");
        }
    }

    static validatePassword_2901(password) {
        const min = password.length >= 8;
        const up = /[A-Z]/.test(password);
        const low = /[a-z]/.test(password);
        const digit = /[0-9]/.test(password);

        if (!min || !up || !low || !digit) {
            throw new ValidationError_2901(
                "Password minimal 8 karakter, harus ada huruf besar, kecil, dan angka."
            );
        }
    }

    static async login_2901(email, password) {
        try {
            this.validateEmail_2901(email);
            this.validatePassword_2901(password);

            const user = await new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (email !== "admin@app.com") {
                        reject(new DatabaseError_2901("User tidak ditemukan di database."));
                    } else {
                        resolve({
                            email: "admin@app.com",
                            role: "admin",
                            status: "logged in"
                        });
                    }
                }, 200);
            });

            return user;
        } catch (error) {
            throw error;
        } finally {
            console.log("Cleanup login attempt");
        }
    }
}

// testing
async function testLogin_2901() {
    const tests = [
        { email: "budiexample.com", password: "Rahasia123" },  // email salah
        { email: "budi@example.com", password: "abc" },        // password salah
        { email: "random@app.com", password: "Rahasia123" },   // user tidak ada
        { email: "admin@app.com", password: "Rahasia123" }     // sukses
    ];
    for (const t of tests) {
        try {
            const user = await UserService_2901.login_2901(t.email, t.password);
            console.log("Login berhasil:", user);
        } catch (error) {
            if (error instanceof ValidationError_2901) {
                console.error("Validasi gagal:", error.message);
            } else if (error instanceof DatabaseError_2901) {
                console.error("Database error:", error.message);
            } else {
                console.error("Error tidak terduga:", error.message);
                throw error; // lempar ulang agar stack trace tetap utuh
            }
        }
    }
}

testLogin_2901();