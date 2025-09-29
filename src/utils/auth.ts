import { v4 as uuidv4 } from 'uuid';

const isLogin = () => {
    return (
        !!localStorage.getItem("token") &&
        localStorage.getItem("token") !== "110"
    );
};

const getToken = () => {
    return localStorage.getItem("token");
};

const setToken = (token: string) => {
    localStorage.setItem("token", token);
};

const clearToken = () => {
    localStorage.removeItem("token");
};

export { isLogin, getToken, setToken, clearToken };
