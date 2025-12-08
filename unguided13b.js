class FileNotFoundError_2901 extends Error {
    constructor(filename) {
        super(`File '${filename}' tidak ditemukan atau kosong`);
        this.name = "FileNotFoundError_2901";
        this.filename = filename;
    }
}

class PermissionError_2901 extends Error {
    constructor(operation) {
        super(`Akses ditolak: tidak boleh ${operation} file rahasia`);
        this.name = "PermissionError_2901";
        this.operation = operation;
    }
}

class FileProcessor_2901 {
    static readFile_2901(filename) {
        return new Promise((resolve, reject) => {

            // Kosong atau missing.txt → FileNotFound
            if (!filename || filename === "missing.txt") {
                reject(new FileNotFoundError_2901(filename || "(kosong)"));
            }

            // Mengandung "secret" → izin ditolak
            else if (filename.includes("secret")) {
                reject(new PermissionError_2901("membaca"));
            }

            // corrupt → SyntaxError
            else if (filename === "corrupt.txt") {
                reject(new SyntaxError("File rusak, format tidak valid"));
            }

            // Normal → berisi teks
            else {
                resolve("INI ISI FILE NORMAL");
            }
        });
    }

    static processFileContent_2901(content) {
        if (typeof content !== "string") {
            throw new TypeError("Content harus string");
        }
        if (content.trim() === "") {
            throw new Error("File is empty");
        }
        return content.toUpperCase();
    }

        static async processFileSafely_2901(filename) {
        try {
            const content = await this.readFile_2901(filename);
            const result = this.processFileContent_2901(content);
            return result;
        } catch (error) {
            console.error(`Gagal memproses ${filename}: ${error.message}`);
            throw error; 
        } finally {
            const displayName = filename ? filename : "(tanpa nama)";
            console.log(`Selesai memproses file: ${displayName}`);
        }
    }
}

//  TESTING (JANGAN DIUBAH)
async function runTests_2901() {
    const files = ["data.txt", "missing.txt", "secret/config.txt", "", "corrupt.txt"];

    for (const file of files) {
        try {
            const result = await FileProcessor_2901.processFileSafely_2901(file);
            console.log(`Berhasil: ${file} -> ${result}`);
        } catch (error) {
            if (error instanceof FileNotFoundError_2901) {
                console.error(`File tidak ditemukan: ${error.filename}`);
            } else if (error instanceof PermissionError_2901) {
                console.error(`Akses ditolak: ${error.message}`);
            } else if (error instanceof TypeError) {
                console.error(`Tipe data salah: ${error.message}`);
            } else if (error instanceof SyntaxError) {
                console.error(`File rusak (Syntax): ${error.message}`);
            } else {
                console.error(`Error lain: ${error.message}`);
            }
        }
    }
}

runTests_2901();
