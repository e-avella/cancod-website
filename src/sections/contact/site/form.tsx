'use client';

import { contactSectionData } from '@/data/contact-section/v2';
import { SelectInput } from '@/src/components/inputs/select-input';
import { TextAreaInput } from '@/src/components/inputs/textarea-input';
import { TextInput } from '@/src/components/inputs/text-input';
import { cn } from '@/src/utils/shadcn';
import { Formik } from 'formik';
import { useState } from 'react';
import { toast } from 'sonner';
import * as Yup from 'yup';
import { contactUsFormSubmit } from './server/contact-us-form-submit';

const schema = Yup.object({
  name: Yup.string().min(2).required('Please enter your name.'),
  email: Yup.string().email('Please enter a valid email.').required(),
  company: Yup.string(),
  websiteUrl: Yup.string().url('Enter a valid URL.'),
  projectType: Yup.string(),
  budgetRange: Yup.string(),
  timeline: Yup.string(),
  message: Yup.string()
    .min(1, 'Please tell us a bit about your project.')
    .required(),
});

const fieldClass =
  'w-full rounded-[10px] border border-rule bg-paper-2 px-3.5 py-3 font-home-body text-[15px] text-ink transition focus:border-brand-green focus:outline-none focus:ring-[3px] focus:ring-brand-green/20';

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn('flex flex-col gap-2', error && 'text-brand-amber')}>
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

export function ContactForm() {
  const { formOptions } = contactSectionData;
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div
        className="rounded-[14px] border border-l-[3px] border-brand-green bg-[color-mix(in_srgb,#0E7A4F_8%,#F1F2EE)] p-6"
        role="status"
      >
        <div className="font-home-heading text-lg font-bold text-brand-green-deep">
          Thanks — your project details are on the way.
        </div>
        <p className="mt-1.5 text-sm text-graphite">
          We&apos;ll review and reply with a technical recommendation and next
          steps, usually within one business day.
        </p>
      </div>
    );
  }

  return (
    <Formik
      initialValues={{
        name: '',
        email: '',
        company: '',
        websiteUrl: '',
        projectType: '',
        budgetRange: '',
        timeline: '',
        message: '',
      }}
      validationSchema={schema}
      onSubmit={async (values, { resetForm }) => {
        const result = await contactUsFormSubmit(values);
        if (result.data === null) {
          toast.error(result.message);
        } else {
          setSubmitted(true);
          resetForm();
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
                placeholder="Jane Cooper"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                className={fieldClass}
              />
            </Field>
            <Field
              label="Work email"
              required
              error={touched.email ? errors.email : undefined}
            >
              <TextInput
                name="email"
                type="email"
                placeholder="jane@brand.com"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                className={fieldClass}
              />
            </Field>
            <Field label="Company / store">
              <TextInput
                name="company"
                placeholder="Brand name or myshopify URL"
                value={values.company}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                className={fieldClass}
              />
            </Field>
            <Field
              label="Website URL"
              error={touched.websiteUrl ? errors.websiteUrl : undefined}
            >
              <TextInput
                name="websiteUrl"
                type="url"
                placeholder="https://"
                value={values.websiteUrl}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                className={fieldClass}
              />
            </Field>
            <Field label="Project type">
              <SelectInput
                name="projectType"
                placeholder="Project type"
                options={formOptions.projectTypes}
                value={values.projectType}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                className={fieldClass}
              />
            </Field>
            <Field label="Budget range">
              <SelectInput
                name="budgetRange"
                placeholder="Budget range"
                options={formOptions.budgetRanges}
                value={values.budgetRange}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                className={fieldClass}
              />
            </Field>
            <Field label="Timeline">
              <SelectInput
                name="timeline"
                placeholder="Timeline"
                options={formOptions.timelines}
                value={values.timeline}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
                className={fieldClass}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field
                label="Project details"
                required
                error={touched.message ? errors.message : undefined}
              >
                <TextAreaInput
                  name="message"
                  placeholder="What are you trying to build or fix? Share links, goals, and any constraints."
                  value={values.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isSubmitting}
                  className={cn(fieldClass, 'min-h-[120px] resize-y pt-3')}
                />
              </Field>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 rounded-[10px] border border-brand-green bg-brand-green px-[22px] py-3.5 font-home-mono text-sm font-medium text-[#F4FAF6] transition hover:bg-brand-green-deep disabled:opacity-60"
            >
              Request consultation
              <span aria-hidden="true">↗</span>
            </button>
            <span className="font-home-mono text-[12.5px] text-graphite">
              {'// we reply within one business day'}
            </span>
          </div>
        </form>
      )}
    </Formik>
  );
}
