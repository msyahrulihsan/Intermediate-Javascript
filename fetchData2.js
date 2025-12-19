// 1. Buat fungsi async bernama getTodo()
const getTodo = async (id) => {
    // 4. Bungkus dengan try-catch
    try {
        console.log("Mencoba mengambil data...");

        // 2. Gunakan await fetch
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);

        if (!response.ok) {
            throw new Error("Gagal mengambil data");
        }

        const data = await response.json();

        // 3. Tampilkan judul todo (title) di console
        console.log("Judul Todo:", data.title);

    } catch (error) {
        console.log("Terjadi Error:", error.message);
    } finally {
        console.log("--- Proses Selesai ---");
    }
};

// Pengetesan untuk Output
const main = async () => {
    await getTodo(1);
};

main();