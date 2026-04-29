import { useField, useFormikContext } from 'formik';

interface FormFieldProps {
  name: string;
  placeholder: string;
  validator?: 'email' | 'phone' | 'required' | 'number';
  errorMessage?: string;
  options?: { label: string; value: string }[];
}

export default function FormField({
  name,
  placeholder,
  validator,
  errorMessage,
  options
}: FormFieldProps) {

  const validateField = (val: string) => {
    const defaultRequiredMsg = "This field is required";

    if (validator === 'required') {
      if (!val || val.trim() === '') {
        return errorMessage || defaultRequiredMsg;
      }
    }

    if (validator === 'email') {
      if (!val || val.trim() === '') {
        return errorMessage || defaultRequiredMsg;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(val)) {
        return errorMessage || "Invalid email address";
      }
    }

    if (validator === 'phone') {
      if (!val || val.trim() === '') {
        return errorMessage || defaultRequiredMsg;
      }
      const phoneRegex = /^\+?[\d\s-]{10,}$/;
      if (!phoneRegex.test(val)) {
        return errorMessage || "Invalid phone number";
      }
    }

    if (validator === 'number') {
      if (!val || val.trim() === '') {
        return errorMessage || defaultRequiredMsg;
      }
      if (!/^\d+$/.test(val)) {
        return errorMessage || "Must be a valid number";
      }
    }

    return undefined;
  };

  const [field, meta, helpers] = useField({ name, validate: validateField });
  const { submitCount } = useFormikContext();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (validator === 'number') {
      e.target.value = e.target.value.replace(/[^0-9]/g, '');
    }
    field.onChange(e);
    if (meta.error) {
      helpers.setError(undefined);
    }
  };

  const showError = submitCount > 0 && meta.error;

  return (
    <div className="flex flex-col mb-2 relative">
      <label
        htmlFor={name}
        className={`
          mb-2 text-sm font-semibold tracking-wide transition-colors duration-200 text-slate-600
        `}
      >
        {placeholder}
      </label>

      {options ? (
        <select
          {...field}
          onChange={handleChange}
          id={name}
          className={`
            w-full px-4 py-3.5 rounded-xl border bg-slate-50/50
            focus:outline-none focus:ring-4 transition-all duration-300
            text-slate-800 font-medium appearance-none
            ${showError
              ? 'border-red-300 focus:ring-red-100 focus:border-red-500 bg-red-50/30'
              : 'border-slate-200 focus:ring-slate-100 focus:border-slate-900 hover:border-slate-300 hover:bg-white focus:bg-white'
            }
          `}
        >
          <option value="" disabled>{placeholder}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...field}
          onChange={handleChange}
          id={name}
          type={validator === 'email' ? 'email' : validator === 'phone' ? 'tel' : 'text'}
          placeholder={placeholder}
          className={`
            w-full px-4 py-3.5 rounded-xl border bg-slate-50/50
            focus:outline-none focus:ring-4 transition-all duration-300
            text-slate-800 placeholder-slate-400 font-medium
            ${showError
              ? 'border-red-300 focus:ring-red-100 focus:border-red-500 bg-red-50/30'
              : 'border-slate-200 focus:ring-slate-100 focus:border-slate-900 hover:border-slate-300 hover:bg-white focus:bg-white'
            }
          `}
        />
      )}

      <div className="absolute -bottom-6 left-0">
        {showError && (
          <span className="text-xs text-red-500 font-bold tracking-wide animate-in slide-in-from-top-1 fade-in duration-200">
            {meta.error}
          </span>
        )}
      </div>
    </div>
  );
}
