import { AlertCircle } from 'lucide-react';

const ErrorMessage = ({ message = "Unable to load data right now." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="p-4 bg-red-500/10 rounded-full mb-4">
        <AlertCircle className="w-8 h-8 text-red-400" />
      </div>
      <h3 className="text-lg font-medium text-textMain mb-2">Oops! Something went wrong</h3>
      <p className="text-textMuted">{message}</p>
    </div>
  );
};

export default ErrorMessage;
