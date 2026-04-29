import { useState, useRef, useEffect } from 'react';
import { Formik, Form } from 'formik';
import Sidebar from './components/Sidebar';
import FormSection from './components/FormSection';
import FormField from './components/FormField';
import ShimmerOverlay from './components/ShimmerOverlay';
import SuccessModal from './components/SuccessModal';

interface FormValues {
  firstName: string;
  lastName: string;
  middleName: string;
  gender: string;
  email: string;
  phone: string;
  linkedIn: string;
  website: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  company: string;
  role: string;
  experience: string;
  skills: string;
}

const initialValues: FormValues = {
  firstName: '',
  lastName: '',
  middleName: '',
  gender: '',
  email: '',
  phone: '',
  linkedIn: '',
  website: '',
  address: '',
  city: '',
  state: '',
  zipCode: '',
  company: '',
  role: '',
  experience: '',
  skills: '',
};



function App() {
  const [highlightedSections, setHighlightedSections] = useState<string[]>([]);
  const [showShimmer, setShowShimmer] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            setHighlightedSections((prev) => {
              if (!prev.includes(sectionId)) {
                return [...prev, sectionId];
              }
              return prev;
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);



  return (
    <div className="flex flex-col md:flex-row h-screen w-full bg-slate-50 overflow-hidden font-sans">
      <Sidebar highlightedSections={highlightedSections} />

      <div className="flex-1 overflow-y-auto relative scroll-smooth">
        {showShimmer && <ShimmerOverlay />}
        {showModal && <SuccessModal onClose={() => setShowModal(false)} />}

        <div className="max-w-4xl mx-auto md:py-16 py-10 md:px-10 px-6">
          <div className="mb-12">
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Registration Form</h1>
            <p className="text-slate-500 mt-3 text-lg">Please fill out all the sections below to complete your profile.</p>
          </div>

          <Formik
            initialValues={initialValues}
            onSubmit={async (_values, { resetForm }) => {
              setShowShimmer(true);

              await new Promise((resolve) => setTimeout(resolve, 3000));

              setShowShimmer(false);
              resetForm();
              setShowModal(true);
            }}
            validateOnBlur={false}
            validateOnChange={false}
          >
            {() => (
              <Form className="space-y-16">
                {/* Section A */}
                <FormSection
                  id="section-A"
                  title="Section A — Personal Info"
                  ref={(el) => { sectionRefs.current[0] = el; }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField name="firstName" placeholder="First Name" validator="required" />
                    <FormField name="lastName" placeholder="Last Name" validator="required" />
                    <FormField name="middleName" placeholder="Middle Name" />
                    <FormField
                      name="gender"
                      placeholder="Gender"
                      validator="required"
                      options={[
                        { label: 'Male', value: 'male' },
                        { label: 'Female', value: 'female' },
                        { label: 'Non-binary', value: 'non-binary' },
                        { label: 'Prefer not to say', value: 'prefer-not-to-say' }
                      ]}
                    />
                  </div>
                </FormSection>

                {/* Section B */}
                <FormSection
                  id="section-B"
                  title="Section B — Contact Info"
                  ref={(el) => { sectionRefs.current[1] = el; }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField name="email" placeholder="Email Address" validator="email" />
                    <FormField name="phone" placeholder="Phone Number" validator="phone" />
                    <FormField name="linkedIn" placeholder="LinkedIn URL" />
                    <FormField name="website" placeholder="Portfolio Website" />
                  </div>
                </FormSection>

                {/* Section C */}
                <FormSection
                  id="section-C"
                  title="Section C — Address"
                  ref={(el) => { sectionRefs.current[2] = el; }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField name="address" placeholder="Street Address" validator="required" />
                    <FormField name="city" placeholder="City" validator="required" />
                    <FormField name="state" placeholder="State/Province" validator="required" />
                    <FormField name="zipCode" placeholder="Zip/Postal Code" validator="number" />
                  </div>
                </FormSection>

                {/* Section D */}
                <FormSection
                  id="section-D"
                  title="Section D — Professional Info"
                  ref={(el) => { sectionRefs.current[3] = el; }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField name="company" placeholder="Company Name" validator="required" />
                    <FormField name="role" placeholder="Job Role" validator="required" />
                    <FormField name="experience" placeholder="Years of Experience" validator="number" />
                    <FormField name="skills" placeholder="Core Skills (comma separated)" validator="required" />
                  </div>
                </FormSection>

                <div className="pt-10 border-t border-slate-200 flex justify-end">
                  <button
                    type="submit"
                    className="w-full md:w-auto bg-slate-900 hover:bg-slate-800 text-white font-semibold py-4 px-12 rounded-xl transition-all shadow-md hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0 text-lg"
                  >
                    Submit Registration
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
}

export default App;
