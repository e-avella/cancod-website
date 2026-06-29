'use client';

import { Button } from '@/src/components/button';
import { SelectInput, SelectOption } from '@/src/components/inputs/select-input';
import { TextInput } from '@/src/components/inputs/text-input';
import { TextAreaInput } from '@/src/components/inputs/textarea-input';
import { cn } from '@/src/utils/shadcn';

import * as Yup from 'yup';
import { contactUsFormSubmit } from './server/contact-us-form-submit';
import { toast } from 'sonner';
import { Formik } from 'formik';

const validationMessages = {
  tooShort: 'Must be at least ${min} characters',
  tooLong: 'Must be at most ${max} characters',
  required: 'This field is required',
  email: 'Invalid email format',
  url: 'Enter a valid URL (include https://)',
};

const ContactUsSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, validationMessages.tooShort)
    .max(50, validationMessages.tooLong)
    .required(validationMessages.required),
  email: Yup.string()
    .email(validationMessages.email)
    .required(validationMessages.required),
  company: Yup.string()
    .min(2, validationMessages.tooShort)
    .max(100, validationMessages.tooLong)
    .required(validationMessages.required),
  websiteUrl: Yup.string()
    .url(validationMessages.url)
    .required(validationMessages.required),
  projectType: Yup.string().required(validationMessages.required),
  budgetRange: Yup.string().required(validationMessages.required),
  timeline: Yup.string().required(validationMessages.required),
  message: Yup.string()
    .min(10, validationMessages.tooShort)
    .max(2000, validationMessages.tooLong)
    .required(validationMessages.required),
});

export type ContactUsSchemaType = Yup.InferType<typeof ContactUsSchema>;

interface FormProps {
  formOptions: {
    projectTypes: SelectOption[];
    budgetRanges: SelectOption[];
    timelines: SelectOption[];
  };
}

const fieldClasses = cn(
  'bg-accent-100 dark:bg-accent-700 rounded-5 border-none'
);

const errorClasses = cn('text-red-500 mt-1');

function FieldError({ message }: { message?: string }) {
  if (!message) return null;

  return (
    <p
      title={message}
      aria-live="polite"
      role="alert"
      className={errorClasses}
    >
      {message}
    </p>
  );
}

export function Form({ formOptions }: FormProps) {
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
      validationSchema={ContactUsSchema}
      onSubmit={async (values, { resetForm }) => {
        const result = await contactUsFormSubmit(values);

        if (result.data === null) {
          toast.error(result.message);
        } else {
          toast.success(result.message);
          resetForm();
        }
      }}
    >
      {({
        errors,
        touched,
        values,
        handleChange,
        handleBlur,
        isSubmitting,
        handleSubmit,
      }) => (
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-30px"
        >
          <div>
            <TextInput
              placeholder="Name"
              type="text"
              name="name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              className={fieldClasses}
            />
            <FieldError
              message={touched.name ? errors.name : undefined}
            />
          </div>

          <div>
            <TextInput
              placeholder="Email"
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              className={fieldClasses}
            />
            <FieldError
              message={touched.email ? errors.email : undefined}
            />
          </div>

          <div>
            <TextInput
              placeholder="Company"
              type="text"
              name="company"
              value={values.company}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              className={fieldClasses}
            />
            <FieldError
              message={touched.company ? errors.company : undefined}
            />
          </div>

          <div>
            <TextInput
              placeholder="Website URL"
              type="url"
              name="websiteUrl"
              value={values.websiteUrl}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              className={fieldClasses}
            />
            <FieldError
              message={touched.websiteUrl ? errors.websiteUrl : undefined}
            />
          </div>

          <div>
            <SelectInput
              name="projectType"
              value={values.projectType}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              placeholder="Project type"
              options={formOptions.projectTypes}
              className={fieldClasses}
            />
            <FieldError
              message={touched.projectType ? errors.projectType : undefined}
            />
          </div>

          <div>
            <SelectInput
              name="budgetRange"
              value={values.budgetRange}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              placeholder="Budget range"
              options={formOptions.budgetRanges}
              className={fieldClasses}
            />
            <FieldError
              message={touched.budgetRange ? errors.budgetRange : undefined}
            />
          </div>

          <div>
            <SelectInput
              name="timeline"
              value={values.timeline}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              placeholder="Timeline"
              options={formOptions.timelines}
              className={fieldClasses}
            />
            <FieldError
              message={touched.timeline ? errors.timeline : undefined}
            />
          </div>

          <div className="lg:col-span-2">
            <TextAreaInput
              placeholder="Message"
              name="message"
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              className={cn(
                fieldClasses,
                'min-h-[140px] pt-4 md:min-h-[200px]'
              )}
            />
            <FieldError
              message={touched.message ? errors.message : undefined}
            />
          </div>

          <div>
            <Button type="submit" disabled={isSubmitting}>
              <span className="relative z-1">Request consultation</span>
            </Button>
          </div>
        </form>
      )}
    </Formik>
  );
}
