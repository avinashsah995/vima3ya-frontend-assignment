interface SidebarProps {
  highlightedSections: string[];
}

export default function Sidebar({ highlightedSections }: SidebarProps) {
  const sections = [
    { id: 'section-A', label: 'Personal Info' },
    { id: 'section-B', label: 'Contact Info' },
    { id: 'section-C', label: 'Address' },
    { id: 'section-D', label: 'Professional Info' },
  ];

  return (
    <div className="w-full h-auto md:w-72 bg-white/80 md:bg-white/60 backdrop-blur-xl border-b md:border-b-0 md:border-r border-slate-200/60 flex flex-col md:h-full p-4 md:p-10 sticky top-0 shadow-[0_4px_24px_-12px_rgba(0,0,0,0.1)] md:shadow-[4px_0_24px_-12px_rgba(0,0,0,0.1)] z-20 shrink-0">
      <div className="mb-6 md:mb-12 flex items-center gap-3 md:block">
        <div className="h-10 w-10 bg-slate-900 rounded-xl flex items-center justify-center shadow-lg shadow-slate-900/20 md:mb-4 shrink-0">
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h2 className="text-sm uppercase tracking-widest font-bold text-slate-400">Navigation</h2>
      </div>

      <div className="overflow-x-auto no-scrollbar pb-2 md:pb-0 md:overflow-visible">
        <ul className="flex flex-row md:flex-col space-x-6 md:space-x-0 md:space-y-8 relative w-max md:w-auto px-1 md:px-0">
          <div className="hidden md:block absolute left-[15px] top-4 bottom-4 w-0.5 bg-slate-200 -z-10 rounded-full" />
          <div className="md:hidden absolute top-[15px] left-4 right-4 h-0.5 bg-slate-200 -z-10 rounded-full" />

          {sections.map((section) => {
            const isHighlighted = highlightedSections.includes(section.id);

            return (
              <li key={section.id} className="flex flex-col md:flex-row items-center md:items-center group cursor-default shrink-0">
                <div
                  className={`
                  w-8 h-8 rounded-full flex items-center justify-center border-[3px] 
                  transition-all duration-500 ease-out z-10 shrink-0
                  ${isHighlighted
                      ? 'bg-slate-900 border-slate-900 shadow-md shadow-slate-900/20 md:scale-110'
                      : 'bg-slate-50 border-slate-200'
                    }
                `}
                >
                  {isHighlighted && (
                    <svg className="w-4 h-4 text-white animate-in zoom-in" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span
                  className={`
                  mt-2 md:mt-0 md:ml-5 text-xs md:text-base font-semibold transition-all duration-500
                  ${isHighlighted ? 'text-slate-900 md:translate-x-1' : 'text-slate-400'}
                `}
                >
                  {section.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
