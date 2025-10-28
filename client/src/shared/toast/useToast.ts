// shared/hooks/useCustomToast.ts
import { toast, } from 'react-toastify';



export const useToast = () => {
    const showSuccess = (message: string) => {
        toast.success(message, {
            className: 'my-custom-success-toast',
        });
    };

    const showError = (error?: string,) => {

        toast.error(error ? error : 'Что-то пошло не так. Попробуйте позже!', {
            className: 'my-custom-error-toast',
            autoClose: 5000,
            closeButton: true
        });
    };


    return { showSuccess, showError };
};