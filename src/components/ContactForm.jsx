import React from 'react';
import { useForm } from 'react-hook-form';
import Button from './Button';

/**
 * Contact Form component using React Hook Form.
 * @param {object} props - Component props.
 * @param {function} props.onSubmit - Function to call on form submission.
 */
function ContactForm({ onSubmit }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const handleFormSubmit = (data) => {
    onSubmit(data);
    reset(); // Reset form after submission
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
        <input
          type="text"
          id="name"
          {...register('name', { required: 'Nama lengkap wajib diisi' })}
          className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input
          type="email"
          id="email"
          {...register('email', {
            required: 'Email wajib diisi',
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
              message: 'Format email tidak valid',
            },
          })}
          className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subjek</label>
        <input
          type="text"
          id="subject"
          {...register('subject', { required: 'Subjek wajib diisi' })}
          className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${errors.subject ? 'border-red-500' : 'border-gray-300'}`}
        />
        {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Pesan</label>
        <textarea
          id="message"
          rows="5"
          {...register('message', { required: 'Pesan wajib diisi', minLength: { value: 10, message: 'Pesan minimal 10 karakter' } })}
          className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
        ></textarea>
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
      </div>

      <Button type="submit" variant="primary" size="lg" className="w-full">
        Kirim Pesan
      </Button>
    </form>
  );
}

export default ContactForm;