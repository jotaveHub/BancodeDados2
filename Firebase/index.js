import app from "./database/firebase.js";
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";

const auth = getAuth(app);

try {
    const userCredential = await createUserWithEmailAndPassword(
        auth,
        "paulo@gmail.com",
        "123456"
    );
    console.log("Usuário criado:", userCredential.user.uid);
} catch (error) {
    console.error("Erro:", error.code, "-", error.message);
}