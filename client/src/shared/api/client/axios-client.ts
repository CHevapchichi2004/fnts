import axios, { AxiosError, AxiosResponse } from 'axios'

export const axiosInstance = axios.create({
    baseURL: 'http://localhost:3000/',
    withCredentials: true,
    timeout: 1000,
});

axiosInstance.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error: AxiosError) => {
        if (error.response && error.response.data) {
            return Promise.reject(error.response.data);
        }

        return Promise.reject({
            statusCode: 0,
            message: error.message || 'Network error',
            error: 'NetworkError'
        });
    }
);