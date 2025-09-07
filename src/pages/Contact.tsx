import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';

type FormData = {
  name: string;
  email: string;
  subject?: string;
  message: string;
};

const ContactPage: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>();

  const onSubmit: SubmitHandler<FormData> = (data) => {
    console.log(data);
    alert('Thanks for contacting LayerUp! We will get back to you soon.');
    reset();
  };

  return (
    <main className="min-h-screen pt-28 pb-20 px-6 md:px-10 bg-secondary-50 text-secondary-800 font-sans">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-md">
        <h1 className="text-4xl font-bold mb-6 text-center text-primary-800">Contact Us</h1>
        <p className="text-center text-gray-600 mb-8">
          We'd love to hear from you! Fill out the form below or reach out via email or phone.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block font-medium mb-1">
              Name<span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              {...register('name', { required: 'Name is required' })}
              className={`w-full px-4 py-2 rounded-md border ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-primary-500`}
            />
            {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block font-medium mb-1">
              Email<span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' },
              })}
              className={`w-full px-4 py-2 rounded-md border ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-primary-500`}
            />
            {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
          </div>

          {/* Subject */}
          <div>
            <label htmlFor="subject" className="block font-medium mb-1">
              Subject
            </label>
            <input
              id="subject"
              {...register('subject')}
              className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Message */}
          <div>
            <label htmlFor="message" className="block font-medium mb-1">
              Message<span className="text-red-500">*</span>
            </label>
            <textarea
              id="message"
              rows={5}
              {...register('message', { required: 'Message is required' })}
              className={`w-full px-4 py-2 rounded-md border ${
                errors.message ? 'border-red-500' : 'border-gray-300'
              } focus:outline-none focus:ring-2 focus:ring-primary-500`}
            />
            {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>}
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full md:w-auto px-8 py-3 bg-primary-600 text-white font-semibold rounded-md transition hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-400 ${
                isSubmitting ? 'opacity-60 cursor-not-allowed' : ''
              }`}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </form>

        {/* Contact Info */}
        <div className="mt-12 border-t pt-6 text-center text-sm text-gray-600">
          <h3 className="text-lg font-semibold mb-2 text-primary-700">Other ways to reach us:</h3>
          <p className="mb-1">📧 twisharastogi14@gmail.com</p>
          <p className="mb-1">📧 sohiniganguly854@gmail.com</p>
          <p className="mb-1">📞 +91 3456-123-456</p>
          <p className="mt-2">Follow us on social media for updates and more!</p>
        </div>
      </div>
    </main>
  );
};

export default ContactPage;
