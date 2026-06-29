'use client';

import { experienceOptions, roleOptions } from '@/data/careers';
import { SelectInput } from '@/src/components/inputs/select-input';
import { TextAreaInput } from '@/src/components/inputs/textarea-input';
import { TextInput } from '@/src/components/inputs/text-input';
import { cn } from '@/src/utils/shadcn';
import { Formik } from 'formik';
import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import * as Yup from 'yup';
import { applicationFormSubmit } from './server/application-form-submit';

const MAX_CV_BYTES = 10 * 1024 * 1024;
const CV_PATTERN = /\.(pdf|doc|docx)$/i;

const fieldClass =
  'w-full rounded-[10px] border border-rule bg-paper-2 px-3.5 py-3 font-home-body text-[15px] text-ink transition focus:border-brand-green focus:outline-none focus:ring-[3px] focus:ring-brand-green/20';

const roleSelectOptions = roleOptions.map((title) => ({
  value: title,
  label: title,
}));

const experienceSelectOptions = experienceOptions.map((label) => ({
  value: label,
  label,
}));

const schema = Yup.object({
  name: Yup.string().trim().required('Please enter your name.'),
  email: Yup.string()
    .email('Please enter a valid email.')
    .required('Please enter a valid email.'),
  phone: Yup.string(),
  role: Yup.string().required('Please choose a role.'),
  experience: Yup.string(),
  portfolio: Yup.string().test(
    'url',
    'Enter a valid URL.',
    (value) => !value || Yup.string().url().isValidSync(value)
  ),
  cv: Yup.mixed<File>()
    .required('Please attach your CV (PDF or Word).')
    .test('fileType', 'Please attach your CV (PDF or Word).', (value) => {
      if (!(value instanceof File)) return false;
      return CV_PATTERN.test(value.name);
    })
    .test('fileSize', 'CV must be 10MB or smaller.', (value) => {
      if (!(value instanceof File)) return false;
      return value.size <= MAX_CV_BYTES;
    }),
  message: Yup.string().trim().required('Please add a short cover note.'),
  consent: Yup.boolean()
    .oneOf([true], 'Please accept to continue.')
    .required('Please accept to continue.'),
});

function Field({
  label,
  required,
  error,
  className,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-2',
        error &&
          '[&_input]:border-brand-amber [&_select]:border-brand-amber [&_textarea]:border-brand-amber',
        className
      )}
    >
      <label className="font-home-mono text-[12.5px] tracking-[0.02em] text-ink">
        {label}
        {required && <span className="text-brand-amber"> *</span>}
      </label>
      {children}
      {error && (
        <span className="font-home-mono text-xs text-brand-amber">{error}</span>
      )}
    </div>
  );
}

function resolveInitialRole(roleParam: string | null): string {
  if (!roleParam) return '';
  return roleOptions.includes(roleParam) ? roleParam : '';
}

export function ApplyForm() {
  const searchParams = useSearchParams();
  const initialRole = useMemo(
    () => resolveInitialRole(searchParams.get('role')),
    [searchParams]
  );
  const [submitted, setSubmitted] = useState(false);
  const [cvFileName, setCvFileName] = useState('PDF or Word · max 10MB');

  if (submitted) {
    return (
      <div
        className="rounded-[14px] border border-l-[3px] border-brand-green bg-[color-mix(in_srgb,#0E7A4F_8%,#F1F2EE)] p-6"
        role="status"
      >
        <div className="font-home-heading text-lg font-bold text-brand-green-deep">
          Application received — thank you.
        </div>
        <p className="mt-1.5 text-sm text-graphite">
          We&apos;ll review your application and get back to you either way,
          usually within a week. Keep an eye on your inbox.
        </p>
      </div>
    );
  }

  return (
    <Formik
      initialValues={{
        name: '',
        email: '',
        phone: '',
        role: initialRole,
        experience: experienceOptions[0],
        portfolio: '',
        cv: null as File | null,
        message: '',
        consent: false,
      }}
      enableReinitialize
      validationSchema={schema}
      onSubmit={async (values, { resetForm }) => {
        const formData = new FormData();
        formData.append('name', values.name.trim());
        formData.append('email', values.email.trim());
        if (values.phone) formData.append('phone', values.phone.trim());
        formData.append('role', values.role);
        if (values.experience) formData.append('experience', values.experience);
        if (values.portfolio)
          formData.append('portfolio', values.portfolio.trim());
        if (values.cv) formData.append('cv', values.cv);
        formData.append('message', values.message.trim());
        formData.append('consent', values.consent ? 'true' : 'false');

        const result = await applicationFormSubmit(formData);
        if (result.data === null) {
          toast.error(result.message);
        } else {
          setSubmitted(true);
          resetForm();
          setCvFileName('PDF or Word · max 10MB');
        }
      }}
    >
      {({
        values,
        errors,
        touched,
        handleChange,
        handleBlur,
        handleSubmit,
        setFieldValue,
        setFieldTouched,
        isSubmitting,
      }) => (
        <form onSubmit={handleSubmit}>
          <div className="grid gap-[18px] sm:grid-cols-2">
            <Field
              label="Full name"
              required
              error={touched.name ? errors.name : undefined}
            >
              <TextInput
                name="name"
                autoComplete="name"
                placeholder="Jane Cooper"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                className={fieldClass}
              />
            </Field>
            <Field
              label="Email"
              required
              error={touched.email ? errors.email : undefined}
            >
              <TextInput
                name="email"
                type="email"
                autoComplete="email"
                placeholder="jane@email.com"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                className={fieldClass}
              />
            </Field>
            <Field label="Phone">
              <TextInput
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="Optional"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                className={fieldClass}
              />
            </Field>
            <Field
              label="Role"
              required
              error={touched.role ? errors.role : undefined}
            >
              <SelectInput
                name="role"
                placeholder="Select a role"
                options={roleSelectOptions}
                value={values.role}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                className={fieldClass}
              />
            </Field>
            <Field label="Years of experience">
              <SelectInput
                name="experience"
                options={experienceSelectOptions}
                value={values.experience}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                className={fieldClass}
              />
            </Field>
            <Field
              label="Portfolio / GitHub / LinkedIn"
              error={touched.portfolio ? errors.portfolio : undefined}
            >
              <TextInput
                name="portfolio"
                type="url"
                placeholder="https://"
                value={values.portfolio}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                className={fieldClass}
              />
            </Field>
            <Field
              label="Resume / CV"
              required
              className="sm:col-span-2"
              error={touched.cv ? (errors.cv as string | undefined) : undefined}
            >
              <div
                className={cn(
                  'flex items-center gap-3.5 rounded-[10px] border border-dashed border-rule bg-paper-2 p-3.5',
                  touched.cv && errors.cv && 'border-brand-amber'
                )}
              >
                <input
                  id="cv"
                  name="cv"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="sr-only"
                  disabled={isSubmitting}
                  onChange={(event) => {
                    const file = event.currentTarget.files?.[0] ?? null;
                    void setFieldValue('cv', file);
                    void setFieldTouched('cv', true, false);
                    setCvFileName(file?.name ?? 'PDF or Word · max 10MB');
                  }}
                  onBlur={() => void setFieldTouched('cv', true)}
                />
                <label
                  htmlFor="cv"
                  className="cursor-pointer whitespace-nowrap rounded-lg border border-rule bg-paper px-3.5 py-2 font-home-mono text-[13px] transition hover:border-ink"
                >
                  Choose file
                </label>
                <span className="truncate font-home-mono text-[13px] text-graphite">
                  {cvFileName}
                </span>
              </div>
            </Field>
            <Field
              label="Cover note"
              required
              className="sm:col-span-2"
              error={touched.message ? errors.message : undefined}
            >
              <TextAreaInput
                name="message"
                placeholder="Why this role, and a few highlights of relevant work."
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                className={cn(fieldClass, 'min-h-[120px] resize-y pt-3')}
              />
            </Field>
            <div className="sm:col-span-2">
              <div className="flex items-start gap-3">
                <input
                  id="consent"
                  name="consent"
                  type="checkbox"
                  checked={values.consent}
                  disabled={isSubmitting}
                  className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-brand-green"
                  onChange={(event) => {
                    void setFieldValue('consent', event.target.checked);
                  }}
                  onBlur={handleBlur}
                />
                <label
                  htmlFor="consent"
                  className={cn(
                    'text-sm text-graphite',
                    touched.consent && errors.consent && 'text-brand-amber'
                  )}
                >
                  I agree to CanCod storing my application data for recruitment
                  purposes. <span className="text-brand-amber">*</span>
                </label>
              </div>
              {touched.consent && errors.consent && (
                <span className="mt-2 block font-home-mono text-xs text-brand-amber">
                  {errors.consent}
                </span>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-[10px] border border-brand-green bg-brand-green px-[22px] py-3.5 font-home-mono text-sm font-medium text-[#F4FAF6] transition hover:bg-brand-green-deep disabled:opacity-60"
            >
              Submit application
              <span aria-hidden="true">↗</span>
            </button>
            <span className="font-home-mono text-[12.5px] text-graphite">
              {'// we reply to every applicant'}
            </span>
          </div>
        </form>
      )}
    </Formik>
  );
}
