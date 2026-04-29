import { forwardRef, type ReactNode } from 'react';

interface FormSectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

const FormSection = forwardRef<HTMLElement, FormSectionProps>(
  ({ id, title, children }, ref) => {
    return (
      <section
        id={id}
        ref={ref}
        className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 md:p-10 p-6 scroll-mt-10 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] group"
      >
        <h3 className="text-2xl font-bold text-slate-800 mb-8 pb-4 border-b border-slate-100 flex items-center relative">
          {title}
          <div className="absolute bottom-0 left-0 h-[2px] w-16 bg-slate-900 transition-all duration-500 group-hover:w-full" />
        </h3>
        <div>
          {children}
        </div>
      </section>
    );
  }
);

FormSection.displayName = 'FormSection';

export default FormSection;
